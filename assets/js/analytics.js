// Google Analytics. In Europe and the UK nothing loads until the visitor accepts.
// scopellabs.com, coffeecupgames.com and fscopel.github.io share this file; only the next line differs.
(() => {
  const TAG = "GTM-PZ4L7MWT", PRIVACY = "/privacy/website/";
  const KEY = "analytics"; // localStorage: "yes", "no", or nothing yet
  const REGIONS = "AT BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MT NL NO PL PT RO SE SI SK".split(" ");
  // The pages are static, so the visitor's time zone decides who gets asked. UTC hides the real place, so it asks too.
  const ask = /^(Europe|Arctic|Etc)\/|^(UTC|GMT)$|^Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik)$|^Asia\/(Nicosia|Famagusta)$|^Africa\/Ceuta$|^America\/(Cayenne|Guadeloupe|Marigot|Martinique)$|^Indian\/(Mayotte|Reunion)$/
    .test(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
  let banner;

  function load() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    const ads = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
    gtag("consent", "default", { ...ads, analytics_storage: "granted" });
    // Google also checks the country, which covers Europeans whose clock is set to another zone.
    gtag("consent", "default", { ...ads, analytics_storage: localStorage.getItem(KEY) === "yes" ? "granted" : "denied", region: REGIONS });
    gtag("js", new Date());
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + TAG;
    document.head.append(script);
  }

  function show() {
    if (banner) return;
    banner = document.createElement("section");
    banner.className = "consent";
    banner.setAttribute("aria-label", "Cookies");
    banner.innerHTML = `<p>Is it OK to use Google Analytics cookies here? They show how many people visit and which pages they read. <a href="${PRIVACY}">Privacy</a></p>
      <div><button type="button" value="no">Decline</button><button type="button" value="yes">Accept</button></div>`;
    document.body.append(banner);
  }

  function choose(answer) {
    localStorage.setItem(KEY, answer);
    banner.remove();
    banner = null;
    if (!window.gtag) return answer === "yes" && load();
    if (answer === "no") {
      gtag("consent", "update", { analytics_storage: "denied" });
      for (const [name] of document.cookie.matchAll(/_ga[^=;]*/g))
        for (const domain of [location.hostname, location.hostname.replace("www.", "")])
          document.cookie = `${name}=; max-age=0; path=/; domain=${domain}`;
    }
    location.reload();
  }

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-cookies]")) show();
    const button = event.target.closest(".consent button");
    if (button) choose(button.value);
  });

  const choice = localStorage.getItem(KEY);
  if (choice === "yes" || (!choice && !ask)) load();
  else if (!choice) show();
})();
