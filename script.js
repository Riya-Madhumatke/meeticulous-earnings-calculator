/* ==========================================================
   MEETICULOUS UPI GLOSSARY
   Scroll Reveal Animation
   ========================================================== */

// Enable JavaScript-specific CSS animations
document.documentElement.classList.add("js");

function initReveal() {

  const items = document.querySelectorAll(".reveal");

  // Show all sections if IntersectionObserver is unavailable
  if (!("IntersectionObserver" in window)) {
    items.forEach((element) => {
      element.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver(

    (entries, observerInstance) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          // Stop observing after the element becomes visible
          observerInstance.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }

  );

  items.forEach((element) => {
    observer.observe(element);
  });

}

// Initialize after the page loads
if (document.readyState === "loading") {

  document.addEventListener("DOMContentLoaded", initReveal);

} else {

  initReveal();

}