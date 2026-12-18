// StudentConnect: small interactive features for the Bootstrap 5 website.
document.addEventListener("DOMContentLoaded", () => {
  // Keep the footer year current.
  document.querySelectorAll(".current-year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // Scholarship modal: display the selected category.
  const scholarshipModal = document.getElementById("scholarshipModal");
  if (scholarshipModal) {
    scholarshipModal.addEventListener("show.bs.modal", (event) => {
      const button = event.relatedTarget;
      const topic = button?.getAttribute("data-topic") || "Scholarship information";
      const topicElement = document.getElementById("modalTopic");
      if (topicElement) topicElement.textContent = topic;
    });
  }

  // Scholarship document checklist progress.
  const prepChecks = [...document.querySelectorAll(".prep-check")];
  if (prepChecks.length) {
    const progress = document.getElementById("prepProgress");
    const count = document.getElementById("prepCount");
    const updateProgress = () => {
      const checked = prepChecks.filter((item) => item.checked).length;
      const percent = Math.round((checked / prepChecks.length) * 100);
      progress.style.width = `${percent}%`;
      progress.textContent = `${percent}%`;
      progress.setAttribute("aria-valuenow", String(percent));
      count.textContent = `${checked} of ${prepChecks.length} items checked`;
    };
    prepChecks.forEach((item) => item.addEventListener("change", updateProgress));
    updateProgress();
  }

  // Simple client-side university card search.
  const search = document.getElementById("universitySearch");
  if (search) {
    const cards = [...document.querySelectorAll(".university-item")];
    const noResults = document.getElementById("noUniversities");
    search.addEventListener("input", () => {
      const query = search.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const match = card.textContent.toLowerCase().includes(query);
        card.classList.toggle("d-none", !match);
        if (match) visible += 1;
      });
      noResults.classList.toggle("d-none", visible > 0);
    });
  }

  // Demonstration contact form: validates fields and shows a local success alert.
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }
      const success = document.getElementById("formSuccess");
      success.classList.remove("d-none");
      form.reset();
      form.classList.remove("was-validated");
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
});
