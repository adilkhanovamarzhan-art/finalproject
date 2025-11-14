// ====== Data ======
const products = [
  {
    id: 1,
    name: "Soft Glow Skin Tint",
    category: "Face",
    price: 8900,
    image: "https://media.ulta.com/i/ulta/2634243?w=500&h=500",
    description: "Lightweight skin tint for an everyday dewy finish."
  },
  {
    id: 2,
    name: "Evening Steppe Blush",
    category: "Face",
    price: 7500,
    image: "https://blkcosmetics.com.ph/cdn/shop/files/bonbon_5c54a752-803d-49c9-bac8-7772946f7b7d_2048x.png?v=1753603799",
    description: "Soft peach blush inspired by Kazakh sunset tones."
  },
  {
    id: 3,
    name: "Cloud Kiss Lip Tint",
    category: "Lips",
    price: 6500,
    image: "https://media.ulta.com/i/ulta/2608675?w=500&h=500",
    description: "Airy tint for blurred, cloud-like lips."
  },
  {
    id: 4,
    name: "Pastel Stories Eyeshadow Duo",
    category: "Eyes",
    price: 9200,
    image: "https://main-cdn.sbermegamarket.ru/big1/hlr-system/-25/536/901/141/113/5/100026882251b0.jpg",
    description: "Two soft matte shades for everyday looks."
  },
  {
    id: 5,
    name: "Silk Liner Pen",
    category: "Eyes",
    price: 5800,
    image: "https://chaprabeautyshop.com/cdn/shop/products/7894-Silk-Pen-Eyeliner.png?v=1655486449",
    description: "Ultra-thin eyeliner for subtle definition."
  },
  {
    id: 6,
    name: "Milk Tea Lip Balm",
    category: "Lips",
    price: 4900,
    image: "https://png.pngtree.com/png-vector/20241101/ourmid/pngtree-3d-realistic-lip-balm-mockup-png-image_14221546.png",
    description: "Moisturising balm with a warm nude tint."
  }
];

const galleryItems = [
  { src: "https://www.elfcosmetics.com/dw/image/v2/BBXC_PRD/on/demandware.static/-/Sites-elf-master/default/dwe0d6bf12/2024/SoftGlamSatinFoundation/Medium/84948_Closed_v4_R.jpg?sfrm=png&strip=false", category: "face", caption: "Soft base with satin glow." },
  { src: "https://fanandfa.com/cdn/shop/files/83750_OpenA_2_V7_R.jpg?v=1736588994&width=1445", category: "face", caption: "Minimal everyday blush." },
  { src: "https://medias.lookatme.com.ph/publishing/LOOKPH-50050118-front-zoom.jpg?version=1728403084", category: "lips", caption: "Blurry nude lip tint." },
  { src: "https://focusbeautystyle.com/vision/2020/10/SOFT-CORAL-BACK.jpg", category: "lips", caption: "Soft coral lip focus." },
  { src: "https://pastelcosmeticsuk.com/cdn/shop/products/Pastel-cosmetics-uk-eyeshadow-palette-natural_464.jpg?v=1623343596", category: "eyes", caption: "Pastel eyeshadow." },
  { src: "https://lithebeauty.ca/cdn/shop/products/Lithe-Lashes_False-Lashes-Accessories_Grip-Liner_2-in-1-Eyeliner-Lashe-Adhesive-1.png?v=1749141249", category: "eyes", caption: "Thin liner and clean lashes." }
];

// ====== Helpers ======
function formatPrice(price) {
  return new Intl.NumberFormat("ru-RU", { style: "currency", currency: "KZT", maximumFractionDigits: 0 }).format(price);
}

// ====== DOM Ready ======
$(function () {
  // Year in footer
  $("#year").text(new Date().getFullYear());

$(document).ready(function () {
    // При клике на кнопку меню показываем/скрываем мобильное меню
    $('#menuToggle').on('click', function () {
        $('#mobileMenu').toggle();  // Показать или скрыть меню
    });
});



  // Back to top
  const $backTop = $("#backTop");
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 300) {
      $backTop.addClass("visible");
    } else {
      $backTop.removeClass("visible");
    }
  });
  $backTop.on("click", function (e) {
    e.preventDefault();
    $("html, body").animate({ scrollTop: 0 }, 500);
  });

  // Highlight active nav link
  const path = window.location.pathname.split("/").pop() || "index.html";
  $("header nav a").each(function () {
    const href = $(this).attr("href");
    if (href === path) {
      $(this).addClass("active");
    }
  });

  // Initialise sections depending on page
  if ($("#homeBestSellers").length) {
    renderHomeBestSellers();
  }
  if ($("#productGrid").length) {
    renderProductsGrid();
    initProductSearch();
    initProductModal();
  }
  if ($("#galleryGrid").length) {
    renderGallery();
    initGalleryFilter();
    initLightbox();
  }
  if ($("#contactForm").length) {
    initContactFormValidation();
  }
  if ($("#adminTable").length) {
    initAdminPanel();
  }
});

// ====== Home: best sellers ======
function renderHomeBestSellers() {
  const topProducts = products.slice(0, 3);
  const $wrap = $("#homeBestSellers");
  $wrap.empty();
  topProducts.forEach(p => {
    const card = `
      <div class="col-md-4">
        <article class="product-card">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <div class="product-body">
            <p class="product-category">${p.category}</p>
            <h3 class="product-name">${p.name}</h3>
            <p class="product-price">${formatPrice(p.price)}</p>
            <div class="product-actions">
              <button class="btn btn-sm btn-dark js-view-product" data-id="${p.id}">View</button>
              <button class="btn btn-sm btn-outline-dark">Add to Cart</button>
            </div>
          </div>
        </article>
      </div>`;
    $wrap.append(card);
  });
}

// ====== Products page ======
function renderProductsGrid() {
  const $grid = $("#productGrid");
  $grid.empty();
  products.forEach(p => {
    const card = `
      <div class="col-sm-6 col-md-4 product-col" data-name="${p.name.toLowerCase()}">
        <article class="product-card h-100">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <div class="product-body">
            <p class="product-category">${p.category}</p>
            <h3 class="product-name">${p.name}</h3>
            <p class="product-price">${formatPrice(p.price)}</p>
            <div class="product-actions">
              <button class="btn btn-sm btn-dark js-view-product" data-id="${p.id}">View</button>
              <button class="btn btn-sm btn-outline-dark">Add to Cart</button>
            </div>
          </div>
        </article>
      </div>`;
    $grid.append(card);
  });
}

function initProductSearch() {
  $("#productSearch").on("keyup", function () {
    const q = $(this).val().toLowerCase();
    $("#productGrid .product-col").each(function () {
      const name = $(this).data("name");
      if (!q || name.includes(q)) {
        $(this).stop(true, true).fadeIn(150);
      } else {
        $(this).stop(true, true).fadeOut(150);
      }
    });
  });
}

function initProductModal() {
  $(document).on("click", ".js-view-product", function () {
    const id = Number($(this).data("id"));
    const product = products.find(p => p.id === id);
    if (!product) return;

    $("#modalProductImage").attr("src", product.image);
    $("#modalProductName").text(product.name);
    $("#modalProductCategory").text(product.category);
    $("#modalProductDescription").text(product.description);
    $("#modalProductPrice").text(formatPrice(product.price));

    const modal = new bootstrap.Modal(document.getElementById("productModal"));
    modal.show();
  });
}

// ====== Gallery ======
function renderGallery() {
  const $grid = $("#galleryGrid");
  $grid.empty();
  galleryItems.forEach((item, index) => {
    const html = `
      <div class="gallery-item" data-category="${item.category}" data-index="${index}">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
        <div class="gallery-overlay">
          <span>${item.caption}</span>
        </div>
      </div>`;
    $grid.append(html);
  });
}

function initGalleryFilter() {
  $(".gallery-filters .btn").on("click", function () {
    const filter = $(this).data("filter");
    $(".gallery-filters .btn").removeClass("active");
    $(this).addClass("active");

    $("#galleryGrid .gallery-item").each(function () {
      const cat = $(this).data("category");
      if (filter === "all" || filter === cat) {
        $(this).stop(true, true).fadeIn(200);
      } else {
        $(this).stop(true, true).fadeOut(200);
      }
    });
  });
}

function initLightbox() {
  let currentIndex = 0;

  function openLightbox(index) {
    const item = galleryItems[index];
    if (!item) return;
    currentIndex = index;
    $("#lightboxImage").attr("src", item.src);
    $("#lightboxCaption").text(item.caption);
    const modal = new bootstrap.Modal(document.getElementById("lightboxModal"));
    modal.show();
  }

  $("#galleryGrid").on("click", ".gallery-item", function () {
    const index = Number($(this).data("index"));
    openLightbox(index);
  });

  $("#lightboxPrev").on("click", function () {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox(currentIndex);
  });

  $("#lightboxNext").on("click", function () {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    openLightbox(currentIndex);
  });
}

// ====== Contact form validation ======
function initContactFormValidation() {
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const messageInput = document.getElementById("message");
  const strengthEl = document.getElementById("passwordStrength");
  const feedbackEl = document.getElementById("formFeedback");

  function validateEmail(value) {
    const regex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/;
    return regex.test(value);
  }

  function getPasswordLevel(pwd) {
    let level = 0;
    if (pwd.length >= 6) level++;
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) level++;
    if (/[^A-Za-z0-9]/.test(pwd) && pwd.length >= 10) level++;
    return level;
  }

  function updateStrength() {
    const pwd = passwordInput.value;
    const level = getPasswordLevel(pwd);
    strengthEl.dataset.level = String(level);
    const text = strengthEl.querySelector(".strength-text");
    if (!pwd) {
      text.textContent = "Password strength: none";
    } else if (level === 1) {
      text.textContent = "Password strength: weak";
    } else if (level === 2) {
      text.textContent = "Password strength: medium";
    } else if (level >= 3) {
      text.textContent = "Password strength: strong";
    }
  }

  emailInput.addEventListener("input", () => {
    if (!validateEmail(emailInput.value)) {
      emailInput.classList.add("is-invalid");
    } else {
      emailInput.classList.remove("is-invalid");
      emailInput.classList.add("is-valid");
    }
  });

  passwordInput.addEventListener("input", () => {
    updateStrength();
  });

  confirmPasswordInput.addEventListener("input", () => {
    if (confirmPasswordInput.value && confirmPasswordInput.value !== passwordInput.value) {
      confirmPasswordInput.classList.add("is-invalid");
    } else {
      confirmPasswordInput.classList.remove("is-invalid");
      confirmPasswordInput.classList.add("is-valid");
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    event.stopPropagation();

    let valid = true;

    [nameInput, emailInput, passwordInput, confirmPasswordInput, messageInput].forEach(input => {
      if (!input.value.trim()) {
        input.classList.add("is-invalid");
        valid = false;
      }
    });

    if (!validateEmail(emailInput.value)) {
      emailInput.classList.add("is-invalid");
      valid = false;
    }

    if (confirmPasswordInput.value !== passwordInput.value) {
      confirmPasswordInput.classList.add("is-invalid");
      valid = false;
    }

    if (!valid) {
      feedbackEl.textContent = "Please fix the highlighted fields.";
      feedbackEl.className = "form-text text-danger";
      return;
    }

    feedbackEl.textContent = "Message sent successfully! (Front-end validation only)";
    feedbackEl.className = "form-text text-success";

    form.reset();
    strengthEl.dataset.level = "0";
    strengthEl.querySelector(".strength-text").textContent = "Password strength: none";
    form.classList.remove("was-validated");
    form.querySelectorAll(".is-valid, .is-invalid").forEach(el => {
      el.classList.remove("is-valid", "is-invalid");
    });
  }, false);
}

// ====== Admin panel (CRUD table) ======
let adminProducts = [...products];

function initAdminPanel() {
  const $tableBody = $("#adminTable tbody");
  const $form = $("#adminForm");
  const $name = $("#adminName");
  const $category = $("#adminCategory");
  const $price = $("#adminPrice");
  const $editIndex = $("#editIndex");
  const $submitBtn = $("#adminSubmitBtn");
  const $resetBtn = $("#adminResetBtn");
  const $search = $("#adminSearch");

  function renderTable() {
    $tableBody.empty();
    adminProducts.forEach((p, index) => {
      const row = $(`
        <tr data-index="${index}">
          <td>${p.name}</td>
          <td>${p.category}</td>
          <td>${formatPrice(p.price)}</td>
          <td>
            <button class="btn btn-sm btn-outline-dark me-2 js-edit-row">Edit</button>
            <button class="btn btn-sm btn-outline-danger js-delete-row">Delete</button>
          </td>
        </tr>
      `);
      row.hide().appendTo($tableBody).slideDown(150);
    });
  }

  function resetForm() {
    $editIndex.val(-1);
    $name.val("");
    $category.val("Face");
    $price.val("");
    $submitBtn.text("Add Product");
  }

  $form.on("submit", function (e) {
    e.preventDefault();
    const name = $name.val().trim();
    const category = $category.val();
    const price = Number($price.val());

    if (!name || !category || !price) return;

    const index = Number($editIndex.val());
    if (index >= 0) {
      adminProducts[index] = { ...adminProducts[index], name, category, price };
    } else {
      adminProducts.push({ id: Date.now(), name, category, price });
    }

    renderTable();
    resetForm();
  });

  $resetBtn.on("click", function () {
    resetForm();
  });

  $tableBody.on("click", ".js-edit-row", function () {
    const index = Number($(this).closest("tr").data("index"));
    const product = adminProducts[index];
    if (!product) return;
    $editIndex.val(index);
    $name.val(product.name);
    $category.val(product.category);
    $price.val(product.price);
    $submitBtn.text("Save Changes");
    $("html, body").animate({ scrollTop: $("#adminForm").offset().top - 80 }, 400);
  });

  $tableBody.on("click", ".js-delete-row", function () {
    const $row = $(this).closest("tr");
    const index = Number($row.data("index"));
    $row.addClass("removing").fadeOut(300, function () {
      adminProducts.splice(index, 1);
      renderTable();
    });
  });

  // Search filter
  $search.on("keyup", function () {
    const q = $(this).val().toLowerCase();
    $("#adminTable tbody tr").each(function () {
      const text = $(this).text().toLowerCase();
      if (!q || text.includes(q)) {
        $(this).stop(true, true).fadeIn(150);
      } else {
        $(this).stop(true, true).fadeOut(150);
      }
    });
  });

  // Sorting
  $("#adminTable thead th[data-sort]").on("click", function () {
    const key = $(this).data("sort");
    const isPrice = key === "price";
    adminProducts.sort((a, b) => {
      if (isPrice) return a.price - b.price;
      return String(a[key]).localeCompare(String(b[key]));
    });
    renderTable();
  });

  renderTable();
}
document.querySelectorAll('.change-qty').forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    const row = button.closest('tr');
    const input = row.querySelector('.quantity-input');
    let value = parseInt(input.value);

    if (action === 'plus') value++;
    if (action === 'minus' && value > 1) value--;

    input.value = value;

    
    const price = parseInt(row.querySelector('td:nth-child(3)').textContent);
    const subtotalCell = row.querySelector('.subtotal');
    subtotalCell.textContent = price * value;

    
    let total = 0;
    document.querySelectorAll('.subtotal').forEach(cell => {
      total += parseInt(cell.textContent);
    });
    document.getElementById('totalCell').textContent = total + 'т';
  });
});


if (window.jQuery) {
  $('.product-card').hover(
    function () { $(this).fadeTo(200, 0.8); },
    function () { $(this).fadeTo(200, 1); }
  );
}
$(document).ready(function () {
  // Check if dark mode preference is saved in LocalStorage
  if (localStorage.getItem('theme') === 'dark') {
    $('body').addClass('dark-mode');
  }

  // Theme toggle button functionality
  $('#themeToggle').on('click', function () {
    $('body').toggleClass('dark-mode');
    
    // Save the theme preference to LocalStorage
    if ($('body').hasClass('dark-mode')) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  });
});
const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
const apiUrl = 'https://zenquotes.io/api/random';

fetch(proxyUrl + apiUrl)
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => {
    const quote = data[0].q;  // Цитата
    const author = data[0].a; // Автор

    // Отобразим цитату и автора на странице
    $('#quoteText').text(`"${quote}"`);
    $('#quoteAuthor').text(`- ${author}`);
  })
  .catch(error => {
    console.error('Error fetching quote:', error);
    $('#quoteText').text('Sorry, we couldn’t load a quote at this time.');
    $('#quoteAuthor').text('');
  });
