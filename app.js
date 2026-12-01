"use strict";

const filterButtons = Array.from(document.querySelectorAll(".filter-chip"));
const courseCards = Array.from(document.querySelectorAll(".course-card"));
const searchInput = document.getElementById("course-search");
const emptyState = document.getElementById("empty-state");
const courseStatus = document.getElementById("course-status");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("primary-nav");
let selectedCategory = "all";

function updateCourses() {
  const query = (searchInput.value || "").trim().toLocaleLowerCase();
  let visible = 0;

  courseCards.forEach((card) => {
    const categoryMatches = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const titleMatches = (card.dataset.title || "").toLocaleLowerCase().includes(query);
    const shouldShow = categoryMatches && titleMatches;
    card.hidden = !shouldShow;
    if (shouldShow) visible += 1;
  });

  emptyState.hidden = visible !== 0;
  courseStatus.textContent = `${visible} ${visible === 1 ? "course" : "courses"} found`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.filter || "all";
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    updateCourses();
  });
});

searchInput.addEventListener("input", updateCourses);

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

document.getElementById("year").textContent = String(new Date().getFullYear());
