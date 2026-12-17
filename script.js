// FOODUP - COMPLETE WEBSITE SCRIPT
// Menu + Cart + Deals + Search + Orders + Email Notifications

const WA = "923006764618";
const BACKEND_URL = "http://localhost:3000";

const FALLBACK_IMG = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80";

const MENU = [
  ["🍕 Pizza","pizza",[["Chicken Tikka Pizza",750],["Cheese Pizza",650],["Chicken Fajita Pizza",800],["BBQ Chicken Pizza",850],["Malai Boti Pizza",900],["Spicy Chicken Pizza",780],["Veggie Pizza",600],["Beef Pizza",950],["Cheesy Blast Pizza",950],["Family Pizza",1200]]],
  ["🍔 Burgers","burger",[["Zinger Burger",450],["Chicken Burger",350],["Beef Burger",500],["Cheese Burger",400],["Double Decker",650],["Spicy Burger",420],["Fish Burger",480],["Shami Burger",300],["Loaded Burger",600],["Family Burger",900]]],
  ["🍗 Wings","wings",[["Crispy Wings with Dip",550],["Spicy Crispy Wings",600],["Hot Fried Wings",500],["Chicken Strips with Sauce",580],["Spicy Fried Chicken",520]]],
  ["🌯 Wraps","wrap",[["Chicken Shawarma Wrap",380],["Spicy Red Shawarma Wrap",420],["Avocado Chicken Wrap",450],["Beef Wrap with Fries",480],["Malai Chicken Wrap",400]]],
  ["🍟 Fries","fries",[["Masala Fries",250],["Cheese Fries",320],["Classic Fries with Ketchup",220],["Classic Masala Fries Bowl",250]]],
  ["🍝 Pasta","pasta",[["Penne Pasta Tomato Sauce",550],["Cheesy Baked Pasta / Lasagna",650],["Spicy Penne Pasta",580],["Extra Cheesy Baked Lasagna",680],["Beef Ragu Tagliatelle Pasta",700]]],
  ["🥪 Sandwich","sandwich",[["Club Sandwich",449]]],
  ["🍗 Fried Chicken","friedchicken",[["Crispy Fried Chicken",599],["Crispy Chicken Strips",549],["Crispy Broast Basket",999]]]
];

const PHOTOS = {
  pizza: [
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1573821663912-6df460f9c684?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80"
  ],

  burger: [
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1551782450-17144efb9c50?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80"
  ],

  wings: [
    "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&q=80"
  ],

  wrap: [
    "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=600&q=80"
  ],

  fries: [
    "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=80"
  ],

  pasta: [
    "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=600&q=80"
  ],

  sandwich: [
    "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
  ],

  friedchicken: [
    "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&q=80"
  ]
};


// GLOBAL VARIABLES
const items = [];
let cart = {};
let toastTimer;

function $(id) {
  return document.getElementById(id);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, function(c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c];
  });
}

function reg(n, p) {
  items.push({ n: n, p: p });
  return items.length - 1;
}

function getSavedOrders() {
  try {
    const d = JSON.parse(localStorage.getItem("foodup_orders") || "[]");
    return Array.isArray(d) ? d : [];
  } catch(e) {
    return [];
  }
}


// MENU GENERATION
let html = "";
let nav = "";

MENU.forEach(function(menuGroup, s) {
  const title = menuGroup[0];
  const key = menuGroup[1];
  const list = menuGroup[2];

  nav += '<a href="#sec' + s + '">' + title + '</a>';

  html += '<h2 id="sec' + s + '">' + title + '</h2><div class="menu">';

  list.forEach(function(item, i) {
    const n = item[0];
    const p = item[1];
    const id = reg(n, p);

    const imgSrc =
      PHOTOS[key] && PHOTOS[key][i]
        ? PHOTOS[key][i]
        : FALLBACK_IMG;

    html +=
      '<div class="card">' +
      '<img src="' + imgSrc + '" alt="' + esc(n) + '" loading="lazy">' +
      '<h3>' + esc(n) + '</h3>' +
      '<p class="price">Rs ' + p + '</p>' +
      '<button type="button" data-add="' + id + '">Add to Cart</button>' +
      '</div>';
  });

  html += '</div>';
});

nav += '<a href="#deals">🔥 Big Deals</a><a href="#order">🛒 Order</a>';

$("menu").innerHTML = html;
$("nav").innerHTML = nav;


// SEARCH
function handleSearch() {
  const input = $("searchInput");
  const q = input ? input.value.trim().toLowerCase() : "";

  document.querySelectorAll("#menu .card").forEach(function(card) {
    card.style.display =
      !q || card.textContent.toLowerCase().includes(q) ? "" : "none";
  });

  document.querySelectorAll("#dealsBox .deal-card").forEach(function(card) {
    card.style.display =
      !q || card.textContent.toLowerCase().includes(q) ? "" : "none";
  });
}

function clearSearch() {
  if ($("searchInput")) {
    $("searchInput").value = "";
  }

  handleSearch();
}


// CART
function add(id) {
  cart[id] = (cart[id] || 0) + 1;
  render();

  $("toast").classList.add("on");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(function() {
    $("toast").classList.remove("on");
  }, 900);
}

function chg(id, d) {
  cart[id] = (cart[id] || 0) + d;

  if (cart[id] <= 0) {
    delete cart[id];
  }

  render();
}

function delItem(id) {
  delete cart[id];
  render();
}

function totals() {
  let q = 0;
  let t = 0;

  for (const id in cart) {
    q += cart[id];
    t += cart[id] * items[id].p;
  }

  return { q: q, t: t };
}

function render() {
  const result = totals();
  const q = result.q;
  const t = result.t;

  $("barTxt").textContent =
    q ? "🛒 " + q + " items - Rs " + t : "Cart is empty";

  const ids = Object.keys(cart);

  if (ids.length) {
    $("list").innerHTML = ids.map(function(id) {
      return (
        '<div class="row">' +
        '<span class="n">' + esc(items[id].n) +
        '<br><small>Rs ' + items[id].p + ' each</small></span>' +
        '<span class="qty">' +
        '<button type="button" data-chg="' + id + '|-1">-</button>' +
        '<b>' + cart[id] + '</b>' +
        '<button type="button" data-chg="' + id + '|1">+</button>' +
        '<button type="button" data-del="' + id +
        '" style="background:#E63946;color:#fff;border:none;padding:4px 8px;border-radius:6px;margin-left:6px;">✕</button>' +
        '</span></div>'
      );
    }).join("");
  } else {
    $("list").innerHTML =
      '<div class="empty">Cart is empty. Add items from the menu above.</div>';
  }

  $("total").textContent = q ? "Total: Rs " + t : "";
}


// DEALS
const DEALS_LIST = [
  { n: "Big Deal 1 - Pizza Feast", p: 2735 },
  { n: "Big Deal 2 - Family Combo", p: 3590 },
  { n: "Big Deal 3 - Student Deal", p: 1599 },
  { n: "Big Deal 4 - Pizza Party", p: 3350 },
  { n: "Big Deal 5 - Wings Blast", p: 2450 },
  { n: "Big Deal 6 - Full Family", p: 5080 }
];

const dealIds = DEALS_LIST.map(function(d) {
  return reg(d.n, d.p);
});


// VALIDATE ORDER
function validateOrder() {
  const name = $("nm").value.trim();
  const mob = $("mb").value.replace(/[\s-]/g, "");
  const email = $("em").value.trim();
  const addr = $("ad").value.trim();

  const result = totals();
  const q = result.q;
  const t = result.t;

  let e = "";

  if (!q) {
    e = "Add at least one item to your cart.";
  } else if (!name) {
    e = "Please enter your name.";
  } else if (!/^(03\d{9}|\+?923\d{9})$/.test(mob)) {
    e = "Enter a valid mobile number.";
  } else if (!/^[^\s@]+@gmail\.com$/i.test(email)) {
    e = "Please enter a valid Gmail address.";
  } else if (addr.length < 5) {
    e = "Please enter your full delivery address.";
  }

  $("err").textContent = e;

  if (e) return null;

  const orderItems = Object.keys(cart).map(function(id) {
    return {
      name: items[id].n,
      qty: cart[id],
      price: items[id].p,
      subtotal: cart[id] * items[id].p
    };
  });

  return {
    orderId: "FD-" + Date.now(),
    name: name,
    phone: mob,
    mobile: mob,
    email: email,
    address: addr,
    items: orderItems,
    total: t,
    time: new Date().toLocaleString(),
    emailStatus: "Pending"
  };
}


// RECEIPT
function openReceipt(order) {
  const rowsHtml = order.items.map(function(item) {
    return (
      '<div class="receipt-line"><span>' +
      esc(item.qty) + "x " + esc(item.name) +
      '</span><b>Rs ' + esc(item.subtotal) +
      '</b></div>'
    );
  }).join("");

  const status = order.emailStatus || {};

  let statusText = "Email status not available.";

  if (typeof status === "string") {
    statusText = status;
  } else {
    const customerSent = status.customer === true;
    const adminSent = status.admin === true;

    if (customerSent && adminSent) {
      statusText = "Customer and Admin emails sent successfully.";
    } else if (customerSent) {
      statusText = "Customer email sent. Admin email failed.";
    } else if (adminSent) {
      statusText = "Admin email sent. Customer email failed.";
    } else {
      statusText = "Email sending could not be confirmed.";
    }
  }

  $("receiptBody").innerHTML =
    "<p><b>Order ID:</b> " + esc(order.orderId) + "</p>" +
    "<p><b>Time:</b> " + esc(order.time) + "</p>" +
    "<p><b>Name:</b> " + esc(order.name) + "</p>" +
    "<p><b>Phone:</b> " + esc(order.phone) + "</p>" +
    "<p><b>Gmail:</b> " + esc(order.email) + "</p>" +
    "<p style='background:#f2f2f2;padding:8px;border-radius:6px;'>" +
    "<b>Order Status:</b> Order received by FOODUP.<br>" +
    "<b>Email Status:</b> " + esc(statusText) +
    "</p>" +
    "<p><b>Address:</b> " + esc(order.address) + "</p>" +
    '<hr style="margin:10px 0;border:none;border-top:1px solid #eee;">' +
    rowsHtml +
    '<div class="receipt-total">Total: Rs ' +
    esc(order.total) + "</div>";

  $("receiptModal").classList.add("open");
}

function closeReceipt() {
  $("receiptModal").classList.remove("open");
}

function clearCartAfterOrder() {
  cart = {};
  render();

  if ($("orderForm")) {
    $("orderForm").reset();
  }

  $("err").textContent = "";
}


// SEND ORDER TO BACKEND
async function sendOrderToBackend(orderData) {
  try {
    const response = await fetch(BACKEND_URL + "/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(orderData)
    });

    const result = await response.json();

    console.log("Backend Response:", result);

    if (!response.ok || result.success !== true) {
      throw new Error(
        result.message || result.error || "Order could not be saved."
      );
    }

    return result;

  } catch (error) {
    console.error("Backend Error:", error);

    return {
      success: false,
      message: error.message
    };
  }
}


// PLACE WEBSITE ORDER
async function placeWebsiteOrder() {
  const order = validateOrder();

  if (!order) return;

  const siteBtn = document.querySelector(".btn-site");

  if (siteBtn) {
    siteBtn.disabled = true;
    siteBtn.textContent = "Please wait...";
  }

  try {
    const result = await sendOrderToBackend(order);

    if (!result.success) {
      alert(
        "Order could not be sent to the server.\n\n" +
        result.message +
        "\n\nPlease try again."
      );

      return;
    }

    order.emailStatus = result.emailStatus || {
      customer: false,
      admin: false
    };

    const saved = getSavedOrders();
    saved.push(order);

    localStorage.setItem(
      "foodup_orders",
      JSON.stringify(saved)
    );

    console.log("Order successfully saved!");
    console.log("Email Status:", order.emailStatus);

    clearCartAfterOrder();
    showSavedOrders();
    openReceipt(order);

  } finally {
    if (siteBtn) {
      siteBtn.disabled = false;
      siteBtn.textContent = "🛒 Place Order on Website";
    }
  }
}


// WHATSAPP ORDER
function sendWhatsAppOrder() {
  const order = validateOrder();

  if (!order) return;

  let msg = "🍴 *FOODUP - New Order*%0A%0A";

  msg += "*Order ID:* " + order.orderId + "%0A";
  msg += "*Name:* " + encodeURIComponent(order.name) + "%0A";
  msg += "*Phone:* " + order.phone + "%0A";
  msg += "*Gmail:* " + encodeURIComponent(order.email) + "%0A";
  msg += "*Address:* " + encodeURIComponent(order.address) + "%0A%0A";

  order.items.forEach(function(it) {
    msg += it.qty + "x " +
      encodeURIComponent(it.name) +
      " - Rs " + it.subtotal + "%0A";
  });

  msg += "%0A*Total: Rs " + order.total + "*";

  window.open(
    "https://wa.me/" + WA + "?text=" + msg,
    "_blank"
  );

  clearCartAfterOrder();
}


// SHOW SAVED ORDERS
function showSavedOrders() {
  const orders = getSavedOrders();
  const box = document.getElementById("savedOrders");

  if (!box) return;

  if (orders.length === 0) {
    box.innerHTML = "No Saved Order Yet";
    return;
  }

  box.innerHTML =
    "<b>Saved Orders: " + orders.length + "</b><br><br>" +

    orders.map(function(o, i) {
      return (
        (i + 1) +
        ". <b>Name:</b> " + esc(o.name) +
        " | <b>Phone:</b> " + esc(o.phone) +
        " | <b>Gmail:</b> " + esc(o.email) +
        " | <b>Total:</b> Rs " + esc(o.total) +
        "<br>Items: " +
        o.items.map(function(it) {
          return esc(it.name) + " x" + esc(it.qty);
        }).join(", ")
      );
    }).join("<br><br>");
}


// ALL BUTTONS
document.addEventListener("click", function(e) {

  const addBtn = e.target.closest("[data-add]");

  if (addBtn) {
    add(Number(addBtn.dataset.add));
    return;
  }

  const chgBtn = e.target.closest("[data-chg]");

  if (chgBtn) {
    const parts = chgBtn.dataset.chg.split("|");
    chg(Number(parts[0]), Number(parts[1]));
    return;
  }

  const delBtn = e.target.closest("[data-del]");

  if (delBtn) {
    delItem(Number(delBtn.dataset.del));
    return;
  }

  const dealBtn = e.target.closest("[data-deal]");

  if (dealBtn) {
    add(dealIds[Number(dealBtn.dataset.deal)]);
    return;
  }
});


// WEBSITE INITIALIZATION
if ($("searchInput")) {
  $("searchInput").addEventListener("input", handleSearch);
}

render();
showSavedOrders();