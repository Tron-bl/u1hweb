// ==================================================
// 1. BASE DE DATOS DE PRODUCTOS
// ==================================================

const products = [
    { id: 1, name: "Zapatillas Sprint Pro", category: "Calzado", price: 189900, old: 219900, emoji: "👟", badge: "MÁS VENDIDO" },
    { id: 2, name: "Balón Fútbol Elite", category: "Balones", price: 79900, old: 0, emoji: "⚽", badge: "" },
    { id: 3, name: "Gafas deportivas", category: "Accesorios", price: 45900, old: 59900, emoji: "🥽", badge: "-20%" },
    { id: 4, name: "Camiseta Training", category: "Uniformes", price: 69900, old: 0, emoji: "👕", badge: "NUEVO" },
    { id: 5, name: "Guantes de gimnasio", category: "Entrenamiento", price: 38900, old: 0, emoji: "🧤", badge: "" },
    { id: 6, name: "Balón de baloncesto", category: "Balones", price: 89900, old: 99900, emoji: "🏀", badge: "" },
    { id: 7, name: "Uniforme deportivo", category: "Uniformes", price: 119900, old: 139900, emoji: "🥋", badge: "OFERTA" },
    { id: 8, name: "Botella deportiva", category: "Accesorios", price: 29900, old: 0, emoji: "🧴", badge: "" }
];


// ==================================================
// 2. VARIABLES PRINCIPALES
// ==================================================

let cart = [];
let activeCategory = "Todos";

const grid = document.getElementById("productGrid");


// ==================================================
// 3. FORMATO DE PRECIOS COLOMBIANOS
// ==================================================

const money = n => new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
}).format(n);


// ==================================================
// 4. MOSTRAR Y FILTRAR PRODUCTOS
// ==================================================

function renderProducts() {

    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortSelect");

    let list = products.filter(p => {

        const matchesCategory =
            activeCategory === "Todos" ||
            p.category === activeCategory;

        const matchesSearch =
            `${p.name} ${p.category}`
            .toLowerCase()
            .includes(searchInput.value.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const sort = sortSelect.value;

    if (sort === "low") {
        list.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        list.sort((a, b) => b.price - a.price);
    }

    grid.innerHTML = list.map(p => `

        <article class="product-card">

            <div class="product-visual">

                ${p.badge
                    ? `<span class="product-badge">${p.badge}</span>`
                    : ""
                }

                <span class="product-emoji">${p.emoji}</span>

            </div>

            <div class="product-info">

                <span class="product-category">${p.category}</span>

                <h3>${p.name}</h3>

                <div class="price-row">

                    <span class="price">${money(p.price)}</span>

                    ${p.old
                        ? `<span class="old-price">${money(p.old)}</span>`
                        : ""
                    }

                </div>

                <button class="add-btn" data-add="${p.id}">
                    ＋ AGREGAR AL CARRITO
                </button>

            </div>

        </article>

    `).join("");

    document.getElementById("emptyState").hidden = list.length !== 0;
}


// ==================================================
// 5. MOSTRAR Y ACTUALIZAR EL CARRITO
// ==================================================

function renderCart() {

    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");
    const area = document.getElementById("cartItems");

    // Calcular cantidad de productos
    cartCount.textContent = cart.reduce(
        (s, i) => s + i.qty, 0
    );

    // Calcular valor total de la compra
    cartTotal.textContent = money(
        cart.reduce((s, i) => s + i.price * i.qty, 0)
    );

    // Mostrar los productos del carrito
    area.innerHTML = cart.length

        ? cart.map(i => `

            <div class="cart-line">

                <div>
                    <strong>${i.name}</strong>
                    <small>${money(i.price)} · ${money(i.price * i.qty)}</small>
                </div>

                <div class="qty-controls">

                    <button data-dec="${i.id}" aria-label="Restar">−</button>

                    <span>${i.qty}</span>

                    <button data-inc="${i.id}" aria-label="Sumar">+</button>

                    <button data-remove="${i.id}" aria-label="Eliminar">×</button>

                </div>

            </div>

        `).join("")

        : '<p class="muted">Tu carrito está vacío.</p>';
}


// ==================================================
// 6. AGREGAR PRODUCTOS AL CARRITO
// ==================================================

grid.addEventListener("click", e => {

    const button = e.target.closest("[data-add]");

    if (!button) return;

    const id = Number(button.dataset.add);

    const product = products.find(p => p.id === id);

    const found = cart.find(p => p.id === id);

    if (found) {
        found.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    renderCart();

    button.textContent = "✓ AGREGADO";

    setTimeout(() => {
        if (button.isConnected) {
            button.textContent = "＋ AGREGAR AL CARRITO";
        }
    }, 900);

});


// ==================================================
// 7. MODIFICAR Y ELIMINAR PRODUCTOS DEL CARRITO
// ==================================================

document.getElementById("cartItems").addEventListener("click", e => {

    const button = e.target.closest("button");

    if (!button) return;

    const id = Number(
        button.dataset.inc ||
        button.dataset.dec ||
        button.dataset.remove
    );

    if (!id) return;

    const item = cart.find(p => p.id === id);

    if (!item) return;

    if (button.dataset.inc !== undefined) {
        item.qty++;
    }

    else if (button.dataset.dec !== undefined) {
        item.qty--;
    }

    else if (button.dataset.remove !== undefined) {
        item.qty = 0;
    }

    cart = cart.filter(p => p.qty > 0);

    renderCart();

});


// ==================================================
// 8. FILTRAR PRODUCTOS POR CATEGORÍAS
// ==================================================

document.querySelectorAll(".category").forEach(btn => {

    btn.addEventListener("click", () => {

        const active = document.querySelector(".category.active");

        if (active) {
            active.classList.remove("active");
        }

        btn.classList.add("active");

        activeCategory = btn.dataset.category;

        renderProducts();

    });

});


// ==================================================
// 9. BUSCADOR DE PRODUCTOS
// ==================================================

document.getElementById("searchInput")
    .addEventListener("input", renderProducts);


// ==================================================
// 10. ORDENAR PRODUCTOS POR PRECIO
// ==================================================

document.getElementById("sortSelect")
    .addEventListener("change", renderProducts);


// ==================================================
// 11. ABRIR Y CERRAR EL CARRITO
// ==================================================

const drawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("cartBackdrop");

function toggleCart(open) {

    drawer.classList.toggle("open", open);

    backdrop.classList.toggle("show", open);

    drawer.setAttribute("aria-hidden", String(!open));

}

document.getElementById("openCart").addEventListener("click", () => {
    toggleCart(true);
});

document.getElementById("closeCart").addEventListener("click", () => {
    toggleCart(false);
});

backdrop.addEventListener("click", () => {
    toggleCart(false);
});


// ==================================================
// 12. FINALIZAR COMPRA
// ==================================================

document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (!cart.length) {
        alert("Tu carrito está vacío.");
        return;
    }

    alert("¡Gracias! Esta demostración no procesa pagos reales.");

    cart = [];

    renderCart();

    toggleCart(false);

});


// ==================================================
// 13. CAMBIAR TEMA Y COLOR DEL LOGO
// ==================================================

document.getElementById("themeToggle").addEventListener("click", () => document.body.classList.toggle("light"));


const logo = document.getElementById("logos");

logo.style.transition = "opacity 0.3s ease";

document.getElementById("themeToggle").addEventListener("click", () => {

    const nuevaImagen = document.body.classList.contains("light")
        ? "logos/Logotipo UH negro geométrico.png"
        : "logos/Logotipo uh blanco y dinámico.png";

    logo.style.opacity = "0";

    setTimeout(() => {
        logo.src = nuevaImagen;

        logo.onload = () => {
            logo.style.opacity = "1";
        };

        logo.onerror = () => {
            console.error("No se pudo encontrar la imagen:", nuevaImagen);
            logo.style.opacity = "1";
        };

    }, 300);

});




// ==================================================
// 14. MENÚ DE NAVEGACIÓN
// ==================================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {

    mainNav.classList.toggle("open");

});


// Cerrar el menú después de seleccionar una sección

document.querySelectorAll("#mainNav a").forEach(a => {

    a.addEventListener("click", () => {

        mainNav.classList.remove("open");

    });

});


// ==================================================
// 15. FORMULARIO DE CONTACTO
// ==================================================

document.getElementById("contactForm").addEventListener("submit", e => {

    e.preventDefault();

    document.getElementById("formMessage").textContent =
        "¡Mensaje listo! Esta demo no envía datos a un servidor.";

    e.target.reset();

});


// ==================================================
// 16. MOSTRAR EL AÑO ACTUAL
// ==================================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==================================================
// 17. INICIAR LA TIENDA
// ==================================================

renderProducts();

renderCart();