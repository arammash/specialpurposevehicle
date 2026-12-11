document.querySelectorAll("[data-image-carousel]").forEach((carousel) => {
  const slides = [...carousel.querySelectorAll(".image-carousel__slide")];
  if (slides.length < 2) return;

  let activeIndex = slides.findIndex((slide) => slide.classList.contains("is-active"));
  if (activeIndex < 0) activeIndex = 0;
  const paginationDots = [...carousel.querySelectorAll("[data-carousel-slide]")];

  function showSlide(index) {
    slides[activeIndex].hidden = true;
    slides[activeIndex].classList.remove("is-active");
    activeIndex = (index + slides.length) % slides.length;
    slides[activeIndex].hidden = false;
    slides[activeIndex].classList.add("is-active");
    paginationDots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeIndex;
      dot.classList.toggle("is-active", isActive);
      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }

  carousel.querySelector("[data-carousel-previous]")?.addEventListener("click", () => {
    showSlide(activeIndex - 1);
  });
  carousel.querySelector("[data-carousel-next]")?.addEventListener("click", () => {
    showSlide(activeIndex + 1);
  });
  paginationDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.carouselSlide));
    });
  });
});
