const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const quoteForm = document.querySelector("#quote-form");
const quoteSuccess = document.querySelector("#quote-success");

document.querySelector('[data-cy="current-year"]').textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

document.querySelectorAll("[data-select-service]").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#servico").value = link.dataset.selectService;
  });
});

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(quoteForm);
  const selectedText = (name) =>
    quoteForm.elements[name].selectedOptions[0].textContent;

  document.querySelector('[data-cy="summary-name"]').textContent = formData.get("nome");
  document.querySelector('[data-cy="summary-service"]').textContent = selectedText("servico");
  document.querySelector('[data-cy="summary-use"]').textContent = selectedText("uso");
  document.querySelector('[data-cy="summary-budget"]').textContent = selectedText("orcamento");

  quoteForm.hidden = true;
  quoteSuccess.hidden = false;
  quoteSuccess.focus();
});

document.querySelector('[data-cy="edit-request"]').addEventListener("click", () => {
  quoteSuccess.hidden = true;
  quoteForm.hidden = false;
  document.querySelector("#nome").focus();
});
