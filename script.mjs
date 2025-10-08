const accordionButtons = document.querySelectorAll(".accordion-button");

// accordionHeaders.forEach((x, index) => {
//   x.addEventListener("click", () => {
//     const hasCollapse = x.nextElementSibling.classList.contains("collapse");
//     if (hasCollapse) {
//       x.nextElementSibling.classList.remove("collapse");
//     } else {
//       x.nextElementSibling.classList.add("collapse");
//     }
//   });
// });
accordionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    accordionButtons.forEach((other) => {
      const collapseDiv = other.parentElement.nextElementSibling;
      collapseDiv.classList.add("collapse");
      other.classList.remove("active-header");
    });

    const thisCollapse = btn.parentElement.nextElementSibling;
    thisCollapse.classList.remove("collapse");
    btn.classList.add("active-header");
  });
});
