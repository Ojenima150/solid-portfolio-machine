document.addEventListener("DOMContentLoaded", () => {

/**

* attachDashboardEvents()
* Attaches event listeners used on the dashboard.
* Designed to be safe when called multiple times (SPA partial loads).
  */
  function attachDashboardEvents() {


// -------------------------------COPY REFERRAL LINK--------------------------------

const copyBtn = document.getElementById('copyBtn');
if (copyBtn && !copyBtn.dataset.copyAttached) {
  copyBtn.addEventListener('click', () => {
    const link = document.getElementById('refLink')?.textContent;
    if (!link) return;
    navigator.clipboard.writeText(link)
      .then(() => alert('Referral link copied!'))
      .catch(() => alert('Copy not supported'));
  });
  copyBtn.dataset.copyAttached = "true";
}

/* -------------------------------
   THEME TOGGLE
--------------------------------*/
const themeToggle = document.getElementById('themeToggle');
if (themeToggle && !themeToggle.dataset.themeAttached) {
  themeToggle.addEventListener('change', () => document.body.classList.toggle('dark-mode'));
  themeToggle.dataset.themeAttached = "true";
}

/* -------------------------------
   PROFILE DROPDOWN (idempotent)
--------------------------------*/
const profileToggle = document.getElementById("profileToggle");
const dropdownMenu = document.getElementById("dropdownMenu");

if (profileToggle && dropdownMenu) {
  const rightSection = profileToggle.closest('.right-section') || document.querySelector('.right-section');
  if (rightSection && !rightSection.dataset.posSet) {
    rightSection.style.position = rightSection.style.position || 'relative';
    rightSection.dataset.posSet = "true";
  }

  if (!profileToggle.dataset.dropdownToggleAttached) {
    profileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdownMenu.classList.toggle('show');
    });
    profileToggle.dataset.dropdownToggleAttached = "true";
  }

  if (!dropdownMenu.dataset.dropItemsAttached) {
    dropdownMenu.addEventListener('click', (ev) => {
      const target = ev.target;
      if (target.classList && target.classList.contains('drop-item')) {
        dropdownMenu.classList.remove('show');
      }
    });
    dropdownMenu.dataset.dropItemsAttached = "true";
  }

  if (!document.body.dataset.dashboardDocHandlers) {
    document.addEventListener('click', (ev) => {
      if (!dropdownMenu.contains(ev.target) && !profileToggle.contains(ev.target)) {
        dropdownMenu.classList.remove('show');
      }
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') dropdownMenu.classList.remove('show');
    });
    document.body.dataset.dashboardDocHandlers = "true";
  }
}

/* -------------------------------
   MOBILE SIDEBAR (idempotent)
--------------------------------*/
const menuBtn = document.querySelector(".menu-btn");
const sidebar = document.querySelector(".sidebar");
if (menuBtn && sidebar && !menuBtn.dataset.sidebarAttached) {
  menuBtn.addEventListener("click", () => sidebar.classList.toggle("active"));
  menuBtn.dataset.sidebarAttached = "true";
}


} // end attachDashboardEvents

/* -------------------------------
   INVEST SUBMENU (idempotent)
--------------------------------*/
const investToggle = document.querySelector('.invest-toggle');
const investSubmenu = document.querySelector('.invest-submenu');

if (investToggle && investSubmenu && !investToggle.dataset.investAttached) {
  investToggle.addEventListener('click', () => {
    investSubmenu.style.display =
      investSubmenu.style.display === 'block' ? 'none' : 'block';
  });

  investToggle.dataset.investAttached = "true";
}









/* ======================================================
TradingView widgets initialization (home widgets)
====================================================== */
function initHomeWidgets() {
// Your existing TradingView widgets initialization
// ... keep all current code here
}

/* ======================================================
SPA PARTIAL LOADER
====================================================== */
document.querySelectorAll("[data-load]").forEach(item => {
item.addEventListener("click", () => {
const section = item.getAttribute("data-load");
if (!section) return;


  // fetch(`/dashboard/partials/${section}`)
  fetch(`/dashboard/${section}`)
    .then(res => res.text())
    .then(html => {
      const contentArea = document.getElementById("content-area");
      if (!contentArea) return console.warn("#content-area not found");

      contentArea.innerHTML = html;

      // Update active state for nav items
      document.querySelectorAll(".item").forEach(i => i.classList.remove("active"));
      item.classList.add("active");

      // Re-attach dashboard events
      attachDashboardEvents();

      // Initialize home widgets
      if (section === "home") initHomeWidgets();

      // Attach loan form handler if loans partial loaded
      if (section === "loans") attachLoanFormHandler();
    })
    .catch(err => console.error("Partial load error:", err));
});


});

/* ========================LOANS==============================
LOAN FORM HANDLER
Handles dynamic loan form submissions without page reload
====================================================== */
function attachLoanFormHandler() {
const loanForm = document.getElementById("loanForm");
if (!loanForm) return;


// Prevent double attachment
if (loanForm.dataset.attached) return;
loanForm.dataset.attached = "true";

loanForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(loanForm);
  const data = Object.fromEntries(formData.entries());

  try {
    const res = await fetch("/loans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const html = await res.text();
    const contentArea = document.getElementById("content-area");
    if (!contentArea) return;
    contentArea.innerHTML = html;

    // Reattach loan form handler after re-render
    attachLoanFormHandler();
  } catch (err) {
    console.error("Loan submission failed:", err);
    alert("Failed to submit loan. Try again.");
  }
});


}

/* ======================================================
INITIAL BOOT
====================================================== */
attachDashboardEvents();

// If initial content area dataset marks home, init widgets
if (document.getElementById("content-area")?.dataset.section === "home") {
initHomeWidgets();
}

// =1. ========== Attach loan form handler if initial page is loans
if (document.getElementById("loanForm")) attachLoanFormHandler();

// = 2. ========== Attach invest form handler if initial page is invest
// if (section === "investments") attachInvestFormHandler();


}); 
