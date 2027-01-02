/* ========================================
   NOCTURNE 21 — SHARED FOOTER
   ======================================== */

const footerTarget = document.querySelector(".writeFooter");

if (footerTarget) {

  footerTarget.innerHTML = `

  <footer class="site-footer">

    <div class="footer-top-row">

      <div class="socialicons footer-socialicons">

        <!-- Discord -->
        <a href="https://discord.gg/FCkUWf7awk"
           target="_blank" rel="noopener noreferrer"
           aria-label="Discord" title="Discord">
          <svg viewBox="0 0 24 24">
            <path d="M8 6 5 7c-2 3-3 6-3 10l5 2 2-3m7-10 3 1c2 3 3 6 3 10l-5 2-2-3M7 15c3 2 7 2 10 0"/>
            <circle cx="9" cy="12" r="1"/>
            <circle cx="15" cy="12" r="1"/>
          </svg>
        </a>

        <!-- Bluesky -->
        <a href="https://bsky.app/profile/grape-ape.bsky.social"
           target="_blank" rel="noopener noreferrer"
           aria-label="Bluesky" title="Bluesky">
          <svg viewBox="0 0 24 24">
            <path d="M12 11C9 5 2 2 2 8c0 5 2 7 7 6-5 1-5 6-1 6 2 0 3-2 4-5 1 3 2 5 4 5 4 0 4-5-1-6 5 1 7-1 7-6 0-6-7-3-10 3Z"/>
          </svg>
        </a>

        <!-- Cara -->
        <a href="https://cara.app/grapeape"
           target="_blank" rel="noopener noreferrer"
           aria-label="Cara" title="Cara">
          <svg viewBox="0 0 24 24">
            <path d="M19 6a9 9 0 1 0 0 12"/>
            <path d="m14 9 5-3-1 6"/>
          </svg>
        </a>

        <!-- Tumblr -->
        <a href="https://www.tumblr.com/nocturne-21"
           target="_blank" rel="noopener noreferrer"
           aria-label="Tumblr" title="Tumblr">
          <svg viewBox="0 0 24 24">
            <path d="M10 3h4v5h5v4h-5v5c0 2 2 2 5 1v4c-6 2-9-1-9-5v-5H6V8c3-1 4-3 4-5Z"/>
          </svg>
        </a>

        <!-- Instagram -->
        <a href="https://instagram.com/aprilferreroart"
           target="_blank" rel="noopener noreferrer"
           aria-label="Instagram" title="Instagram">
          <svg viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r=".7"/>
          </svg>
        </a>

        <!-- Patreon -->
        <a href="https://www.patreon.com/nocturne21"
           target="_blank" rel="noopener noreferrer"
           aria-label="Patreon" title="Patreon">
          <svg viewBox="0 0 24 24">
            <path d="M4 3v18"/>
            <circle cx="15" cy="9" r="6"/>
          </svg>
        </a>

        <!-- TikTok -->
        <a href="https://www.tiktok.com/@aprilferrero"
           target="_blank" rel="noopener noreferrer"
           aria-label="TikTok" title="TikTok">
          <svg viewBox="0 0 24 24">
            <path d="M14 3v13a5 5 0 1 1-5-5"/>
            <path d="M14 3c0 4 3 6 7 6"/>
          </svg>
        </a>

      </div>

      <!-- Footer navigation -->

      <nav class="footer-nav" id="footerNav"
           aria-label="Footer navigation">

        <a href="/index.html">HOME</a>
        <span>|</span>
        <a href="/archive.html">ARCHIVE</a>
        <span>|</span>
        <a href="/about.html">ABOUT</a>
        <span>|</span>
        <a href="/cast.html">CAST</a>
        <span>|</span>
        <a href="/n21-journal.html">BLOG</a>
        <span>|</span>
        <a href="/extras.html">EXTRAS</a>
        <span>|</span>
        <a href="/support.html">SUPPORT</a>

      </nav>

    </div>

    <!-- Copyright and Rarebit -->

    <div class="footer-lower">

<p class="footer-copyright">
  Nocturne 21 &copy; 2003&ndash;2027 April Ferrero.
  All rights reserved.
</p>

      <p class="footer-powered">
        Powered by
      </p>

      <a class="footer-rarebit"
         href="https://rarebit.neocities.org">
        <img src="/img/rarebitlogo_small.png"
             height="30"
             alt="Rarebit">
      </a>

    </div>


    <!-- ==================================
         WEBRINGS
         ================================== -->

    <div class="footer-webring-row"
         aria-label="Webrings">

      <!-- WEB/COMIC/RING -->

      <div class="footer-ring-card footer-webring-slot"></div>


      <!-- Alt-Webcomics Webring -->

      <div class="footer-ring-card alt-webring">

        <a class="footer-ring-title alt-webring-title"
           href="https://ftlfw.net/links/webring.html">
          The Alt-Webcomics Webring
        </a>

        <div class="footer-ring-controls">

          <a href="https://ftlfw.net/links/webring?action=previous">
            ← Prev
          </a>

          <a href="https://ftlfw.net/links/webring?action=random">
            Random
          </a>

          <a href="https://ftlfw.net/links/webring?action=next">
            Next →
          </a>

        </div>

      </div>


      <!-- OC Webring -->

      <div class="footer-ring-card" id="oc-webring-widget">

        <div id="oc-webring-title"
             class="footer-ring-title">

          <a href="https://tofutush.github.io/oc-webring">
            OC Webring
          </a>

        </div>

        <div id="oc-webring-controls"
             class="footer-ring-controls">

          <a href="https://tofutush.github.io/oc-webring/prev/?site=Nocturne%2021">
            ← Prev
          </a>

          <a href="https://tofutush.github.io/oc-webring/rand/?site=Nocturne%2021">
            Random
          </a>

          <a href="https://tofutush.github.io/oc-webring/next/?site=Nocturne%2021">
            Next →
          </a>

        </div>

      </div>


<!-- IndieNodes -->

<div class="footer-ring-card footer-ring-indienodes">

  <a class="footer-ring-badge"
     href="https://app.indienodes.us/go/random"
     target="_blank"
     rel="noopener noreferrer">

    <img src="https://app.indienodes.us/badges/classic.svg"
         width="88"
         height="31"
         alt="Member of IndieNodes">

  </a>

  <div class="footer-ring-controls">

    <a id="indienodes-prev" aria-disabled="true">
      ← Prev
    </a>

    <a href="https://app.indienodes.us/go/random"
       target="_blank"
       rel="noopener noreferrer">
      Random
    </a>

    <a id="indienodes-next" aria-disabled="true">
      Next →
    </a>

  </div>

</div>


      <!-- Additional webrings go here -->


    </div>

  </footer>

  `;


  /* ========================================
     FOOTER STYLING
     ======================================== */

  const footerStyle = document.createElement("style");

  footerStyle.textContent = `

    /* Outer spacing */

    body .writeFooter {
      display: block !important;
      box-sizing: border-box !important;
      width: calc(100% - 30px) !important;
      max-width: none !important;
      margin: 30px auto 0 !important;
      padding: 0 0 15px !important;
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
      float: none !important;
      clear: both;
    }

    body .writeFooter > hr {
      display: none !important;
    }


    /* Main translucent footer panel */

    body .writeFooter footer.site-footer {
      display: block !important;
      box-sizing: border-box !important;
      width: 100% !important;
      max-width: none !important;

      margin: 0 auto !important;
      padding: 26px 24px 22px !important;

      background: rgba(0, 0, 0, .65) !important;
      background-image: none !important;

      border: 1px solid rgba(195, 186, 213, .12) !important;
      border-radius: 18px !important;
      box-shadow: none !important;

      text-align: center !important;
      color: #F5F1EF !important;
      overflow: hidden;
    }

    body .writeFooter footer.site-footer::before,
    body .writeFooter footer.site-footer::after {
      content: none !important;
    }


    /* Centered social icons and navigation */

    body .site-footer .footer-top-row {
      position: relative !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;

      width: 100% !important;
      min-height: 0 !important;

      gap: 18px !important;
      margin: 0 auto !important;
      padding: 0 0 18px !important;
    }


    /* Minimal outline social icons */

    body .site-footer .footer-socialicons {
      position: static !important;
      transform: none !important;
      float: none !important;

      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      flex-wrap: wrap !important;

      gap: 17px !important;
      width: auto !important;
      margin: 0 auto !important;
      padding: 0 !important;
    }

    body .site-footer .footer-socialicons a {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;

      width: 25px !important;
      height: 25px !important;

      margin: 0 !important;
      padding: 0 !important;

      color: #EE4757 !important;
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
      text-decoration: none !important;

      transition:
        color .2s ease,
        transform .2s ease;
    }

    body .site-footer .footer-socialicons svg {
      display: block;
      width: 23px !important;
      height: 23px !important;

      fill: none !important;
      stroke: currentColor !important;
      stroke-width: 1.7;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    body .site-footer .footer-socialicons a:hover,
    body .site-footer .footer-socialicons a:focus-visible {
      color: #C07BE2 !important;
      transform: translateY(-3px);
    }


    /* Footer navigation */

    body .site-footer .footer-nav {
      display: flex !important;
      flex-wrap: wrap !important;
      justify-content: center !important;
      align-items: center !important;

      gap: 7px !important;
      width: 100% !important;

      margin: 0 auto !important;
      padding: 0 !important;

      font-family: "Open Sans", sans-serif;
      font-size: .76rem !important;
      line-height: 1.6;
      text-align: center !important;
    }

    body .site-footer .footer-nav a {
      color: #FF8C9A !important;
      text-decoration: none !important;
      transition: color .2s ease;
    }

    body .site-footer .footer-nav a:hover,
    body .site-footer .footer-nav a:focus-visible {
      color: #C07BE2 !important;
    }

    body .site-footer .footer-nav span {
      color: rgba(245, 241, 239, .35);
    }


    /* Copyright and Rarebit */

    body .site-footer .footer-lower {
      display: block !important;
      width: 100% !important;
      margin: 0 auto !important;
      padding: 0 !important;
      text-align: center !important;
      background: transparent !important;
      border: 0 !important;
    }

    body .site-footer .footer-lower p {
      color: #F5F1EF !important;
      font-family: "Open Sans", sans-serif;
      font-size: .75rem !important;
      line-height: 1.5 !important;
    }

    body .site-footer .footer-copyright {
      margin: 0 0 12px !important;
    }

    body .site-footer .footer-powered {
      margin: 0 0 5px !important;
      color: #C3BAD5 !important;
    }

    body .site-footer .footer-rarebit {
      display: inline-block !important;
      margin: 0 auto !important;
    }

    body .site-footer .footer-rarebit img {
      display: block;
      height: 24px !important;
      width: auto !important;
      margin: 0 auto !important;
      border: 0 !important;
      box-shadow: none !important;
    }


    /* ======================================
       WEBRINGS — HORIZONTAL LAYOUT
       ====================================== */

    body .site-footer .footer-webring-row {
      display: flex !important;
      flex-wrap: wrap !important;
      justify-content: center !important;
      align-items: stretch !important;

      gap: 12px !important;

      width: 100% !important;
      margin: 18px auto 0 !important;
      padding: 16px 0 0 !important;

      border-top: 1px solid rgba(195, 186, 213, .12);
      box-sizing: border-box;
    }


    /* Individual webring containers */

    body .site-footer .footer-webring-row > .footer-ring-card {
      display: flex !important;
      flex: 1 1 240px !important;
      flex-direction: column !important;
      justify-content: center !important;
      align-items: center !important;

      gap: 10px !important;

      box-sizing: border-box !important;
      width: auto !important;
      min-width: 0 !important;
      max-width: min(100%, 280px) !important;
      min-height: 108px;

      margin: 0 !important;
      padding: 10px 12px !important;

      background: rgba(26, 20, 34, .62) !important;
      border: 1px solid rgba(192, 123, 226, .34) !important;
      border-radius: 11px !important;
      box-shadow: none !important;

      color: #C3BAD5 !important;
      font-family: "Open Sans", sans-serif !important;
      font-size: .75rem !important;
      line-height: 1.4 !important;
      text-align: center !important;

      float: none !important;
      position: static !important;

      transition:
        border-color .2s ease,
        box-shadow .2s ease;
    }

    body .site-footer .footer-webring-row > .footer-ring-card:hover,
    body .site-footer .footer-webring-row > .footer-ring-card:focus-within {
      border-color: rgba(192, 123, 226, .78) !important;
      box-shadow: 0 0 12px rgba(192, 123, 226, .13) !important;
    }

    body .site-footer .footer-webring-row > .footer-webring-slot:empty {
      display: none !important;
    }


    /* Webring links */

    body .site-footer .footer-ring-card a {
      color: #FF8C9A !important;
      text-decoration: none !important;
      transition: color .2s ease;
    }

    body .site-footer .footer-ring-card a:hover,
    body .site-footer .footer-ring-card a:focus-visible {
      color: #C07BE2 !important;
    }

    body .site-footer .footer-ring-card a:focus-visible {
      outline: 2px solid #C07BE2;
      outline-offset: 3px;
      border-radius: 4px;
    }


    /* Webring titles */

    body .site-footer .footer-ring-card .footer-ring-title,
    body .site-footer .footer-ring-card .footer-ring-title a {
      font-size: .78rem !important;
      font-weight: 700 !important;
      color: #C3BAD5 !important;
      line-height: 1.4 !important;

      margin: 0 !important;
      padding: 0 !important;

      background: transparent !important;
      border: 0 !important;
      text-transform: none !important;
    }

    body .site-footer .footer-ring-card .footer-ring-title:hover,
    body .site-footer .footer-ring-card .footer-ring-title a:hover {
      color: #C07BE2 !important;
    }


    /* Previous / Random / Next controls */

    body .site-footer .footer-ring-card .footer-ring-controls {
      display: flex !important;
      flex-wrap: wrap !important;
      justify-content: center !important;
      align-items: center !important;

      gap: 4px !important;
      width: 100% !important;

      padding: 0 !important;
      margin: 0 !important;

      background: transparent !important;
      border: 0 !important;
    }

    body .site-footer .footer-ring-controls a {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;

      min-height: 30px;
      padding: 3px 6px !important;
      margin: 0 !important;

      background: rgba(0, 0, 0, .28) !important;
      border: 1px solid rgba(195, 186, 213, .16) !important;
      border-radius: 5px !important;

      font-size: .73rem !important;
      white-space: nowrap;

      box-sizing: border-box;
      box-shadow: none !important;
    }

    body .site-footer .footer-ring-controls a:hover,
    body .site-footer .footer-ring-controls a:focus-visible {
      background: rgba(192, 123, 226, .11) !important;
      border-color: rgba(192, 123, 226, .5) !important;
    }


    /* ======================================
       WEB/COMIC/RING
       Preserve original imagery
       ====================================== */

    body .site-footer #webcomicwebring {
      position: static !important;
      display: block !important;

      width: 100% !important;
      max-width: 100% !important;

      margin: 0 auto !important;
      padding: 0 !important;

      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;

      text-align: center !important;
      font-size: .75rem !important;
      float: none !important;
    }

    body .site-footer #webcomicwebring table {
      width: 100% !important;
      max-width: 100% !important;

      margin: 0 auto !important;

      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
    }

    body .site-footer #webcomicwebring td {
      padding: 2px !important;
      background: transparent !important;
      border: 0 !important;
    }

    body .site-footer #webcomicwebring img {
      max-width: 100% !important;
      height: auto !important;
      object-fit: contain;

      border: 0 !important;
      box-shadow: none !important;
    }


    /* ======================================
       MOBILE
       ====================================== */

    @media (max-width: 600px) {

      body .writeFooter {
        width: calc(100% - 20px) !important;
        margin: 24px auto 85px !important;
      }

      body .writeFooter footer.site-footer {
        padding: 22px 14px 20px !important;
        border-radius: 15px !important;
      }

      body .site-footer .footer-socialicons {
        gap: 13px !important;
      }

      body .site-footer .footer-nav {
        gap: 5px !important;
        font-size: .69rem !important;
      }

      body .site-footer .footer-webring-row {
        gap: 8px !important;
      }

      body .site-footer .footer-webring-row > .footer-ring-card {
        flex-basis: 225px !important;
        max-width: min(100%, 280px) !important;
        min-height: 90px;
        padding: 10px !important;
      }

    }


/* ======================================
   WEBRING FINISHING TOUCHES
   ====================================== */

/* Slightly larger webring titles */

body .site-footer .footer-ring-card .footer-ring-title,
body .site-footer .footer-ring-card .footer-ring-title a {
  font-size: .85rem !important;
}


/* Consistent navigation button styling */

body .site-footer .footer-ring-controls a,
body .site-footer #webcomicwebring a:not(:has(img)) {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;

  min-height: 30px;
  padding: 4px 8px !important;

  background: rgba(0, 0, 0, .28) !important;
  border: 1px solid rgba(195, 186, 213, .16) !important;
  border-radius: 5px !important;

  font-size: .76rem !important;
  text-decoration: none !important;
  box-sizing: border-box !important;
}

body .site-footer #webcomicwebring a:not(:has(img)):hover {
  background: rgba(192, 123, 226, .11) !important;
  border-color: rgba(192, 123, 226, .5) !important;
}


/* IndieNodes badge shares the exact same .footer-ring-card style. */

    body .site-footer .footer-ring-badge {
      display: inline-block !important;
      background: transparent !important;
      border: 0 !important;
      padding: 0 !important;
    }

    body .site-footer .footer-ring-badge img {
      display: block;
      width: 88px !important;
      height: 31px !important;
      object-fit: contain;
      margin: 0 auto !important;
      border: 0 !important;
      box-shadow: none !important;
    }

    body .site-footer .footer-ring-controls a[aria-disabled="true"] {
      opacity: .4;
      cursor: default;
      pointer-events: none;
    }

    @media (min-width: 601px) {
      body .site-footer .footer-webring-row {
        padding-left: 125px !important;
        padding-right: 75px !important;
        gap: 10px !important;
      }

      body .site-footer .footer-webring-row > .footer-ring-card {
        flex: 1 1 180px !important;
        max-width: 260px !important;
      }
    }

    @media (max-width: 600px) {
      body .writeFooter footer.site-footer {
        padding-bottom: 80px !important;
      }
    }


    /* Reduced motion */

    @media (prefers-reduced-motion: reduce) {

      body .site-footer .footer-socialicons a,
      body .site-footer .footer-ring-card,
      body .site-footer .footer-ring-card a {
        transition: none !important;
      }

      body .site-footer .footer-socialicons a:hover {
        transform: none !important;
      }

    }

  `;

  document.head.appendChild(footerStyle);


  /* ========================================
     INDIE NODES — CUSTOM NAVIGATION
     ======================================== */

  async function n21LoadIndieNodes() {

    const prevLink = document.getElementById("indienodes-prev");
    const nextLink = document.getElementById("indienodes-next");

    if (!prevLink || !nextLink) return;

    try {

      const response = await fetch(
        "https://ring.indienodes.us/ring.json",
        { credentials: "omit" }
      );

      if (!response.ok) {
        throw new Error("Unable to load IndieNodes");
      }

      const data = await response.json();
      const siteId = "comic-grape-ape";

      function validURL(url) {
        try {
          return new URL(url).protocol === "https:";
        } catch {
          return false;
        }
      }

      const members = data.entries.filter(member =>
        !member._placeholder &&
        validURL(member.source_url) &&
        (!member.explicit || member.id === siteId)
      );

      const index = members.findIndex(
        member => member.id === siteId
      );

      if (index === -1 || members.length < 2) return;

      const previous =
        members[(index - 1 + members.length) % members.length];

      const next =
        members[(index + 1) % members.length];

      prevLink.href = previous.source_url;
      nextLink.href = next.source_url;

      prevLink.removeAttribute("aria-disabled");
      nextLink.removeAttribute("aria-disabled");

      prevLink.title = previous.creator;
      nextLink.title = next.creator;

    } catch (error) {

      console.warn("IndieNodes navigation:", error);

    }

  }

  n21LoadIndieNodes();


  /* ========================================
     MOVE EXISTING WEBCOMIC RING INTO FOOTER
     ======================================== */

  function n21MoveFooterWebring() {

    const ring = document.getElementById("webcomicwebring");

    const slot = footerTarget.querySelector(
      ".footer-webring-slot"
    );

    if (ring && slot && ring.parentElement !== slot) {
      slot.appendChild(ring);
    }

  }

  n21MoveFooterWebring();

  document.addEventListener(
    "DOMContentLoaded",
    n21MoveFooterWebring
  );

  window.addEventListener(
    "load",
    n21MoveFooterWebring
  );

}
