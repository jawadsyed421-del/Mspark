(function () {
  var LOGO = '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 3 6 8v10c0 9 6 16.5 14 19 8-2.5 14-10 14-19V8L20 3Z" fill="currentColor" opacity=".16" stroke="currentColor" stroke-width="2"/><path d="M11 24c2.2 1.6 4.4 1.6 6.6 0 2.2 1.6 4.4 1.6 6.6 0 1.6 1.2 3.2 1.5 4.8.8M20 11v10m0-10 6 7h-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var page = document.body.getAttribute("data-page") || "";
  var solid = document.body.hasAttribute("data-solid-header");

  function cover(c) {
    var p = window.productsIn(c.slug)[0];
    return window.productImg(p.img[0]);
  }

  var megaItems = window.CATEGORIES.map(function (c) {
    var n = window.productsIn(c.slug).length;
    return '<a class="mega-item" href="/shop.html?cat=' + c.slug + '"><img src="' + window.catCover(c) + '" alt="" loading="lazy"><div><span>' +
      c.name + '</span><small>' + n + ' product' + (n === 1 ? '' : 's') + '</small></div></a>';
  }).join("");

  function link(href, label, key) {
    return '<li><a href="' + href + '"' + (page === key ? ' class="active"' : '') + '>' + label + '</a></li>';
  }

  var header =
    '<header class="site-header' + (solid ? ' solid' : '') + '"><div class="wrap nav">' +
      '<a class="logo" href="/">' + LOGO + '<span>MSPARK</span></a>' +
      '<ul class="nav-links">' +
        link("/", "Home", "home") +
        link("/#about", "About Us", "about") +
        link("/#services", "Services", "services") +
        '<li class="has-mega"><button type="button" aria-expanded="false"' + (page === "shop" ? ' class="active"' : '') + '>Marine Store <span class="badge-buy">Buy Now</span> <span class="chev">▼</span></button>' +
          '<div class="mega" role="menu"><div class="mega-head"><strong>Shop by category</strong><a href="/shop.html">View all products →</a></div>' +
          '<div class="mega-grid">' + megaItems + '</div></div></li>' +
        link("/#news", "Media &amp; News", "news") +
        link("/shop.html", "Catalog", "catalog") +
      '</ul>' +
      '<a class="cart-link" href="/cart.html" aria-label="Cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg><span class="cart-count" hidden>0</span></a>' +
      '<a class="btn btn-white nav-cta" href="/#contact">Contact Us</a>' +
      '<button class="menu-toggle" type="button" aria-label="Open menu">☰</button>' +
    '</div></header>';

  var footer =
    '<section class="cta" id="contact"><div class="cta-bg"></div><div class="wrap">' +
      '<h2>Need a part for your boat? Send us the name or a photo and we’ll find it.</h2>' +
      '<a class="btn btn-white" href="mailto:sales@mspark.com">Contact Us <span class="arrow">→</span></a>' +
    '</div></section>' +
    '<footer class="site-footer"><div class="wrap"><div class="foot-grid">' +
      '<div><a class="logo" href="/">' + LOGO + '<span>MSPARK</span></a><p>Spare parts, fishing gear and supplies for local fishing and working boats — all under one roof.</p></div>' +
      '<div><h4>Company</h4><ul><li><a href="/#about">About Us</a></li><li><a href="/#services">Services</a></li><li><a href="/#news">Media &amp; News</a></li></ul></div>' +
      '<div><h4>Marine Store</h4><ul>' + window.CATEGORIES.slice(0, 5).map(function (c) { return '<li><a href="/shop.html?cat=' + c.slug + '">' + c.name + '</a></li>'; }).join("") + '</ul></div>' +
      '<div><h4>More</h4><ul>' + window.CATEGORIES.slice(5).map(function (c) { return '<li><a href="/shop.html?cat=' + c.slug + '">' + c.name + '</a></li>'; }).join("") + '</ul></div>' +
    '</div><div class="copy"><span>© ' + new Date().getFullYear() + ' Mspark. All rights reserved.</span><span>Mumbai, Maharashtra, India</span></div></div></footer>';

  document.getElementById("site-header").outerHTML = header;
  var f = document.getElementById("site-footer");
  if (f) f.outerHTML = footer;

  // Dropdown behaviour: hover on desktop, click everywhere.
  var mega = document.querySelector(".has-mega");
  var btn = mega.querySelector("button");
  var hoverable = window.matchMedia("(hover: hover) and (min-width: 1101px)");
  function setOpen(v) { mega.classList.toggle("open", v); btn.setAttribute("aria-expanded", v ? "true" : "false"); }
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    // On hover devices the menu is already open from mouseenter; a click should keep it open.
    setOpen(hoverable.matches ? true : !mega.classList.contains("open"));
  });
  mega.addEventListener("mouseenter", function () { if (hoverable.matches) setOpen(true); });
  mega.addEventListener("mouseleave", function () { if (hoverable.matches) setOpen(false); });
  document.addEventListener("click", function (e) { if (!mega.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });

  var hdr = document.querySelector(".site-header");
  document.querySelector(".menu-toggle").addEventListener("click", function () { hdr.classList.toggle("menu-open"); });
})();

// Shared product card markup.
window.productCard = function (p) {
  var c = window.catBySlug(p.cat);
  return '<article class="card"><a class="card-link" href="/product.html?id=' + p.id + '"><div class="ph"><img src="' + window.productImg(p.img[0]) + '" alt="' + p.name + '" loading="lazy">' +
    (p.img.length > 1 ? '<span class="n">' + p.img.length + ' photos</span>' : '') + '</div>' +
    '<div class="meta"><span class="cat">' + c.name + '</span><h3>' + p.name + '</h3><span class="view">View details →</span></div></a>' +
    '<button class="card-add" type="button" data-add="' + p.id + '">+ Add to cart</button></article>';
};
