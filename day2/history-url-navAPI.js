const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");
const categoryFilter = document.getElementById("categoryFilter");
const breadcrumb = document.getElementById("breadcrumb");

function showSection(path) {
  sections.forEach((section) => {
    section.classList.remove("active-page");
  });
  if (path === "/") {
    document.getElementById("home").classList.add("active-page");
  } else if (path === "/products") {
    document.getElementById("products").classList.add("active-page");
  } else if (path === "/about") {
    document.getElementById("about").classList.add("active-page");
  } else {
    document.getElementById("home").classList.add("active-page");
  }
}

function updateNav(path) {
  navLinks.forEach((link) => {
    link.classList.remove("active-link");
    if (link.dataset.route === path) {
      link.classList.add("active-link");
    }
  });
}

function applyFilters(path) {
  if (path !== "/products") return;

  const params = new URLSearchParams(location.search);
  const category = params.get("category");

  if (category) {
    categoryFilter.value = category;
  } else {
    categoryFilter.value = "";
  }
}

function updateBreadcrumb() {
  const paths = location.pathname.split("/").filter(Boolean);
  let text = "Home";
  paths.forEach((path) => {
    text += " > " + path.charAt(0).toUpperCase() + path.slice(1);
  });

  breadcrumb.textContent = text;
}

function render(path) {
  showSection(path);
  updateNav(path);
  applyFilters(path);
  updateBreadcrumb();
}

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const path = link.dataset.route;
    history.pushState({}, "", path);
    render(path);
  });
});

categoryFilter.addEventListener("change", () => {
  const params = new URLSearchParams(location.search);

  if (categoryFilter.value) {
    params.set("category", categoryFilter.value);
  } else {
    params.delete("category");
  }

  const newUrl = `${location.pathname}?${params.toString()}`;
  history.replaceState({}, "", newUrl);

  render(location.pathname);
});

window.addEventListener("popstate", () => {
  render(location.pathname);
});

render(location.pathname);
