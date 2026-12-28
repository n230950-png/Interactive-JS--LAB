

// GLOBAL VARIABLES
const canteenName = "RGUKT Campus Canteen";
const gstRate = 5;
let cart = [];


// 1. VARIABLES AND SCOPE

function exploreVariables() {
    var foodItem = "Biryani";
    let quantity = 2;
    const price = 150;

    let message = canteenName;

    // Function scope
    function showBill() {
        let total = price * quantity;
        return total;
    }

    // Block scope
    if (true) {
        let discount = 50;
        const gst = 5;
        console.log(discount, gst);
    }

    // Lexical scope
    function cartDetails() {
        let total = 500;

        function displayTotal() {
            return total;
        }

        return displayTotal();
    }

    document.getElementById("variableOutput").textContent =
        "Canteen: " + message +
        "\nFood Item: " + foodItem +
        "\nQuantity: " + quantity +
        "\nPrice: ₹" + price +
        "\nFunction Scope Total: ₹" + showBill() +
        "\nLexical Scope Total: ₹" + cartDetails();

    console.log("var, let and const demonstrated");
}


// 2. JAVASCRIPT FUNCTIONS

// Function Declaration
function functionDeclaration() {
    function calculateTotal(price, quantity) {
        return price * quantity;
    }

    document.getElementById("functionOutput").textContent =
        "Function Declaration: ₹" + calculateTotal(100, 2);
}


// Function Expression
function functionExpression() {
    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    document.getElementById("functionOutput").textContent =
        "Function Expression GST: ₹" + calculateGST(500);
}


// Arrow Function
function arrowFunction() {
    const calculateDiscount = (amount) => amount * 0.10;

    document.getElementById("functionOutput").textContent =
        "Arrow Function Discount: ₹" + calculateDiscount(500);
}


// Anonymous Function
function anonymousFunction() {
    const execute = function() {
        return "Anonymous Function executed!";
    };

    document.getElementById("functionOutput").textContent =
        execute();
}


// IIFE
function runIIFE() {
    (function() {
        document.getElementById("functionOutput").textContent =
            "Canteen Application Initialized using IIFE!";
    })();
}


// 3. JAVASCRIPT EVENTS

const mouseBtn = document.getElementById("mouseBtn");

if (mouseBtn) {

    mouseBtn.addEventListener("click", function() {
        document.getElementById("mouseOutput").textContent =
            "Mouse Click Event Executed!";
    });

    mouseBtn.addEventListener("dblclick", function() {
        document.getElementById("mouseOutput").textContent =
            "Double Click Event Executed!";
    });

    mouseBtn.addEventListener("mouseover", function() {
        this.style.background = "#e76f51";
    });

    mouseBtn.addEventListener("mouseout", function() {
        this.style.background = "#1976a5";
    });

    mouseBtn.addEventListener("mousedown", function() {
        document.getElementById("mouseOutput").textContent =
            "Mouse Down Event!";
    });

    mouseBtn.addEventListener("mouseup", function() {
        document.getElementById("mouseOutput").textContent =
            "Mouse Up Event!";
    });

    mouseBtn.addEventListener("mousemove", function() {
        console.log("Mouse movement detected");
    });
}


// Input Event
document.getElementById("searchInput")
    .addEventListener("input", function() {

        document.getElementById("searchOutput").textContent =
            "You typed: " + this.value;
    });


// Keyboard Events
const keyInput = document.getElementById("keyInput");

keyInput.addEventListener("keydown", function(event) {
    document.getElementById("keyOutput").textContent =
        "Key pressed: " + event.key;
});

keyInput.addEventListener("keyup", function() {
    console.log("Key released");
});


// 4. EVENT TRIGGERS

const eventButton = document.getElementById("eventButton");

function eventMessage() {
    document.getElementById("triggerOutput").textContent =
        "Event Listener Executed!";
}

eventButton.addEventListener("click", eventMessage);


// DOM Event Property
eventButton.onclick = function() {
    console.log("DOM Event Property Executed");
};


// Auto Add to Cart using click()
function autoAdd() {
    const addButton = document.querySelector(".add-btn");

    if (addButton) {
        addButton.click();

        document.getElementById("triggerOutput").textContent =
            "Auto Add to Cart Triggered!";
    } else {
        document.getElementById("triggerOutput").textContent =
            "Add button not found!";
    }
}


// Remove Event Listener
function removeEvent() {
    eventButton.removeEventListener("click", eventMessage);

    document.getElementById("triggerOutput").textContent =
        "Event Listener Removed!";
}


// Custom Event
function generateCustomEvent() {

    const customEvent = new CustomEvent("cartUpdated", {
        detail: {
            message: "Custom Cart Event Generated!"
        }
    });

    document.dispatchEvent(customEvent);
}


// 5. POPUP BOXES

function showAlert() {
    alert("Welcome to RGUKT Campus Canteen!");
}


function confirmorder() {
    let result = confirm("Do you want to place the order?");

    if (result) {
        document.getElementById("popupOutput").textContent =
            "Order Confirmed!";
    } else {
        document.getElementById("popupOutput").textContent =
            "Order Cancelled!";
    }
}


function enterName() {
    let customerName = prompt("Enter your name:");

    if (customerName && customerName.trim()) {
        document.getElementById("popupOutput").textContent =
            "Welcome " + customerName + "!";
    } else {
        document.getElementById("popupOutput").textContent =
            "No name entered.";
    }
}


// 6. SHOPPING CART

function addToCart(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    console.log(name + " added to cart");
}


// Change Quantity
function changeQuantity(name, amount) {

    let item = cart.find(item => item.name === name);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(name);
        return;
    }

    updateCart();
}


// Remove Item
function removeItem(name) {

    cart = cart.filter(item => item.name !== name);

    updateCart();
}


// Calculate Bill
function calculateBill(price, quantity) {
    return price * quantity;
}


// GST Function Expression
const calculateGST = function(amount) {
    return amount * gstRate / 100;
};


// Discount Arrow Function
const calculateDiscount = amount => amount * 0.10;


// Update Cart
function updateCart() {

    let cartItems = document.getElementById("cartItems");

    let subtotal = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cart.forEach(item => {

        let itemTotal = calculateBill(
            item.price,
            item.quantity
        );

        subtotal += itemTotal;

        // Create cart row
        const row = document.createElement("div");
        row.className = "cart-row";

        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = item.name;

        const priceText = document.createElement("p");
        priceText.textContent =
            "₹" + item.price +
            " x " + item.quantity +
            " = ₹" + itemTotal.toFixed(2);

        details.appendChild(name);
        details.appendChild(priceText);

        const buttons = document.createElement("div");

        const increaseBtn = document.createElement("button");
        increaseBtn.textContent = "+";
        increaseBtn.addEventListener("click", function() {
            changeQuantity(item.name, 1);
        });

        const decreaseBtn = document.createElement("button");
        decreaseBtn.textContent = "-";
        decreaseBtn.addEventListener("click", function() {
            changeQuantity(item.name, -1);
        });

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", function() {
            removeItem(item.name);
        });

        buttons.appendChild(increaseBtn);
        buttons.appendChild(decreaseBtn);
        buttons.appendChild(removeBtn);

        row.appendChild(details);
        row.appendChild(buttons);

        cartItems.appendChild(row);
    });


    // Bill Calculation
    let gst = calculateGST(subtotal);

    let discount = calculateDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;


    // Display Bill
    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        finalTotal.toFixed(2);


    // Dispatch Custom Event
    document.dispatchEvent(
        new CustomEvent("cartUpdated", {
            detail: {
                subtotal: subtotal
            }
        })
    );
}


// 7. FOOD SEARCH INPUT EVENT

document.getElementById("foodSearch")
    .addEventListener("input", function() {

        let searchValue = this.value.toLowerCase();

        let foodCards = document.querySelectorAll(".food-card");

        foodCards.forEach(card => {

            let foodName =
                card.getAttribute("data-name").toLowerCase();

            card.style.display =
                foodName.includes(searchValue) ? "block" : "none";

        });
    });


// 8. PLACE ORDER

function placeOrder() {

    if (cart.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    let customerName = prompt("Enter your name:");

    if (!customerName || !customerName.trim()) {
        alert("Please enter a valid name!");
        return;
    }

    customerName = customerName.trim();

    let confirmation = confirm(
        "Hello " + customerName +
        ", do you want to confirm your order?"
    );

    if (confirmation) {

        let total =
            document.getElementById("finalTotal").textContent;

        alert(
            "Order Placed Successfully!\n" +
            "Customer: " + customerName +
            "\nFinal Bill: ₹" + total
        );

        cart = [];

        updateCart();

    } else {

        alert("Order Cancelled!");

    }
}


// 9. INITIALIZE APPLICATION USING IIFE

(function() {

    console.log("Canteen Application Initialized!");

    console.log("Welcome to " + canteenName);

})();


// 10. FORM EVENTS

const studentName = document.getElementById("studentName");

studentName.addEventListener("focus", function() {
    this.style.background = "#e9f6ff";
});

studentName.addEventListener("blur", function() {
    this.style.background = "white";
});


// Category Change Event
document.getElementById("foodCategory")
    .addEventListener("change", function() {

        console.log("Selected category: " + this.value);

    });


// Form Submit Event
document.getElementById("demoForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("formOutput").textContent =
            "Welcome " + studentName.value + "!";

    });


// Cart Updated Event
document.addEventListener("cartUpdated", function(event) {

    document.getElementById("triggerOutput").textContent =
        event.detail.message ||
        "Cart updated. Subtotal: ₹" +
        event.detail.subtotal.toFixed(2);

});


// Initial Cart Display
updateCart();

 Typewriter.js
new Typewriter("#typewriter-text", { loop: true, delay: 60, deleteSpeed: 30 })
  .typeString("Welcome to RGUKT Canteen!").pauseFor(1500).deleteAll()
  .typeString("Order Your Favourite Food!").pauseFor(1500).deleteAll()
  .typeString("Fresh Food, Happy Campus!").pauseFor(1500).deleteAll()
  .start();

// Particles.js
// particlesJS("particles-js", {
//   particles: {
//     number: { value: 60 },
//     color: { value: "#0f9d8a" },
//     line_linked: { color: "#0f9d8a" },
//     move: { speed: 2 }
//   },
//   interactivity: {
//     events: {
//       onhover: { enable: true, mode: "grab" },
//       onclick: { enable: true, mode: "push" }
//     }
//   }
// });

  

//  // Vanilla Tilt.js
//  VanillaTilt.init(document.querySelectorAll(".food-card"), {
//    max: 12, speed: 400, scale: 1.04, glare: true, "max-glare": 0.25
//  });