const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
  });
});

function updateStoreStatus() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utc + 5.5 * 3600000);
  const hour = ist.getHours();
  const isOpen = hour >= 10 && hour < 20;

  const dot = document.getElementById("statusDot");
  const text = document.getElementById("statusText");

  if (isOpen) {
    dot.classList.remove("closed");
    text.textContent = "Open now · Closes at 8:00 PM";
  } else {
    dot.classList.add("closed");
    text.textContent = "Currently closed · Opens at 10:00 AM";
  }
}

updateStoreStatus();

function setupFilter(barId, gridId) {
  const bar = document.getElementById(barId);
  const grid = document.getElementById(gridId);

  bar.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      bar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      grid.querySelectorAll(".product-card").forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.style.display = match ? "flex" : "none";
      });
    });
  });
}

setupFilter("makeupFilters", "makeupGrid");
setupFilter("skincareFilters", "skincareGrid");

const visitList = [];
const listCount = document.getElementById("listCount");
const drawerItems = document.getElementById("drawerItems");
const whatsappListBtn = document.getElementById("whatsappListBtn");
const visitDrawer = document.getElementById("visitDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");

function renderList() {
  listCount.textContent = visitList.length;

  if (visitList.length === 0) {
    drawerItems.innerHTML =
      '<p class="drawer-empty">No items saved yet. Tap "+ Visit List" on any product to remember what you want to check in the shop.</p>';
    whatsappListBtn.href =
      "https://wa.me/916268647094?text=" +
      encodeURIComponent("Hello, I want to check product availability at Shri Kishori Cosmetic Store.");
  } else {
    drawerItems.innerHTML = visitList
      .map(
        (item, idx) => `
        <div class="drawer-item">
          <span>${item}</span>
          <button class="remove-btn" data-index="${idx}" type="button">Remove</button>
        </div>`
      )
      .join("");

    const msg =
      "Hello, I am planning to visit Shri Kishori Cosmetic Store. Are these available: " +
      visitList.join(", ") +
      "?";
    whatsappListBtn.href = "https://wa.me/916268647094?text=" + encodeURIComponent(msg);
  }

  document.querySelectorAll(".add-btn").forEach((btn) => {
    const inList = visitList.includes(btn.dataset.item);
    btn.classList.toggle("added", inList);
    btn.textContent = inList ? "Added" : "+ Visit List";
  });
}

document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.item;
    const idx = visitList.indexOf(name);
    if (idx === -1) {
      visitList.push(name);
    } else {
      visitList.splice(idx, 1);
    }
    renderList();
  });
});

drawerItems.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-btn")) {
    visitList.splice(Number(e.target.dataset.index), 1);
    renderList();
  }
});

function toggleDrawer(open) {
  visitDrawer.classList.toggle("open", open);
  drawerBackdrop.classList.toggle("open", open);
}

document.getElementById("openDrawerBtn").addEventListener("click", () => toggleDrawer(true));
document.getElementById("closeDrawerBtn").addEventListener("click", () => toggleDrawer(false));
drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

renderList();
