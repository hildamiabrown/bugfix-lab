const filterButtons = document.querySelectorAll(".filter-button");
const caseCards = document.querySelectorAll(".case-card");
const auditLog = document.querySelector("#audit-log");

const checkpoints = [
  "Reproduced reported front-end behavior across expected user paths.",
  "Isolated JavaScript branch, selector, and render timing issues.",
  "Refactored inefficient logic into smaller maintainable steps.",
  "Validated fixes with repeated checks and documented final outcomes."
];

function updateCaseFilter(selectedCategory) {
  caseCards.forEach((card) => {
    const shouldShow = selectedCategory === "all" || card.dataset.category === selectedCategory;
    card.classList.toggle("hidden", !shouldShow);
  });
}

function setActiveFilter(activeButton) {
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button === activeButton);
  });
}

function renderAuditLog() {
  auditLog.innerHTML = checkpoints
    .map((item, index) => {
      const stepNumber = String(index + 1).padStart(2, "0");
      return `
        <div class="audit-line">
          <span class="audit-status">pass ${stepNumber}</span>
          <span>${item}</span>
        </div>
      `;
    })
    .join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveFilter(button);
    updateCaseFilter(button.dataset.filter);
  });
});

renderAuditLog();
