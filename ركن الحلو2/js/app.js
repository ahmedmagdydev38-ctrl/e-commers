(() => {
  "use strict";

  const WHATSAPP_NUMBER = "201130049823";
  const products = Array.isArray(window.ROKN_PRODUCTS) ? window.ROKN_PRODUCTS : [];
  const branches = Array.isArray(window.ROKN_BRANCHES) ? window.ROKN_BRANCHES : [];
  const state = { category: "الكل", search: "", sort: "default", cart: new Map() };

  const $ = (selector) => document.querySelector(selector);
  const productGrid = $("#productGrid");
  const categoryList = $("#categoryList");
  const cartPanel = $("#cartPanel");
  const cartBackdrop = $("#cartBackdrop");
  const toast = $("#toast");

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function renderCategories() {
    const categories = ["الكل", ...new Set(products.map((item) => item.category))];
    categoryList.innerHTML = categories.map((category) => `
      <button class="category-chip ${state.category === category ? "is-active" : ""}"
        type="button" data-category="${escapeHTML(category)}" aria-pressed="${state.category === category}">
        ${escapeHTML(category)}
      </button>`).join("");
  }

  function filteredProducts() {
    let result = products.filter((item) => {
      const matchesCategory = state.category === "الكل" || item.category === state.category;
      const searchText = `${item.name} ${item.category} ${item.description}`.toLocaleLowerCase("ar");
      return matchesCategory && searchText.includes(state.search.toLocaleLowerCase("ar"));
    });
    if (state.sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name, "ar"));
    return result;
  }

  function renderProducts() {
    const result = filteredProducts();
    $("#resultsCount").textContent = `${result.length} منتجات`;
    $("#emptyProducts").hidden = result.length !== 0;
    productGrid.innerHTML = result.map((item) => `
      <article class="product-card">
        <div class="product-image">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy"
            onerror="this.onerror=null;this.src='assets/logo/logo.webp';this.classList.add('image-fallback')">
          ${item.tag ? `<span class="product-tag">${escapeHTML(item.tag)}</span>` : ""}
        </div>
        <div class="product-info">
          <span class="product-category">${escapeHTML(item.category)}</span>
          <h3>${escapeHTML(item.name)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <div class="product-actions">
            <span class="price-label">السعر عند الطلب</span>
            <button class="add-button" type="button" data-add="${escapeHTML(item.id)}">+ أضف للسلة</button>
          </div>
        </div>
      </article>`).join("");
  }

  function renderBranches() {
    const grid = $("#branchGrid");
    if (!branches.length) {
      grid.innerHTML = `<div class="branch-placeholder"><strong>قريبًا نكون أقرب ليك</strong>سيتم عرض عناوين الفروع بعد إضافة البيانات الرسمية المعتمدة.</div>`;
      return;
    }
    grid.innerHTML = branches.map((branch) => `
      <article class="branch-placeholder">
        <strong>${escapeHTML(branch.name)}</strong>
        <span>${escapeHTML(branch.city || "")}</span>
        <p>${escapeHTML(branch.address || "")}</p>
        ${branch.phone ? `<a href="tel:${escapeHTML(branch.phone)}">اتصل بالفرع</a>` : ""}
      </article>`).join("");
  }

  function cartCount() {
    return [...state.cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  }

  function renderCart() {
    const count = cartCount();
    $("#cartCount").textContent = count;
    const entries = [...state.cart.entries()];
    if (!entries.length) {
      $("#cartItems").innerHTML = `<div class="cart-empty">♡<b>لسه السلة فاضية</b><span>ضيف حاجة حلوة من تشكيلتنا.</span></div>`;
      return;
    }
    $("#cartItems").innerHTML = entries.map(([id, quantity]) => {
      const item = products.find((product) => product.id === id);
      if (!item) return "";
      return `<div class="cart-row">
        <div><h4>${escapeHTML(item.name)}</h4><small>${escapeHTML(item.category)} · السعر عند الطلب</small>
          <div class="quantity-control">
            <button type="button" data-quantity="${escapeHTML(id)}" data-delta="-1" aria-label="تقليل الكمية">−</button>
            <b>${quantity}</b>
            <button type="button" data-quantity="${escapeHTML(id)}" data-delta="1" aria-label="زيادة الكمية">+</button>
          </div>
        </div>
        <button class="remove-item" type="button" data-remove="${escapeHTML(id)}">حذف</button>
      </div>`;
    }).join("");
  }

  function addToCart(id) {
    const product = products.find((item) => item.id === id);
    if (!product) return;
    state.cart.set(id, (state.cart.get(id) || 0) + 1);
    renderCart();
    showToast(`اتضاف ${product.name} للسلة`);
  }

  function openCart() {
    cartPanel.classList.add("is-open");
    cartBackdrop.classList.add("is-open");
    cartPanel.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#closeCart").focus();
  }

  function closeCart() {
    cartPanel.classList.remove("is-open");
    cartBackdrop.classList.remove("is-open");
    cartPanel.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    $("#openCart").focus();
  }

  function sendOrder() {
    const entries = [...state.cart.entries()];
    if (!entries.length) {
      showToast("السلة فاضية، اختار منتجات الأول.");
      return;
    }
    const lines = entries.map(([id, quantity]) => {
      const item = products.find((product) => product.id === id);
      return `• ${item.name} × ${quantity}`;
    });
    const message = [
      "أهلاً ركن الحلو، عايز أأكد الطلب ده:",
      "",
      ...lines,
      "",
      "من فضلكم أكدوا الأسعار والتوافر وتفاصيل التوصيل."
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  categoryList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.category = button.dataset.category;
    renderCategories();
    renderProducts();
  });

  productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
  });

  $("#productSearch").addEventListener("input", (event) => {
    state.search = event.target.value.trim();
    renderProducts();
  });

  $("#productSort").addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderProducts();
  });

  $("#cartItems").addEventListener("click", (event) => {
    const quantityButton = event.target.closest("[data-quantity]");
    const removeButton = event.target.closest("[data-remove]");
    if (quantityButton) {
      const id = quantityButton.dataset.quantity;
      const next = (state.cart.get(id) || 0) + Number(quantityButton.dataset.delta);
      if (next <= 0) state.cart.delete(id);
      else state.cart.set(id, next);
      renderCart();
    }
    if (removeButton) {
      state.cart.delete(removeButton.dataset.remove);
      renderCart();
    }
  });

  $("#openCart").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);
  $("#sendOrder").addEventListener("click", sendOrder);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCart();
  });

  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
  });
  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("scroll", () => {
    document.querySelector(".site-header").classList.toggle("scrolled", window.scrollY > 12);
  }, { passive: true });

  $("#currentYear").textContent = new Date().getFullYear();
  renderCategories();
  renderProducts();
  renderBranches();
  renderCart();

  window.addEventListener("load", () => {
    window.setTimeout(() => $("#loader").classList.add("is-hidden"), 250);
  });
  window.setTimeout(() => $("#loader").classList.add("is-hidden"), 1800);
})();