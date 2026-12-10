const filterButtons = document.querySelectorAll(".filter-btn")
const productCards = document.querySelectorAll(".product-card")
const cartBtn = document.getElementById("cartBtn");
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const searchBtn = document.getElementById("searchBtn");
const searchContainer = document.getElementById("searchContainer");
const searchInput = document.getElementById("searchInput");
let currentFilter = "all";
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartCount = cart.length;
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.querySelector(".checkout-btn");
const heroBtn = document.querySelector(".hero-btn");
const noResults = document.getElementById("noResults");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();
    });
});

addToCartButtons.forEach(button => {
    button.addEventListener("click", () => {
        const card = button.closest(".product-card");
        const name = card.querySelector("h3").textContent;
        const price = card.querySelector("p").textContent;
        const image = card.querySelector("img").src;
        cart.push({
            name: name,
            price: price,
            image: image
        });

        console.log(cart);
        cartCount++;
        cartBtn.textContent = `Cart(${cartCount})`;
        renderCart();
    });
});

cartBtn.addEventListener("click", () => {
    cartPanel.classList.add("active");
});

closeCart.addEventListener("click", () => {
    cartPanel.classList.remove("active");
});

function renderCart() {
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += parseFloat(item.price.replace("€", ""));
        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p>${item.price}</p>
                </div>
                <div>

</div>
<button class="remove-item" data-index="${index}">×</button>
            </div>
        `;
    });
    cartTotal.textContent = `€${total.toFixed(2)}`;
    localStorage.setItem("cart", JSON.stringify(cart));
}
cartItems.addEventListener("click", event => {
    if (event.target.classList.contains("remove-item")) {
        const index = Number(event.target.dataset.index);

        cart.splice(index, 1);

        cartCount = cart.length;
        cartBtn.textContent = `Cart(${cartCount})`;

        renderCart();
    }
});
cartBtn.textContent = `Cart(${cartCount})`;
renderCart();

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your shopping bag is empty.");
    } else {
        alert("Thank you for shopping with VALOIR!");
    }
});

searchBtn.addEventListener("click", () => {
    searchContainer.classList.add("active");

    document.getElementById("Products").scrollIntoView({
        behavior: "smooth"
    });

    searchInput.focus({ preventScroll: true });
});

searchInput.addEventListener("input", filterProducts);

function filterProducts() {
    const searchValue = searchInput.value.toLowerCase();
    let visibleCount = 0;

    productCards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = name.includes(searchValue);
        const matchesCategory = currentFilter === "all" || currentFilter === category;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    if (visibleCount === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
}

document.querySelectorAll('a[href="#Women"], a[href="#Men"]').forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const category = link.getAttribute("href").slice(1).toLowerCase();

        searchInput.value = "";

        document.querySelector(`[data-filter="${category}"]`).click();

        document.getElementById("Products").scrollIntoView({
            behavior: "smooth"
        });
    });
});

heroBtn.addEventListener("click", () => {
    document.getElementById("Collections").scrollIntoView({
        behavior: "smooth"
    });
});

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.01
});

revealElements.forEach(element => {
    observer.observe(element);
});

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});