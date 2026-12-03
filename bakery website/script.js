// Cart ka data: yahan added products ke naam store honge
const cart = [];

const cartBtn = document.querySelector(".cart-btn");

// Header ka cart count update karna
function updateCartCount() {
    cartBtn.textContent = `Cart (${cart.length})`;
}

// Chhota message (toast) dikhana
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);

    // Thodi der baad toast dikhega
    setTimeout(() => toast.classList.add("show"), 10);

    // 2 second baad toast gayab ho jayega
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// Har product card mein "Add to Cart" button lagana
function addCartButtons() {
    document.querySelectorAll(".card").forEach((card) => {
        // Blog cards mein button nahi chahiye
        if (card.querySelector(".read-more")) return;

        const title = card.querySelector("h3").textContent;

        const btn = document.createElement("button");
        btn.className = "add-btn";
        btn.textContent = "Add to Cart";

        btn.addEventListener("click", () => {
            cart.push(title);
            updateCartCount();
            showToast(`${title} cart mein add ho gaya`);

            // Button par thodi der ke liye "Added" dikhega
            btn.textContent = "Added ✓";
            setTimeout(() => {
                btn.textContent = "Add to Cart";
            }, 1200);
        });

        card.querySelector(".card-body").appendChild(btn);
    });
}

// Header ke cart button par click karne se items dikhenge
cartBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Aapka cart abhi khali hai.");
    } else {
        alert("Cart mein:\n" + cart.join("\n"));
    }
});

// Shuru mein sab setup karo
addCartButtons();
updateCartCount();