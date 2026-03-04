document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Retrieve Cart from Memory
    const cart = JSON.parse(localStorage.getItem('opptyCart')) || [];
    
    const itemsContainer = document.getElementById("checkout-items-container");
    const totalDisplay = document.getElementById("checkout-total-price");
    
    // Select all dynamic price spans inside the new buttons
    const btnAmountDisplays = document.querySelectorAll(".btn-amt"); 

    // 2. Render Checkout Items
    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p style="color:var(--oppty-orange); font-weight:bold;">Your cart is empty. Please go back and add items.</p>';
        document.querySelectorAll('.final-pay-btn').forEach(btn => {
            btn.disabled = true;
            btn.style.background = '#ccc';
            btn.style.cursor = 'not-allowed';
        });
    } else {
        let total = 0;
        let html = '';

        cart.forEach((item) => {
            total += item.numPrice;
            html += `
            <div style="display:flex; gap:20px; padding:15px 0; border-bottom:1px solid #f1f5f9; align-items:center;">
                <img src="${item.img}" style="width:80px; height:80px; object-fit:contain; background:#f8fafc; border-radius:8px; padding:5px;">
                <div style="flex:1;">
                    <h4 style="margin:0 0 5px 0; font-size:1.1rem; color:var(--oppty-navy);">${item.name}</h4>
                    <p style="color:var(--oppty-orange); font-weight:800; font-size:1.1rem; margin:0;">${item.price}</p>
                </div>
            </div>`;
        });

        itemsContainer.innerHTML = html;
        const formattedTotal = `₹${total.toLocaleString('en-IN')}`;
        
        // Update the main total text
        totalDisplay.innerText = formattedTotal;
        
        // Inject the total amount into the spans inside the Card and UPI buttons
        btnAmountDisplays.forEach(span => {
            span.innerText = formattedTotal;
        });
    }

    // 3. Tab Switching Logic
    const payTabs = document.querySelectorAll('.pay-tab');
    const paymentForms = document.querySelectorAll('.payment-method-content');

    payTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and hide all forms
            payTabs.forEach(t => t.classList.remove('active'));
            paymentForms.forEach(f => f.classList.remove('active'));

            // Add active class to clicked tab and show corresponding form
            tab.classList.add('active');
            const targetFormId = tab.getAttribute('data-target');
            document.getElementById(targetFormId).classList.add('active');
        });
    });

    // 4. Handle Payment Submissions for ALL forms
    const activeForms = document.querySelectorAll(".payment-processor");
    
    activeForms.forEach(form => {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Find the submit button inside the specific form that was submitted
            const submitBtn = form.querySelector('.final-pay-btn');
            const originalText = submitBtn.innerHTML;
            
            // Visual Processing State
            submitBtn.innerHTML = 'Processing... <i class="fa-solid fa-spinner fa-spin"></i>';
            submitBtn.style.opacity = '0.8';

            setTimeout(() => {
                // Show Full Screen Success
                document.getElementById('success-screen').classList.add('active');
                
                // Clear the Cart from Memory
                localStorage.removeItem('opptyCart');

                // Redirect after 3.5 seconds
                setTimeout(() => {
                    window.location.href = 'smart.html'; 
                }, 3500);

            }, 2000);
        });
    });
});