// Shopping cart, stored in the browser (localStorage). No prices: the order is sent on WhatsApp.
(function () {
  var KEY = "mspark-cart";

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function write(c) {
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    badge();
    document.dispatchEvent(new CustomEvent("cart:change"));
  }
  function find(id) { return window.PRODUCTS.find(function (p) { return p.id === id; }); }

  var Cart = {
    // Returns [{ product, qty }] in the order items were added; drops unknown ids.
    items: function () {
      var c = read();
      return Object.keys(c).map(function (id) { return { product: find(id), qty: c[id] }; })
        .filter(function (x) { return x.product && x.qty > 0; });
    },
    count: function () { return Cart.items().reduce(function (n, x) { return n + x.qty; }, 0); },
    add: function (id, qty) {
      var c = read(); c[id] = Math.min(999, (c[id] || 0) + (qty || 1)); write(c);
    },
    set: function (id, qty) {
      var c = read();
      if (qty > 0) c[id] = Math.min(999, qty); else delete c[id];
      write(c);
    },
    remove: function (id) { Cart.set(id, 0); },
    clear: function () { write({}); }
  };
  window.Cart = Cart;

  function badge() {
    var n = Cart.count();
    [].forEach.call(document.querySelectorAll(".cart-count"), function (el) {
      el.textContent = n; el.hidden = n === 0;
    });
  }

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("cart-toast");
    if (!t) {
      t = document.createElement("div"); t.id = "cart-toast"; t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.innerHTML = msg + ' <a href="/cart.html">View cart →</a>';
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }

  // Any element with data-add="<product id>" adds that product (data-qty-from points at a quantity input).
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]");
    if (!b) return;
    e.preventDefault();
    var qty = 1;
    var src = b.getAttribute("data-qty-from");
    if (src) { var inp = document.querySelector(src); qty = Math.max(1, parseInt(inp && inp.value, 10) || 1); }
    var p = find(b.getAttribute("data-add"));
    if (!p) return;
    Cart.add(p.id, qty);
    b.classList.add("added");
    setTimeout(function () { b.classList.remove("added"); }, 900);
    toast("<b>" + p.name + "</b> added to cart" + (qty > 1 ? " (×" + qty + ")" : "") + ".");
  });

  // Keep the header badge in sync across tabs.
  window.addEventListener("storage", function (e) { if (e.key === KEY) badge(); });
  badge();
})();
