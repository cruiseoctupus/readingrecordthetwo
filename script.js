const books = window.BOOKS || [];
const awards = window.AWARDS || [];
const monthNames = ["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"];

const byMonth = month => books.filter(book => book.month === month);
const peakMonth = monthNames.reduce((best, _, i) =>
  byMonth(i + 1).length > byMonth(best + 1).length ? i : best, 0);

function renderStats() {
  const activeMonths = monthNames.filter((_, i) => byMonth(i + 1).length > 0).length;
  const nobelCount = books.filter(book => book.nobel).length;
  const stats = [
    [books.length, "本書（截至目前）"],
    [activeMonths, "個月都有閱讀"],
    [`${byMonth(peakMonth + 1).length} 本`, `${monthNames[peakMonth]}高峰`],
    [nobelCount, "本諾貝爾文學獎得主作品"],
  ];
  document.querySelector("#stats").innerHTML = stats.map(([value, label]) =>
    `<div class="stat"><strong>${value}</strong><span>${label}</span></div>`).join("");
}

function renderChart() {
  const max = Math.max(...monthNames.map((_, i) => byMonth(i + 1).length), 1);
  document.querySelector("#month-chart").innerHTML = monthNames.map((name, i) => {
    const count = byMonth(i + 1).length;
    const height = Math.max(8, Math.round(count / max * 120));
    return `<div class="month-bar${i === peakMonth ? " peak" : ""}">
      <div class="count">${count || ""}</div>
      <div class="bar" style="height:${height}px"></div>
      <div>${name.replace("月", "")}月</div>
    </div>`;
  }).join("");
}

function fillFilters() {
  const monthFilter = document.querySelector("#month-filter");
  monthNames.forEach((name, i) => {
    monthFilter.insertAdjacentHTML("beforeend", `<option value="${i + 1}">${name}</option>`);
  });
  const genreFilter = document.querySelector("#genre-filter");
  [...new Set(books.map(book => book.genre))].forEach(genre => {
    genreFilter.insertAdjacentHTML("beforeend", `<option value="${genre}">${genre}</option>`);
  });
}

function bookCard(book) {
  const button = document.createElement("button");
  button.className = "book-card";
  button.type = "button";
  button.innerHTML = `
    <span class="genre">${book.genre}</span>
    <h4>《${book.title}》</h4>
    <p>${book.author}</p>
    ${book.rating ? `<p>${"★".repeat(book.rating)}${"☆".repeat(5 - book.rating)}</p>` : ""}
    ${book.nobel ? `<span class="nobel">諾貝爾文學獎得主</span>` : ""}`;
  button.addEventListener("click", () => openBook(book));
  return button;
}

function renderTimeline() {
  const query = document.querySelector("#search").value.trim().toLowerCase();
  const month = document.querySelector("#month-filter").value;
  const genre = document.querySelector("#genre-filter").value;
  const filtered = books.filter(book =>
    (!query || `${book.title} ${book.author}`.toLowerCase().includes(query)) &&
    (!month || book.month === Number(month)) &&
    (!genre || book.genre === genre));

  document.querySelector("#result-count").textContent = `共 ${filtered.length} 本`;
  document.querySelector("#empty-state").hidden = filtered.length > 0;

  const list = document.querySelector("#timeline-list");
  list.innerHTML = "";
  monthNames.forEach((name, i) => {
    const monthBooks = filtered.filter(book => book.month === i + 1);
    if (!monthBooks.length && (query || month || genre)) return;
    const block = document.createElement("section");
    block.className = "month-block";
    const note = monthBooks.length ? `${monthBooks.length} 本` :
      (i < 2 ? "沒有讀書" : "尚未記錄");
    block.innerHTML = `<h3>${name}<span>${note}</span></h3>`;
    const grid = document.createElement("div");
    grid.className = "book-grid";
    monthBooks.forEach(book => grid.appendChild(bookCard(book)));
    block.appendChild(grid);
    list.appendChild(block);
  });
}

function renderAwards() {
  document.querySelector("#award-grid").innerHTML = awards.map(award => `
    <article class="award-card">
      <h3>${award.category}</h3>
      ${award.winner
        ? `<div class="winner">《${award.winner}》</div><p>${award.reason || ""}</p>`
        : `<div class="pending">待頒獎</div>`}
    </article>`).join("");
}

function renderAuthors() {
  const counts = new Map();
  books.forEach(book => counts.set(book.author, (counts.get(book.author) || 0) + 1));
  const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  document.querySelector("#author-list").innerHTML = ranked.map(([author, count]) =>
    `<div class="author-row"><strong>${author}</strong><span>${count} 本</span></div>`).join("");
}

function openBook(book) {
  document.querySelector("#dialog-meta").textContent =
    `${book.year} 年${monthNames[book.month - 1]} · ${book.genre}`;
  document.querySelector("#dialog-title").textContent = `《${book.title}》`;
  document.querySelector("#dialog-author").textContent = book.author +
    (book.rating ? ` · ${"★".repeat(book.rating)}${"☆".repeat(5 - book.rating)}` : "");
  document.querySelector("#dialog-tags").innerHTML =
    (book.tags || []).map(tag => `<span>${tag}</span>`).join("");
  document.querySelector("#dialog-note").textContent =
    book.note || "讀後感還沒有放進來，等姐姐發給 Rain 再補上。";
  document.querySelector("#book-dialog").showModal();
}

document.querySelector("#dialog-close").addEventListener("click", () =>
  document.querySelector("#book-dialog").close());
["#search", "#month-filter", "#genre-filter"].forEach(selector =>
  document.querySelector(selector).addEventListener("input", renderTimeline));

renderStats();
renderChart();
fillFilters();
renderTimeline();
renderAwards();
renderAuthors();
