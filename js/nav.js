const siteHeader = document.querySelector("#site-header");
const siteFooter = document.querySelector("#site-footer");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

if (siteHeader) {
  const links = [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["projects.html", "Projects"],
  ];

  siteHeader.innerHTML = `
    <header class="site-header">
      <div class="container nav-shell">
        <a class="brand" href="index.html">Ramal Burcayev</a>
        <nav class="primary-nav" aria-label="Main navigation">
          <ul>
            ${links.map(([href, label]) => `
              <li><a href="${href}"${currentPage === href ? ' aria-current="page"' : ""}>${label}</a></li>
            `).join("")}
          </ul>
        </nav>
      </div>
    </header>
  `;
}

if (siteFooter) {
  siteFooter.innerHTML = `
    <footer class="site-footer">
      <div class="container footer-shell">
        <p>© ${new Date().getFullYear()} Ramal Burcayev · SITE 1101</p>
        <a class="github-link" href="https://github.com/rburcayev-design/rburcayev-design.github.io" aria-label="View this portfolio repository on GitHub">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.1 3.17 1.5.1-.72.4-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.21.44-2.2 1.15-2.98-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.53.23 2.66.12 2.94.71.78 1.14 1.77 1.14 2.98 0 4.27-2.6 5.21-5.08 5.49.4.34.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/>
          </svg>
          <span>GitHub</span>
        </a>
      </div>
    </footer>
  `;
}
