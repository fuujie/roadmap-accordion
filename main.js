const header = document.querySelectorAll(".accordion-header");
const body = document.querySelectorAll(".accordion-body");
header.forEach((h, index) => {
  h.addEventListener("click", function () {
    const isActive = body[index].classList.contains("active");
    body.forEach((b) => b.classList.remove("active"));
    header.forEach((h) => {
      h.querySelector("i").classList.remove("bi-arrow-right-short");
      h.querySelector("i").classList.add("bi-arrow-down-short");
    });

    if (!isActive) {
      body[index].classList.add("active");
      h.querySelector("i").classList.add("bi-arrow-right-short");
      h.querySelector("i").classList.remove("bi-arrow-down-short");
    }
  });
});
