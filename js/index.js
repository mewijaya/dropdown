document.addEventListener("DOMContentLoaded", () => {
  const allCheckboxLabels = document.querySelectorAll(".checkbox");
  allCheckboxLabels.forEach((label) => {
    label.addEventListener("click", () => {
      label.classList.add("pending");
    });

    label.addEventListener("mouseleave", () => {
      label.classList.remove("pending");
    });
  });
});
