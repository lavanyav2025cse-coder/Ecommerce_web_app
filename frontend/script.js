const cart = [];


// ===============================
// LOAD PRODUCTS
// ===============================

async function LoadProducts() {
    try {
        const response = await fetch("http://localhost:5000/api/products");

        const data = await response.json();

        const productList = document.getElementById("product-list");

        productList.innerHTML = "";

        data.products.forEach(product => {

            const card = document.createElement("div");

            card.className = "card";

            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <strong>₹${product.price}</strong>

                <p>Stock: ${product.stock}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            `;

            productList.appendChild(card);
        });

    } catch (error) {

        console.error("Error loading products:", error);

        document.getElementById("product-list").innerHTML =
            "<p>Unable to load products.</p>";
    }
}


// ===============================
// ADD PRODUCT TO CART
// ===============================

function addToCart(productId) {

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        fetch(`http://localhost:5000/api/products/${productId}`)
            .then(response => response.json())
            .then(data => {

                const product = data.product;

                cart.push({
                    id: product.id,
                    name: product.name,
                    price: Number(product.price),
                    quantity: 1
                });

                updateCart();
            })
            .catch(error => {

                console.error("Error adding product:", error);

            });
    }

    updateCart();
}


// ===============================
// DISPLAY CART
// ===============================

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartTotal = document.getElementById("cart-total");

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

        cartTotal.textContent = "0.00";

        return;
    }


    cartItems.innerHTML = "";


    let total = 0;


    cart.forEach(item => {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;


        const div = document.createElement("div");

        div.innerHTML = `
            <p>
                <strong>${item.name}</strong>
                <br>
                Price: ₹${item.price}
                <br>
                Quantity: ${item.quantity}
                <br>
                Subtotal: ₹${itemTotal.toFixed(2)}
                <br>

                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </p>

            <hr>
        `;

        cartItems.appendChild(div);

    });


    cartTotal.textContent = total.toFixed(2);
}


// ===============================
// REMOVE FROM CART
// ===============================

function removeFromCart(productId) {

    const index = cart.findIndex(
        item => item.id === productId
    );

    if (index !== -1) {

        cart.splice(index, 1);

    }

    updateCart();
}


// ===============================
// CHECKOUT
// ===============================

document.getElementById("checkout-btn").addEventListener(
    "click",
    function () {

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;
        }

        alert("Checkout successful!");

        cart.length = 0;

        updateCart();
    }
);


// ===============================
// START APPLICATION
// ===============================

LoadProducts();