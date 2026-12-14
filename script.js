
"use strict";

/* ==================================
   TICKET BOOKING SYSTEM
================================== */

const form = document.getElementById("form");
const tableBody = document.getElementById("tableBody");

let tickets = [];

try {
  const savedTickets = JSON.parse(localStorage.getItem("tickets") || "[]");
  tickets = Array.isArray(savedTickets) ? savedTickets : [];
} catch {
  tickets = [];
}

function saveTickets() {
  localStorage.setItem("tickets", JSON.stringify(tickets));
}

function displayTickets() {
  if (!tableBody) return;

  tableBody.replaceChildren();

  tickets.forEach((ticket, index) => {
    const row = document.createElement("tr");

    [
      ticket.name,
      ticket.email,
      ticket.from,
      ticket.to,
      ticket.date,
      ticket.travelClass
    ].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value || "";
      row.appendChild(cell);
    });

    const actionCell = document.createElement("td");
    const cancelButton = document.createElement("button");

    cancelButton.textContent = "Cancel";
    cancelButton.className = "btn btn-danger btn-sm";
    cancelButton.addEventListener("click", () => deleteTicket(index));

    actionCell.appendChild(cancelButton);
    row.appendChild(actionCell);
    tableBody.appendChild(row);
  });
}

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const ticket = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      from: document.getElementById("from").value.trim(),
      to: document.getElementById("to").value.trim(),
      date: document.getElementById("date").value,
      travelClass: document.getElementById("class").value
    };

    if (!ticket.from || !ticket.to || ticket.from === ticket.to) {
      alert("Please enter valid departure and destination stations.");
      return;
    }

    tickets.push(ticket);
    saveTickets();
    displayTickets();
    form.reset();

    alert(
      "🎫 Ticket Booked Successfully!\n" +
      "From: " + ticket.from +
      "\nTo: " + ticket.to
    );
  });
}

function deleteTicket(index) {
  if (!confirm("Are you sure you want to cancel this ticket?")) return;

  tickets.splice(index, 1);
  saveTickets();
  displayTickets();
}

displayTickets();

/* ==================================
   TRAIN SEARCH
================================== */

function searchTrains() {
  const from = document.getElementById("searchFrom").value.trim();
  const to = document.getElementById("searchTo").value.trim();
  const results = document.getElementById("trainResults");

  if (!from || !to) {
    alert("Please enter both From and To stations.");
    return;
  }

  if (from.toLowerCase() === to.toLowerCase()) {
    alert("From and To stations cannot be the same.");
    return;
  }

  const trains = [
    { name: "Rajdhani Express", time: "10:00 AM" },
    { name: "Shatabdi Express", time: "02:00 PM" },
    { name: "Duronto Express", time: "06:00 PM" }
  ];

  results.replaceChildren();

  trains.forEach(train => {
    const card = document.createElement("div");
    card.className = "border p-3 mb-2 rounded";

    const heading = document.createElement("h5");
    heading.textContent = train.name;

    const time = document.createElement("p");
    time.textContent = "Time: " + train.time;

    const route = document.createElement("p");
    route.textContent = from + " → " + to;

    const button = document.createElement("button");
    button.className = "btn btn-success btn-sm";
    button.textContent = "Select";

    button.addEventListener("click", () => {
      document.getElementById("from").value = from;
      document.getElementById("to").value = to;
      alert("Selected: " + train.name + "\nPlease complete passenger details.");
      document.getElementById("form").scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });

    card.append(heading, time, route, button);
    results.appendChild(card);
  });
}

window.searchTrains = searchTrains;

/* ==================================
   SERVICES
================================== */

const serviceDetails = {
  booking: {
    title: "Ticket Booking",
    message: "Book your railway tickets using the passenger booking form. Enter your journey details and save your reservation."
  },
  search: {
    title: "Train Search",
    message: "Enter your departure and destination stations to view the sample train options available in this demonstration."
  },
  cancellation: {
    title: "Ticket Cancellation",
    message: "View your booked tickets in the booking section and use the Cancel button to remove a reservation."
  },
  food: {
    title: "Food Services",
    message: "Browse the food menu, add meals to your cart and place a sample food order."
  },
  support: {
    title: "Customer Support",
    message: "Use the Contact Us section to send your questions, feedback or support requests."
  },
  access: {
    title: "Easy Access",
    message: "RailBook is designed to work on mobile phones, tablets and desktop screens."
  }
};

function showService(serviceName) {
  const service = serviceDetails[serviceName];
  if (!service) return;

  document.getElementById("serviceTitle").textContent = service.title;
  document.getElementById("serviceDescription").textContent = service.message;
  document.getElementById("servicePopup").style.display = "flex";
}

function closeService() {
  document.getElementById("servicePopup").style.display = "none";
}

function searchService() {
  const input = document.getElementById("serviceSearch").value.toLowerCase();

  document.querySelectorAll(".service-card").forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(input)
      ? "block"
      : "none";
  });
}

window.showService = showService;
window.closeService = closeService;
window.searchService = searchService;

window.addEventListener("click", function(event) {
  const popup = document.getElementById("servicePopup");

  if (popup && event.target === popup) {
    closeService();
  }
});

/* ==================================
   MEAL BOOKING AND CART
================================== */

(() => {
  const cartItems = document.getElementById("cartItems");
  const totalElement = document.getElementById("total");

  if (!cartItems || !totalElement) return;

  const foods = [
    { id: 1, name: "Veg Sandwich", price: 80, category: "breakfast" },
    { id: 2, name: "Veg Thali", price: 150, category: "lunch" },
    { id: 3, name: "Veg Biryani", price: 130, category: "lunch" },
    { id: 4, name: "Veg Burger", price: 100, category: "snacks" },
    { id: 5, name: "Pizza", price: 180, category: "snacks" },
    { id: 6, name: "Hot Coffee", price: 30, category: "drinks" }
  ];

  let cart = [];

  try {
    const savedCart = JSON.parse(localStorage.getItem("mealCart") || "[]");

    if (Array.isArray(savedCart)) {
      cart = savedCart
        .filter(item =>
          foods.some(food => food.id === item.id) &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0
        )
        .map(item => ({
          ...foods.find(food => food.id === item.id),
          quantity: item.quantity
        }));
    }
  } catch {
    cart = [];
  }

  function saveCart() {
    localStorage.setItem("mealCart", JSON.stringify(cart));
  }

  function calculateTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  function displayCart() {
    cartItems.replaceChildren();

    if (cart.length === 0) {
      const message = document.createElement("p");
      message.textContent = "Your cart is empty.";
      cartItems.appendChild(message);
      totalElement.textContent = "0";
      return;
    }

    cart.forEach(item => {
      const row = document.createElement("div");
      row.className = "cart-item";

      const name = document.createElement("span");
      name.textContent = `${item.name} - ₹${item.price}`;

      const controls = document.createElement("div");

      const decrease = document.createElement("button");
      decrease.textContent = "−";
      decrease.setAttribute("aria-label", "Decrease quantity");
      decrease.addEventListener("click", () => changeQuantity(item.id, -1));

      const quantity = document.createElement("strong");
      quantity.textContent = ` ${item.quantity} `;

      const increase = document.createElement("button");
      increase.textContent = "+";
      increase.setAttribute("aria-label", "Increase quantity");
      increase.addEventListener("click", () => changeQuantity(item.id, 1));

      const subtotal = document.createElement("strong");
      subtotal.textContent = ` ₹${item.price * item.quantity} `;

      const remove = document.createElement("button");
      remove.textContent = "Remove";
      remove.addEventListener("click", () => removeItem(item.id));

      controls.append(decrease, quantity, increase, subtotal, remove);
      row.append(name, controls);
      cartItems.appendChild(row);
    });

    totalElement.textContent = calculateTotal();
  }

  function addToCart(id) {
    const food = foods.find(item => item.id === id);
    if (!food) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ ...food, quantity: 1 });
    }

    saveCart();
    displayCart();
  }

  function changeQuantity(id, amount) {
    const item = cart.find(food => food.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
      cart = cart.filter(food => food.id !== id);
    }

    saveCart();
    displayCart();
  }

  function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    displayCart();
  }

  function filterFood(category, button) {
    document.querySelectorAll(".categories button").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    document.querySelectorAll(".food-card").forEach(card => {
      card.style.display =
        category === "all" || card.dataset.category === category
          ? "block"
          : "none";
    });
  }

  function checkout() {
    if (cart.length === 0) {
      alert("Please add food items to your cart!");
      return;
    }

    const order = {
      orderId: "MEAL" + Date.now(),
      items: cart.map(item => ({ ...item })),
      total: calculateTotal(),
      date: new Date().toLocaleString(),
      status: "Confirmed"
    };

    try {
      const savedOrders = JSON.parse(localStorage.getItem("mealOrders") || "[]");
      const orders = Array.isArray(savedOrders) ? savedOrders : [];

      orders.push(order);
      localStorage.setItem("mealOrders", JSON.stringify(orders));

      alert(
        "Meal Order Successful!\nOrder ID: " + order.orderId +
        "\nTotal Amount: ₹" + order.total
      );

      cart = [];
      saveCart();
      displayCart();
    } catch (error) {
      console.error(error);
      alert("Unable to place order. Please try again.");
    }
  }

  window.addToCart = addToCart;
  window.filterFood = filterFood;
  window.checkout = checkout;

  displayCart();
})();

/* ==================================
   CONTACT FORM
================================== */

(() => {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  const status = document.getElementById("contactStatus");

  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const contact = {
      id: "MSG" + Date.now(),
      name: document.getElementById("contactName").value.trim(),
      email: document.getElementById("contactEmail").value.trim(),
      phone: document.getElementById("contactPhone").value.trim(),
      subject: document.getElementById("contactSubject").value.trim(),
      message: document.getElementById("contactMessage").value.trim(),
      date: new Date().toLocaleString()
    };

    if (Object.values(contact).some(value => !value)) {
      status.textContent = "Please fill all fields!";
      return;
    }

    try {
      const saved = JSON.parse(localStorage.getItem("contactMessages") || "[]");
      const messages = Array.isArray(saved) ? saved : [];

      messages.push(contact);
      localStorage.setItem("contactMessages", JSON.stringify(messages));

      status.textContent = "Your message has been submitted successfully!";
      contactForm.reset();
    } catch (error) {
      console.error(error);
      status.textContent = "Unable to save your message. Please try again.";
    }
  });
})();

/* ==================================
   LOGIN / SIGNUP
================================== */

function switchAuth(type) {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const loginTab = document.getElementById("loginTab");
  const signupTab = document.getElementById("signupTab");
  const message = document.getElementById("authMessage");

  message.textContent = "";

  const isLogin = type === "login";
  loginForm.hidden = !isLogin;
  signupForm.hidden = isLogin;

  loginTab.classList.toggle("active", isLogin);
  signupTab.classList.toggle("active", !isLogin);
}

document.getElementById("signupForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const message = document.getElementById("authMessage");

  let users = [];

  try {
    const saved = JSON.parse(localStorage.getItem("railwayUsers") || "[]");
    users = Array.isArray(saved) ? saved : [];
  } catch {
    users = [];
  }

  if (users.some(user => user.email.toLowerCase() === email.toLowerCase())) {
    message.textContent = "This email is already registered. Please login.";
    message.style.color = "red";
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("railwayUsers", JSON.stringify(users));

  message.textContent = "Signup successful! You can now login.";
  message.style.color = "green";

  this.reset();
  switchAuth("login");
});

document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const message = document.getElementById("authMessage");

  let users = [];

  try {
    const saved = JSON.parse(localStorage.getItem("railwayUsers") || "[]");
    users = Array.isArray(saved) ? saved : [];
  } catch {
    users = [];
  }

  const user = users.find(item =>
    item.email.toLowerCase() === email.toLowerCase() &&
    item.password === password
  );

  if (!user) {
    message.textContent = "Incorrect email or password.";
    message.style.color = "red";
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify({
    name: user.name,
    email: user.email
  }));

  message.textContent = "Welcome, " + user.name + "!";
  message.style.color = "green";
});

window.switchAuth = switchAuth;

/* ==================================
   NAVBAR: CLOSE MOBILE MENU AFTER CLICK
================================== */

document.querySelectorAll("#mainNavbar .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("mainNavbar");

    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

/* ==================================
   NAVBAR ACTIVE SECTION HIGHLIGHT
================================== */

const pageSections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll("#mainNavbar .nav-link");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
 
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  }, { rootMargin: "-25% 0px -60% 0px" });

  pageSections.forEach(section => sectionObserver.observe(section));
}

console.log("RailBook website loaded successfully!");
