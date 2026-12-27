document.querySelectorAll(".scissors").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".project-card").classList.toggle("is-cut");
  });
});
