const topicButtons = [...document.querySelectorAll("[data-topic-filter]")];
const topicItems = [...document.querySelectorAll("[data-topic-item]")];
const blogSearch = document.getElementById("blogSearch");
const blogResultCount = document.getElementById("blogResultCount");
const guideEmpty = document.getElementById("guideEmpty");
const faqEmpty = document.getElementById("faqEmpty");

let selectedTopic = "all";

function updateBlogContent() {
  const searchTerm = blogSearch.value.trim().toLowerCase();
  let visibleGuides = 0;
  let visibleFaqs = 0;

  topicItems.forEach(item => {
    const matchesTopic = selectedTopic === "all" || item.dataset.topicItem === selectedTopic;
    const matchesSearch = item.textContent.toLowerCase().includes(searchTerm);
    item.hidden = !matchesTopic || !matchesSearch;

    if (item.hidden) return;
    if (item.dataset.contentType === "guide") visibleGuides += 1;
    if (item.dataset.contentType === "faq") visibleFaqs += 1;
  });

  guideEmpty.hidden = visibleGuides > 0;
  faqEmpty.hidden = visibleFaqs > 0;
  blogResultCount.textContent = `Showing ${visibleGuides} ${visibleGuides === 1 ? "guide" : "guides"} and ${visibleFaqs} ${visibleFaqs === 1 ? "FAQ" : "FAQs"}.`;
}

topicButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedTopic = button.dataset.topicFilter;
    topicButtons.forEach(topicButton => {
      topicButton.setAttribute("aria-pressed", String(topicButton === button));
    });
    updateBlogContent();
  });
});

blogSearch.addEventListener("input", updateBlogContent);
updateBlogContent();
