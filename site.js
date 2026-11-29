document.addEventListener("DOMContentLoaded", () => {
  // 1. Inject shared navbar into every page
  const navContainer = document.getElementById("navbar");
  if (navContainer) {
    const path = window.location.pathname;
    navContainer.innerHTML = `
      <header class="navbar">
        <a href="index.html" class="brand">CYBERPOLYMATH</a>
        <nav class="nav-links">
          <a href="index.html" class="${path.endsWith("index.html") || path === "/" ? "active" : ""}">PROJECTS</a>
          <a href="about.html" class="${path.endsWith("about.html") ? "active" : ""}">ABOUT</a>
          <a href="https://github.com" target="_blank">GITHUB</a>
          <a href="contact.html" class="${path.endsWith("contact.html") ? "active" : ""}">CONTACT</a>
        </nav>
      </header>
    `;
  }

  // 2. Render 3-column project grid on index.html from projects.json
  const grid = document.getElementById("project-grid");
  if (grid) {
    fetch("projects.json")
      .then((res) => res.json())
      .then((projects) => {
        grid.innerHTML = projects
          .map(
            (p) => `
            <a href="post.html?p=${p.slug}" class="project-card">
              <div class="thumb-wrap">
                <img src="${p.image}" alt="${p.title}" loading="lazy" />
              </div>
              <h3>${p.title}</h3>
            </a>
          `
          )
          .join("");
      });
  }

  // 3. Render individual Markdown post on post.html?p=slug
  const postContainer = document.getElementById("post-content");
  if (postContainer) {
    const slug = new URLSearchParams(window.location.search).get("p");
    fetch("projects.json")
      .then((res) => res.json())
      .then(async (projects) => {
        const meta = projects.find((p) => p.slug === slug);
        if (!meta) {
          postContainer.innerHTML = "<p>Project not found.</p>";
          return;
        }
        document.title = `${meta.title} — CYBERPOLYMATH`;
        const mdRes = await fetch(`posts/${slug}.md`);
        const mdText = await mdRes.text();

        postContainer.innerHTML = `
          <a href="index.html" class="back-link">&larr; Back to Projects</a>
          <div class="article-header">
            <h1>${meta.title}</h1>
            <p class="meta">${meta.date} // ${meta.category}</p>
          </div>
          <div class="article-body">${marked.parse(mdText)}</div>
        `;
      });
  }
});
