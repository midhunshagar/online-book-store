let cart = JSON.parse(localStorage.getItem("cart")) || [];

function showSection(sectionId) {
    document.querySelectorAll("section").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");

    if (sectionId === "cart") {
        loadCart();
    }
}

function addToCart(title, price) {
    cart.push({ title, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(title + " added to cart!");
}

function loadCart() {
    let cartContainer = document.getElementById("cart-items");
    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        let div = document.createElement("div");
        div.innerHTML = `${item.title} - $${item.price}`;
        cartContainer.appendChild(div);
        total += item.price;
    });

    document.getElementById("total").innerText = "Total: $" + total;
}

function filterCategory(category) {
    let cards = document.querySelectorAll(".book-card");

    cards.forEach(card => {
        if (category === "All" || card.dataset.category === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

function openModal(title, desc) {
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-desc").innerText = desc;
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}
