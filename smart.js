document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Initialize Memory (LocalStorage)
    let cart = JSON.parse(localStorage.getItem('opptyCart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('opptyWishlist')) || [];

    // 2. Countdown Timer
    const timerElement = document.getElementById("timer");
    if(timerElement) {
        const endDate = new Date("Feb 20, 2026 23:59:59").getTime();
        setInterval(() => {
            const distance = endDate - new Date().getTime();
            if (distance < 0) return timerElement.innerHTML = "EXPIRED";
            const d = Math.floor(distance / (1000 * 60 * 60 * 24));
            const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((distance % (1000 * 60)) / 1000);
            timerElement.innerHTML = `${d}d : ${h}h : ${m}m : ${s}s`;
        }, 1000);
    }

    // 3. UI Update Function (Drawers & Badges)
    function renderUI() {
        localStorage.setItem('opptyCart', JSON.stringify(cart));
        localStorage.setItem('opptyWishlist', JSON.stringify(wishlist));

        // Update Headers
        const cCount = document.getElementById("cart-count");
        const wCount = document.getElementById("wish-count");
        if(cCount) cCount.innerText = `Cart (${cart.length})`;
        if(wCount) wCount.innerText = `Wishlist (${wishlist.length})`;

        // Render Cart
        const cContainer = document.getElementById("cart-items-container");
        const cTotal = document.getElementById("cart-total-price");
        if(cContainer) {
            if(cart.length === 0) {
                cContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
                if(cTotal) cTotal.innerText = "₹0";
            } else {
                let total = 0;
                cContainer.innerHTML = cart.map((item, i) => {
                    total += item.numPrice;
                    return `
                    <div class="drawer-item" style="display:flex; gap:15px; padding:15px; background:#fff; border:1px solid #e2e8f0; border-radius:8px; align-items:center; margin-bottom:10px;">
                        <img src="${item.img}" style="width:60px; height:60px; object-fit:contain;">
                        <div class="drawer-item-info" style="flex:1;">
                            <h4 style="margin:0 0 5px 0; color:var(--oppty-navy); font-size:0.9rem;">${item.name}</h4>
                            <p class="price" style="margin:0; color:var(--oppty-orange); font-weight:800;">${item.price}</p>
                        </div>
                        <i class="fa-solid fa-trash remove-item-btn" data-index="${i}" data-list="cart" style="cursor:pointer; color:#cbd5e1; font-size:1.2rem;"></i>
                    </div>`;
                }).join('');
                if(cTotal) cTotal.innerText = `₹${total.toLocaleString('en-IN')}`;
            }
        }

        // Render Wishlist (WITH NEW "ADD TO CART" BUTTON)
        const wContainer = document.getElementById("wishlist-items-container");
        if(wContainer) {
            if(wishlist.length === 0) {
                wContainer.innerHTML = '<p class="empty-msg">Your wishlist is empty.</p>';
            } else {
                wContainer.innerHTML = wishlist.map((item, i) => `
                <div class="drawer-item" style="display:flex; gap:15px; padding:15px; background:#fff; border:1px solid #e2e8f0; border-radius:8px; align-items:center; margin-bottom:10px;">
                    <img src="${item.img}" style="width:60px; height:60px; object-fit:contain;">
                    <div class="drawer-item-info" style="flex:1;">
                        <h4 style="margin:0 0 5px 0; color:var(--oppty-navy); font-size:0.9rem;">${item.name}</h4>
                        <p class="price" style="margin:0; color:var(--oppty-orange); font-weight:800;">${item.price}</p>
                    </div>
                    <button class="wish-to-cart-btn" data-index="${i}" style="background:var(--oppty-teal); color:white; border:none; padding:8px 12px; border-radius:4px; font-weight:bold; cursor:pointer; font-size:0.8rem;">
                        <i class="fa-solid fa-cart-plus"></i> Cart
                    </button>
                    <i class="fa-solid fa-trash remove-item-btn" data-index="${i}" data-list="wish" style="cursor:pointer; color:#cbd5e1; font-size:1.2rem; margin-left:10px;"></i>
                </div>`).join('');
            }
        }
    }
    renderUI();

    // 4. Robust Extraction Logic
    function extractData(btn) {
        try {
            const card = btn.closest('.v-tv-card, .product-card, .mix-card, .ac-hero-card, .ac-small-item, .wm-product-card, .gift-item, .ac-card, .product-wrap');
            if(!card) return null;
            
            const nameEl = card.querySelector('h2, h3, h4, h5');
            const name = nameEl ? nameEl.innerText.trim() : "Premium Product";
            
            const priceEl = card.querySelector('.price, .v-tv-price, .mix-price, .item-price, .now, .ac-price');
            const priceStr = priceEl ? priceEl.innerText.split('\n')[0].split(' ')[0].trim() : "₹0";
            const numPrice = parseInt(priceStr.replace(/[^0-9]/g, ''), 10) || 0;
            
            const imgEl = card.querySelector('img');
            const img = imgEl ? imgEl.src : "";
            
            return { id: Date.now(), name, price: priceStr, numPrice, img };
        } catch (e) {
            return null;
        }
    }

    // 5. Global Event Listener
    document.addEventListener('click', (e) => {
        
        // Open/Close Drawers
        if(e.target.closest('.fa-cart-shopping') || e.target.closest('#cart-count')) {
            document.getElementById('drawer-overlay')?.classList.add('active');
            document.getElementById('cart-drawer')?.classList.add('open');
            return;
        }
        if(e.target.closest('.nav-item .fa-heart') || e.target.closest('#wish-count')) {
            document.getElementById('drawer-overlay')?.classList.add('active');
            document.getElementById('wishlist-drawer')?.classList.add('open');
            return;
        }
        if(e.target.closest('.close-drawer') || e.target.classList.contains('drawer-overlay')) {
            document.getElementById('drawer-overlay')?.classList.remove('active');
            document.getElementById('cart-drawer')?.classList.remove('open');
            document.getElementById('wishlist-drawer')?.classList.remove('open');
            return;
        }

        // Standard Add to Cart
        const buyBtn = e.target.closest('.buy-btn, .v-buy-btn, .wm-btn, .buy-now-btn, .gift-btn, .small-btn');
        if(buyBtn && buyBtn.id !== 'checkout-btn' && !buyBtn.classList.contains('wish-to-cart-btn')) {
            e.preventDefault();
            const data = extractData(buyBtn);
            if(data) {
                cart.push(data);
                renderUI();
                document.getElementById('drawer-overlay')?.classList.add('active');
                document.getElementById('cart-drawer')?.classList.add('open');
                
                const orig = buyBtn.innerHTML;
                buyBtn.style.background = 'var(--oppty-teal)'; buyBtn.innerHTML = 'Added! <i class="fa-solid fa-check" style="color:white;"></i>';
                setTimeout(() => { buyBtn.style.background = ''; buyBtn.innerHTML = orig; }, 2000);
            }
            return;
        }

        // WISHLIST HEART LOGIC (Targets both text ♡ and FontAwesome icons)
        const wishBtn = e.target.closest('.wishlist-btn-container, .wishlist-icon, .interactive-wish');
        if(wishBtn) {
            e.preventDefault();
            const data = extractData(wishBtn);
            if(data) {
                let isLiked = false;
                
                // If it's a FontAwesome Heart
                if(wishBtn.querySelector('i')) {
                    const icon = wishBtn.querySelector('i');
                    icon.classList.toggle('fa-regular');
                    icon.classList.toggle('fa-solid');
                    icon.classList.toggle('liked');
                    isLiked = icon.classList.contains('liked');
                } 
                // If it's a text Heart (♡)
                else {
                    wishBtn.classList.toggle('active');
                    if(wishBtn.classList.contains('active')) {
                        wishBtn.innerText = '♥';
                        wishBtn.style.color = 'var(--oppty-teal)';
                        isLiked = true;
                    } else {
                        wishBtn.innerText = '♡';
                        wishBtn.style.color = 'var(--oppty-navy)';
                        isLiked = false;
                    }
                }

                if(isLiked) {
                    wishlist.push(data);
                    document.getElementById('drawer-overlay')?.classList.add('active');
                    document.getElementById('wishlist-drawer')?.classList.add('open');
                } else {
                    wishlist = wishlist.filter(item => item.name !== data.name);
                }
                renderUI();
            }
            return;
        }

        // NEW: Move Item from Wishlist directly to Cart
        const moveToCartBtn = e.target.closest('.wish-to-cart-btn');
        if(moveToCartBtn) {
            const index = parseInt(moveToCartBtn.dataset.index);
            const itemToMove = wishlist[index];
            
            if(itemToMove) {
                cart.push(itemToMove); // Add to Cart array
                wishlist.splice(index, 1); // Remove from Wishlist array
                renderUI(); // Update screen
                
                // Switch view from Wishlist Drawer to Cart Drawer
                document.getElementById('wishlist-drawer')?.classList.remove('open');
                document.getElementById('cart-drawer')?.classList.add('open');
            }
            return;
        }

        // Remove from Drawers (Trash Can)
        const trashBtn = e.target.closest('.remove-item-btn');
        if(trashBtn) {
            const index = trashBtn.dataset.index;
            trashBtn.dataset.list === 'cart' ? cart.splice(index, 1) : wishlist.splice(index, 1);
            renderUI();
            return;
        }

        // Checkout Redirect
        if(e.target.closest('#checkout-btn')) {
            if(cart.length > 0) window.location.href = 'checkout.html';
            else alert("Your cart is empty!");
        }
    });
// --- 6. GLOBAL SORTING & FILTERING ---
    const filterCategory = document.getElementById('sort-category');
    const filterBrand = document.getElementById('sort-brand');
    const filterPrice = document.getElementById('sort-price');

    if (filterCategory && filterBrand && filterPrice) {
        
        // 1. Identify all decorative sections to hide when searching
        const productSections = document.querySelectorAll('.valentine-tv-deals, .appliance-float-gallery, .fridge-grid-container, .mega-mix-section, .ac-summer-deals, .washing-machine-deals, .ac-section, .valentine-deals, .product-showcase');

        // 2. Create a Global Results Container dynamically
        let globalGrid = document.createElement('div');
        globalGrid.id = 'global-filtered-results';
        globalGrid.className = 'product-mix-grid'; // Reuse your existing grid styling
        globalGrid.style.display = 'none';
        globalGrid.style.padding = '40px 20px';
        globalGrid.style.marginBottom = '20px';
        
        // Insert it right after the filter bar
        const filterBar = document.querySelector('.filter-bar-section');
        if(filterBar) filterBar.after(globalGrid);

        function applyGlobalFilters() {
            const catVal = filterCategory.value;
            const brandVal = filterBrand.value;
            const priceVal = filterPrice.value;

            // Check if any filter is active
            const isFiltering = (catVal !== 'all' || brandVal !== 'all' || priceVal !== 'default');

            if (!isFiltering) {
                // Reset view: hide global grid, show original sections
                globalGrid.style.display = 'none';
                productSections.forEach(sec => sec.style.display = '');
                return;
            }

            // Active Filtering: Hide original sections, show global grid
            productSections.forEach(sec => sec.style.display = 'none');
            globalGrid.style.display = 'grid';
            globalGrid.innerHTML = '';

            // Find ALL products on the page that have a data-price attribute
            // We use Set to prevent grabbing the same product twice if it exists in multiple sections
            const allProducts = Array.from(document.querySelectorAll('[data-price]'));

            // Step A: Filter by Category and Brand
            let matched = allProducts.filter(p => {
                const c = p.getAttribute('data-category') || 'other';
                const b = p.getAttribute('data-brand') || 'other';
                return (catVal === 'all' || c === catVal) && (brandVal === 'all' || b === brandVal);
            });

            // Step B: Sort by Price
            if (priceVal !== 'default') {
                matched.sort((a, b) => {
                    const pa = parseInt(a.getAttribute('data-price'), 10);
                    const pb = parseInt(b.getAttribute('data-price'), 10);
                    return priceVal === 'low' ? pa - pb : pb - pa;
                });
            }

            // Step C: Render the Clones into the Global Grid
            if (matched.length === 0) {
                globalGrid.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 50px; font-size: 1.5rem; color: var(--oppty-navy);">No products match your selected filters.</div>';
            } else {
                // We use cloneNode so we don't rip the original items out of their normal sections
                matched.forEach(p => {
                    const clone = p.cloneNode(true);
                    
                    // Normalize clone styling slightly so different shaped cards look okay together
                    clone.style.margin = "0"; 
                    clone.style.height = "100%";
                    
                    globalGrid.appendChild(clone);
                });
            }
        }

        // Attach listeners
        [filterCategory, filterBrand, filterPrice].forEach(sel => sel.addEventListener('change', applyGlobalFilters));
    }});


    //////////////////////////////////////////////////////////////////////////////////////////////////
    