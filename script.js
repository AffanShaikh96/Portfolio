const nav = document.querySelector(".portfolio-nav");
const reviewsGrid = document.querySelector("#reviewsGrid");
const loadMoreButton = document.querySelector("#loadMoreReviews");
const countryBars = document.querySelector("#countryBars");
const fiverrProfileUrl = "https://www.fiverr.com/affansheikh96?public_mode=true#:~:text=Reviews";

const updateNav = () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 12);
};

const countries = [
  // Add verified Fiverr country sales here as they become available.
  { name: "United States", sales: 90, note: "Verified from Fiverr analytics" },
  { name: "United Kingdom", sales: 32, note: "Verified from Fiverr analytics" },
  { name: "Canada", sales: 7, note: "Verified from Fiverr analytics" },
  { name: "Germany", sales: 5, note: "Verified from Fiverr analytics" },
  { name: "Australia", sales: 4, note: "Verified from Fiverr analytics" },
  { name: "Sweden", sales: 4, note: "Verified from Fiverr analytics" },
  { name: "Saudia Arabia", sales: 3, note: "Verified from Fiverr analytics" },
  { name: "India", sales: 3, note: "Verified from Fiverr analytics" },
  { name: "Other countries Combined", sales: 44, note: "Verified from Fiverr analytics" }
];

const reviews = [
  {
    name: "kb_alan",
    country: "Canada",
    service: "Full Stack Web Applications",
    rating: 5,
    text: "Great experience working with this seller. Communication was excellent, the work was delivered on time, and the quality exceeded my expectations. Very professional, responsive, and easy to work with. Even when small issues came up, we always found common ground and solutions quickly. Highly recommended, and I would definitely work with them again!"
  },
  {
    name: "thranduil92",
    country: "United States",
    service: "Full Stack Web Applications",
    rating: 5,
    text: "Always the best person for C# Coding!"
  },
  {
    name: "kfresh22",
    country: "United States",
    service: "Design & Optimization",
    rating: 5,
    text: "Looks great!!"
  },
  {
    name: "thranduil92",
    country: "United States",
    service: "Full Stack Web Applications",
    rating: 5,
    text: "Very thankful! A credit to his profession!"
  },
  {
    name: "sambaxter4",
    country: "United Kingdom",
    service: "Full Stack Web Applications",
    rating: 5,
    text: "Second time working with Affan and he fixed another bug with my website. Very reasonably priced and great service."
  },
  {
    name: "sambaxter4",
    country: "United Kingdom",
    service: "ASP.NET Bug Fix",
    rating: 5,
    text: "Great understanding of the code, found a solution, went above and beyond, and delivered a highly recommended service."
  },
  {
    name: "tolokerk",
    country: "United States",
    service: "Design & Optimization",
    rating: 5,
    text: "He's very helpful and gave me some pointers on the system. Also, communicates very well."
  },
  {
    name: "brane17",
    country: "Croatia",
    service: "ASP.NET Bug Fix",
    rating: 5,
    text: "Nice bug fixing. Will work again."
  },
  {
    name: "brane17",
    country: "Croatia",
    service: "C# / ASP.NET Task",
    rating: 5,
    text: "Great job. All in time and as I needed."
  },
  {
    name: "terrill1",
    country: "South Africa",
    service: "SQL Query",
    rating: 5,
    text: "Thank you, the query you wrote works 100%."
  },
  {
    name: "krugbier",
    country: "Australia",
    service: "Database Task",
    rating: 4,
    text: "Very good time delivery."
  },
  {
    name: "furas1070",
    country: "Turkey",
    service: "PHP CodeIgniter",
    rating: 5,
    text: "Great job."
  },
  {
    name: "budbud141",
    country: "United States",
    service: "PHP Web Application",
    rating: 5,
    text: "Great person."
  },
  {
    name: "ieltd0508",
    country: "United States",
    service: "Web Application",
    rating: 5,
    text: "On time, on target, within budget."
  },
  {
    name: "net66ten",
    country: "Canada",
    service: "Website Database Fix",
    rating: 5,
    text: "Modified website database structure and resolved duplicate file issues on time."
  },
  {
    name: "net66ten",
    country: "Canada",
    service: "Website Issue",
    rating: 5,
    text: "Website issues were resolved in a timely manner, with helpful support and excellent work."
  },
];

let visibleReviews = 8;
const reviewPreviewLength = 145;
const reviewModalElement = document.querySelector("#reviewModal");
const reviewModal = reviewModalElement ? new bootstrap.Modal(reviewModalElement) : null;

const stars = (rating) => {
  const full = "★".repeat(rating);
  const empty = "☆".repeat(5 - rating);
  return `${full}${empty}`;
};

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

const getReviewPreview = (text) => {
  if (text.length <= reviewPreviewLength) {
    return text;
  }

  const trimmedText = text.slice(0, reviewPreviewLength).trim();
  const lastSpaceIndex = trimmedText.lastIndexOf(" ");
  const preview = lastSpaceIndex > 80 ? trimmedText.slice(0, lastSpaceIndex) : trimmedText;
  return `${preview}...`;
};

const reviewCard = (review, index) => {
  const isLongReview = review.text.length > reviewPreviewLength;
  const reviewText = getReviewPreview(review.text);

  return `
    <div class="col-md-6 col-xl-3">
      <article class="review-card h-100">
        <div class="review-copy">
          <div class="review-stars" aria-label="${review.rating} out of 5 stars">${stars(review.rating)}</div>
          <blockquote class="${isLongReview ? "is-preview" : ""}">${escapeHtml(reviewText)}</blockquote>
          ${isLongReview ? `
            <button class="btn btn-link review-read-more" type="button" data-review-index="${index}">
              Read full review
            </button>
          ` : ""}
        </div>
        <div class="review-meta">
          <div class="d-flex align-items-center gap-2">
            <span class="avatar">${escapeHtml(review.name.charAt(0).toUpperCase())}</span>
            <div>
              <strong class="d-block text-dark">${escapeHtml(review.name)}</strong>
              <span>${escapeHtml(review.country)}</span>
            </div>
          </div>
          <span class="badge rounded-pill text-bg-light review-service-badge">${escapeHtml(review.service)}</span>
        </div>
      </article>
    </div>
  `;
};

const renderReviews = () => {
  reviewsGrid.innerHTML = reviews.slice(0, visibleReviews).map(reviewCard).join("");
  const allReviewsVisible = visibleReviews >= reviews.length;
  loadMoreButton.disabled = false;
  loadMoreButton.innerHTML = allReviewsVisible
    ? `<i class="bi bi-box-arrow-up-right me-2"></i>See all reviews`
    : `<i class="bi bi-plus-circle me-2"></i>Show more reviews (${reviews.length - visibleReviews} left)`;
};

const showReviewModal = (review) => {
  if (!reviewModal) {
    return;
  }

  document.querySelector("#reviewModalLabel").textContent = review.name;
  document.querySelector("#reviewModalMeta").textContent = `${review.country} - ${review.service}`;
  document.querySelector("#reviewModalStars").textContent = stars(review.rating);
  document.querySelector("#reviewModalStars").setAttribute("aria-label", `${review.rating} out of 5 stars`);
  document.querySelector("#reviewModalText").textContent = review.text;
  reviewModal.show();
};

const renderCountries = () => {
  const topSales = Math.max(...countries.map((country) => country.sales));
  countryBars.innerHTML = countries.map((country) => {
    const percent = Math.round((country.sales / topSales) * 100);
    return `
      <div class="country-row">
        <div class="country-row-top">
          <span>${country.name}</span>
          <span>${country.sales} sales</span>
        </div>
        <div class="country-track" title="${country.note}">
          <div class="country-fill" style="--value: ${percent}%"></div>
        </div>
      </div>
    `;
  }).join("");
};

updateNav();
renderReviews();
renderCountries();

window.addEventListener("scroll", updateNav, { passive: true });
loadMoreButton.addEventListener("click", () => {
  if (visibleReviews >= reviews.length) {
    window.open(fiverrProfileUrl, "_blank", "noopener,noreferrer");
    return;
  }

  visibleReviews = Math.min(visibleReviews + 8, reviews.length);
  renderReviews();
});

reviewsGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-review-index]");
  if (!button) {
    return;
  }

  const review = reviews[Number(button.dataset.reviewIndex)];
  if (review) {
    showReviewModal(review);
  }
});
