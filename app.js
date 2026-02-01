// //Database for the user control access through the role. 

// const users = [
//     { id: 1, name: "Hugo", email: "user@restorapp.com", role: "user" },
//     { id: 2, name: "Admin", email: "admin@restorapp.com", role: "admin" }
// ];

// // Object with the items for the menu:
// const menu = [
//     { id: 101, name: "Pizza Pepperoni", price: 12, category: "Pizza" },
//     { id: 102, name: "Hamburguesa Clasica", price: 10, category: "Burgers" },
//     { id: 103, name: "Ensalada Cesar", price: 8, category: "Salads" },
//     { id: 104, name: "Pasta Carbonara", price: 14, category: "Pasta" },
// ];

// Variables to use the data.json file
let users = [];
let menu = [];

//Async Function to call the data. 
async function localDataBase() {
    try {
        const response = await fetch("./data.json");
        if(!response.ok) throw new Error("Respuesta del servidor no fue satisfactoria.");

        const data = await response.json();

        users = data.users;
        menu = data.menu;

        console.log("Base de datos cargada correctamente")

        checkSession();
    }
    catch(error) {
        console.log("Error cargando JSON", error);
        alert("Los datos no pudieron ser cargados desde JSON, Revise en Live Server.")
    }
}

// Declare Orders and request fron the localstorage or charge it empty.
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// Declare the currentUser to know who is on the system and waht role and view show. 
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

// Declare the empty object for the shopping cart
let cart = [];

// control the login form from the index. 
const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = document.getElementById("login-email").value;
        login(email);
    });
}

// Function to validate the shopping cart.
function checkCart() {
    const hasItems = cart.some(item => item.id !== undefined);

    const btnConfirm = document.getElementById("btn-confirm");
    btnConfirm.disabled = !hasItems;
}

// Function to validate the status or stock
function validateProfileFields() {
    fields = [inputName.value, inputEmail.value, inputAddress.value];

    const isComplete = fields.every(field => field.trim() !== "");

    if(isComplete) {
        console.log("Perfil listo para guardar.");
    }
    else {
        alert("Por favor, llene todos los campos.");
    }
}



// Function for add a product to the list on the shopping cart
function addToOrder(productId) {
    const productFound = menu.find(p => p.id === productId);
    if (productFound) {
        cart.push(productFound);
        renderCart();
    }
}

// Function to render the shopping cart and no need to charge constantly the page.
function renderCart() {
    const cartList = document.getElementById("cart-list");
    const totalElement = document.getElementById("cart-total");
    const btnConfirm = document.getElementById("btn-confirm");

    cartList.innerHTML = cart.map(item => `<li>${item.name} - $${item.price}</li>`).join("");
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalElement.textContent = total;
    
    // some: Validar si hay items para habilitar botón
    btnConfirm.disabled = !cart.some(item => item.id);
}


// Function to confirm the order on the shopping cart. 
function confirmOrder() {
    const newOrder = {
        id: Date.now(),
        userId: currentUser.id,
        userName: currentUser.name,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + item.price, 0),
        status: "pendiente",
        createdAt: new Date().toLocaleString()
    };

    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));
    cart = [];
    alert("Pedido realizado!");
    renderCart();
    showMyOrders();
}

// Function to control the views through the role as an Admin or as an User.
function showMyOrders() {
    const container = document.getElementById("my-orders-list");
    const myOrders = orders.filter(o => o.userId === currentUser.id);
    container.innerHTML = myOrders.map(o => `
        <div class="order-card">
            <p>ID: ${o.id} - <strong>${o.status}</strong> - $${o.total}</p>
        </div>
    `).join("");
}

// Function to the Admin can view all the information for the orders and control the status: 
function renderAdminOrders(dataToRender) {
    const container = document.getElementById("admin-orders-container");
    container.innerHTML = dataToRender.map(order => `
        <div class="admin-order-card">
            <h4>Pedido: #${order.id} - Cliente: ${order.userName}</h4>
            <p>Total: $${order.total} | Estado: <strong>${order.status}</strong></p>
            
            <div class="admin-controls">
                <select id="select-status-${order.id}">
                    <option value="pendiente" ${order.status === 'pendiente' ? 'selected' : ''}>Pendiente</option>
                    <option value="preparando" ${order.status === 'preparando' ? 'selected' : ''}>Preparando</option>
                    <option value="Listo" ${order.status === 'Listo' ? 'selected' : ''}>Listo</option>
                    <option value="entregado" ${order.status === 'entregado' ? 'selected' : ''}>Entregado</option>
                </select>
                
                <button class="btn-update-status" onclick="confirmStatusUpdate(${order.id})">
                    Actualizar Estado
                </button>
            </div>
        </div>
    `).join("");
}

// function to edit the status provided just from the Admin role. 
function changeOrderStatus(id, newStatus) {
    const order = orders.find(o => o.id === id);
    if (order) {
        order.status = newStatus;
        localStorage.setItem("orders", JSON.stringify(orders));
        renderAdminOrders(orders);
    }
}

// Function to change the status of the order from the admin panel. 
function confirmStatusUpdate(id) {
    const newStatus = document.getElementById(`select-status-${id}`).value;

    changeOrderStatus(id, newStatus);

    alert(`El pedido #${id}, ahora está en estado: ${newStatus}`);
}

// Function to control the route access.
function initAdminPanel() {
    if(currentUser && currentUser.role === "admin") {
        document.getElementById("admin-view").style.display = "block";
        document.getElementById("user-view").style.display = "none";
        document.getElementById("login-view").style.display = "none";

        renderAdminOrders();
    }
    else {
        alert("Acceso denegado. No eres Administrador.");
    }
};

// Function to clear the view on the Index.
function switchView(viewId) {
    const views = ["login-view", "user-view", "admin-view", "profile-view"];
    views.forEach(view => {
        const el = document.getElementById(view);
        if (el) el.style.display = "none";
    });
    
    document.getElementById(viewId).style.display = "block";
    if (viewId === "user-view") { renderMenu(); renderCart(); showMyOrders(); }
    if (viewId === "admin-view") renderAdminOrders(orders);
    if (viewId === "profile-view") renderProfile();
}

// Function to filter the orders
function filterOrders(status) {
    const filtered = (status === 'todos') ? orders : orders.filter(o => o.status === status);
    renderAdminOrders(filtered);
}

// Function to render the profile. 
function renderProfile() {
    const container = document.getElementById("profile-content");
    const myOrders = orders.filter(o => o.userId === currentUser.id);
    const totalSpent = myOrders.reduce((acc, o) => acc + o.total, 0);

    container.innerHTML = `
        <div class="profile-card">
            <h2>Hola, ${currentUser.name}</h2>
            <p>Email: ${currentUser.email}</p>
            <p>Pedidos: ${myOrders.length}</p>
            <p>Total gastado: $${totalSpent}</p>
        </div>
    `;
}

// Function to login and verify the role.
function login(email) {
    const userFound = users.find(u => u.email === email);
    if (userFound) {
        currentUser = userFound;
        localStorage.setItem("currentUser", JSON.stringify(userFound));
        checkSession();
    } else {
        alert("Usuario no encontrado");
    }
}

// Function to Logout the app.
function logout() {
    localStorage.removeItem("currentUser");
    currentUser = null;
    location.reload(); 
}

// Function to render the menu and no need to charge constantly the page.
function renderMenu() {
    const menuContainer = document.getElementById("menu-grid");
    menuContainer.innerHTML = menu.map(product => `
        <div class="product-card">
            <h4>${product.name}</h4>
            <p>Precio: $${product.price}</p>
            <button onclick="addToOrder(${product.id})">Agregar al Pedido</button>
        </div>`
    ).join("");
}

function checkSession() {
    if (currentUser) {
        document.getElementById("main-nav").style.display = "flex";
        if (currentUser.role === "admin") {
            document.getElementById("nav-admin").style.display = "block";
            switchView("admin-view");
        } else {
            switchView("user-view");
        }
    } else {
        switchView("login-view");
    }
}

localDataBase();
// checkSession();

