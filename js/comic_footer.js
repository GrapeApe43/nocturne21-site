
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
        Copyright 2027 April Ferrero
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



    <!-- Existing Webcomic Ring moves here -->

    <div class="footer-webring-slot"></div>

<div class="alt-webring">
  <p>
    <a class="alt-webring-title" href="https://ftlfw.net/links/webring.html">
      <b>The Alt-Webcomics Webring</b>
    </a><br />
    <a href="https://ftlfw.net/links/webring?action=previous">🡠 previous</a>
    <a href="https://ftlfw.net/links/webring?action=random">random</a>
    <a href="https://ftlfw.net/links/webring?action=next">next 🡢</a>
  </p>
</div>

<div id="oc-webring-widget">
    <div id="oc-webring-title"><a href="https://tofutush.github.io/oc-webring">OC Webring</a></div>
    <div id="oc-webring-controls">
        <a href="https://tofutush.github.io/oc-webring/prev/?site=Nocturne 21">Previous</a>
        <a href="https://tofutush.github.io/oc-webring/rand/?site=Nocturne 21">Random</a>
        <a href="https://tofutush.github.io/oc-webring/next/?site=Nocturne 21">Next</a>
    </div>
</div>

<script type="module" src="https://app.indienodes.us/embed.v1.js"></script>
<indienode-widget site-id="comic-grape-ape"></indienode-widget>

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


    /* Webcomic Ring */

    body .site-footer .footer-webring-slot {
      width: 100%;
      margin: 18px auto 0;
      padding-top: 16px;
      border-top: 1px solid rgba(195, 186, 213, .12);
      text-align: center;
    }

    body .site-footer .footer-webring-slot:empty {
      display: none;
    }

    body .site-footer #webcomicwebring {
      position: static !important;
      display: block !important;

      width: 100% !important;
      margin: 0 auto !important;
      padding: 0 !important;

      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;

      text-align: center !important;
      float: none !important;
    }

    body .site-footer #webcomicwebring a {
      color: #FF8C9A !important;
      text-decoration: none !important;
    }

    body .site-footer #webcomicwebring a:hover {
      color: #C07BE2 !important;
    }


    /* Mobile */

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

    }


    /* Reduced motion */

    @media (prefers-reduced-motion: reduce) {

      body .site-footer .footer-socialicons a {
        transition: none !important;
      }

      body .site-footer .footer-socialicons a:hover {
        transform: none !important;
      }

    }

  `;

  document.head.appendChild(footerStyle);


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
