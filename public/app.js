const WHATSAPP_NUMBER = "8801799392737";

const categories = [
  { id: "gur", name: "খেজুরের গুড়, রস ও পাটালি", icon: "🍯" },
  { id: "mudi", name: "মুদি বাজার", icon: "🛒" },
  { id: "cosmetic", name: "প্রসাধনী", icon: "🧴" },
  { id: "medicine", name: "ওষুধ", icon: "💊" },
  { id: "electronics", name: "ইলেকট্রনিকস", icon: "🔌" },
  { id: "clothing", name: "পোশাক", icon: "👕" },
  { id: "islamic", name: "ইসলামিক পণ্য", icon: "🕌" },
  { id: "ramadan", name: "রমজান বাজার", icon: "🌙" },
  { id: "fish-meat", name: "মাছ ও মাংস", icon: "🐟" },
];

const products = [
  // খেজুরের গুড়, রস ও পাটালি
  { id: 1, name: "খাঁটি খেজুরের গুড়", category: "gur", price: 800, unit: "কেজি", icon: "🍯", desc: "সরিষা/খেজুর গাছের খাঁটি রসের তৈরি।" },
  { id: 2, name: "খেজুরের পাটালি গুড়", category: "gur", price: 850, unit: "কেজি", icon: "🟤", desc: "ঘন ও সুস্বাদু ঐতিহ্যবাহী পাটালি।" },
  { id: 3, name: "তাজা খেজুর রস", category: "gur", price: 200, unit: "লিটার", icon: "🥤", desc: "সকালে সংগ্রহের টাটকা রস।" },

  // মুদি বাজার
  { id: 4, name: "সরিষার তেল (ঘানি ভাঙা)", category: "mudi", price: 320, unit: "লিটার", icon: "🛢️", desc: "১০০% খাঁটি ঘানিভাঙা সরিষার তেল।" },
  { id: 5, name: "মিনিকেট চাল", category: "mudi", price: 68, unit: "কেজি", icon: "🍚", desc: "পরিষ্কার ও সুগন্ধি মিনিকেট চাল।" },
  { id: 6, name: "সয়াবিন তেল", category: "mudi", price: 165, unit: "লিটার", icon: "🧴", desc: "ব্র্যান্ডেড ফর্টিফাইড সয়াবিন তেল।" },
  { id: 7, name: "চিনি", category: "mudi", price: 135, unit: "কেজি", icon: "🍬", desc: "পরিষ্কার সাদা চিনি।" },

  // প্রসাধনী
  { id: 8, name: "আয়urvedic সাবান", category: "cosmetic", price: 90, unit: "পিস", icon: "🧼", desc: "ত্বকের জন্য উপকারী আয়ুর্বেদিক সাবান।" },
  { id: 9, name: "নারিকেল তেল", category: "cosmetic", price: 180, unit: "বোতল", icon: "🥥", desc: "খাঁটি নারিকেল তেল।" },

  // ওষুধ
  { id: 10, name: "প্রাথমিক চিকিৎসা বক্স", category: "medicine", price: 450, unit: "সেট", icon: "🩹", desc: "ব্যান্ডেজ, স্যাভলন, তুলা ও প্রাথমিক ওষুধ।" },
  { id: 11, name: "হ্যান্ড স্যানিটাইজার", category: "medicine", price: 85, unit: "বোতল", icon: "🧪", desc: "৭০% অ্যালকোহল যুক্ত স্যানিটাইজার।" },

  // ইলেকট্রনিকস
  { id: 12, name: "LED বাল্ব", category: "electronics", price: 180, unit: "পিস", icon: "💡", desc: "উজ্জ্বল ও বিদ্যুৎ সাশ্রয়ী LED বাল্ব।" },
  { id: 13, name: "রিচার্জেবল টর্চ লাইট", category: "electronics", price: 550, unit: "পিস", icon: "🔦", desc: "দীর্ঘ ব্যাকআপের রিচার্জেবল টর্চ।" },

  // পোশাক
  { id: 14, name: "পুরুষদের পাঞ্জাবি", category: "clothing", price: 750, unit: "পিস", icon: "👘", desc: "আরামদায়ক সুতি কাপড়ের পাঞ্জাবি।" },
  { id: 15, name: "থ্রি-পিস", category: "clothing", price: 1250, unit: "সেট", icon: "👗", desc: "নজরকাড়া ডিজাইনের থ্রি-পিস।" },

  // ইসলামিক পণ্য
  { id: 16, name: "সুন্দর আতর", category: "islamic", price: 250, unit: "বোতল", icon: "🌸", desc: "অ্যালকোহলমুক্ত দীর্ঘস্থায়ী আতর।" },
  { id: 17, name: "জায়নামাজ", category: "islamic", price: 220, unit: "পিস", icon: "🕌", desc: "নরম ও মোটা কাপড়ের জায়নামাজ।" },

  // রমজান বাজার
  { id: 18, name: "রমজান খেজুর প্যাক", category: "ramadan", price: 320, unit: "প্যাক", icon: "🌴", desc: "ইফতারের জন্য উন্নত মানের খেজুর।" },
  { id: 19, name: "ছোলা ও মুড়ি কম্বো", category: "ramadan", price: 190, unit: "কেজি", icon: "🥣", desc: "ইফতারের প্রয়োজনীয় ছোলা ও মুড়ি।" },

  // মাছ ও মাংস
  { id: 20, name: "দেশি মুরগি", category: "fish-meat", price: 550, unit: "পিস", icon: "🐔", desc: "প্রাকৃতিকভাবে বড়ানো দেশি মুরগি।" },
  { id: 21, name: "রুই মাছ", category: "fish-meat", price: 380, unit: "কেজি", icon: "🐟", desc: "টাটকা নদীর রুই মাছ।" },
];

let activeCategory = "all";
let searchQuery = "";

const categoryList = document.getElementById("categoryList");
const productGrid = document.getElementById("productGrid");
const filterChips = document.getElementById("filterChips");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const showAllBtn = document.getElementById("showAllBtn");
const emptyState = document.getElementById("emptyState");
const toast = document.getElementById("toast");
const yearEl = document.getElementById("year");

if (yearEl) yearEl.textContent = new Date().getFullYear();

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2200);
}

function renderCategories() {
  if (!categoryList) return;
  categoryList.innerHTML = categories
    .map(
      (c) => `
      <div class="category-card ${activeCategory === c.id ? "active" : ""}" data-cat="${c.id}">
        <div class="category-icon">${c.icon}</div>
        <div class="category-name">${c.name}</div>
      </div>`
    )
    .join("");

  categoryList.querySelectorAll(".category-card").forEach((el) => {
    el.addEventListener("click", () => {
      activeCategory = el.dataset.cat;
      renderCategories();
      renderChips();
      renderProducts();
    });
  });
}

function renderChips() {
  if (!filterChips) return;
  const allChip = `<button class="chip ${activeCategory === "all" ? "active" : ""}" data-cat="all">সব পণ্য</button>`;
  const catChips = categories
    .map(
      (c) =>
        `<button class="chip ${activeCategory === c.id ? "active" : ""}" data-cat="${c.id}">${c.name}</button>`
    )
    .join("");
  filterChips.innerHTML = allChip + catChips;

  filterChips.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeCategory = chip.dataset.cat;
      renderCategories();
      renderChips();
      renderProducts();
    });
  });
}

const categoryImages = {
  gur: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=640&q=80",
  mudi: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=640&q=80",
  cosmetic: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=640&q=80",
  electronics: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=640&q=80",
  clothing: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=640&q=80",
  islamic: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=640&q=80",
  ramadan: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=640&q=80",
  "fish-meat": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=640&q=80"
};

function renderProducts() {
  if (!productGrid) return;
  const q = searchQuery.trim().toLowerCase();

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = "";
    if (emptyState) emptyState.classList.remove("hidden");
    return;
  }

  if (emptyState) emptyState.classList.add("hidden");

  productGrid.innerHTML = filtered
    .map((p) => {
      const waText = encodeURIComponent(
        `আসসালামু আলাইকুম, আমি "${p.name}" (${p.unit}) অর্ডার করতে চাই। দাম: ৳${p.price}`
      );
      return `
      <div class="product-card">
        <div class="product-img"><span>${p.icon}</span>${categoryImages[p.category] ? `<img src="${categoryImages[p.category]}" alt="${p.name}" loading="lazy" onerror="this.remove()">` : ""}</div>
        <div class="product-info">
          <div class="product-title">${p.name}</div>
          <div class="product-desc">${p.desc}</div>
          <div class="product-bottom">
            <div class="product-price">৳${p.price}/${p.unit}</div>
            <a class="btn-order" href="https://wa.me/${WHATSAPP_NUMBER}?text=${waText}" target="_blank" rel="noopener">অর্ডার</a>
          </div>
        </div>
      </div>`;
    })
    .join("");
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });
}

if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    searchQuery = searchInput ? searchInput.value : "";
    renderProducts();
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  });
}

if (showAllBtn) {
  showAllBtn.addEventListener("click", () => {
    activeCategory = "all";
    renderCategories();
    renderChips();
    renderProducts();
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  });
}

// Init
renderCategories();
renderChips();
renderProducts();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}
