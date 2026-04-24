const searchInput = document.getElementById("searchInput");
const articles = document.querySelectorAll(".article-list article");

searchInput.addEventListener("input", function () {
  const query = this.value.toLowerCase().trim();

  articles.forEach((article) => {
    const text = article.innerText.toLowerCase() + " " + article.dataset.title;
    article.classList.toggle("hidden", query && !text.includes(query));
  });
});