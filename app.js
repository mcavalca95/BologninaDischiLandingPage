(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) {
    return;
  }

  let lastTriggerEl = null;
  let lastNewsTriggerEl = null;

  const SOCIAL_ICONS = {
    facebook:
      "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
    instagram:
      "M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z",
    tiktok:
      "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.84 4.84 0 0 1-1-.1z",
    spotify:
      "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.58 14.42a.62.62 0 0 1-.86.21c-2.36-1.44-5.33-1.77-8.83-.97a.62.62 0 1 1-.28-1.22c3.83-.87 7.12-.5 9.76 1.12.29.18.38.57.21.86zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.7-1.66-6.82-2.14-10.01-1.17a.78.78 0 0 1-.45-1.5c3.65-1.11 8.18-.57 11.27 1.33.37.23.48.71.26 1.08zm.11-2.83c-3.24-1.92-8.58-2.1-11.67-1.16a.94.94 0 1 1-.55-1.8c3.55-1.08 9.45-.87 13.17 1.34a.94.94 0 0 1-.95 1.62z",
    youtube:
      "M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z",
    amazon:
      "M14.8454 9.4083c-1.3907 1.0194-3.405 1.563-5.1424 1.563a9.333 9.333 0 0 1-6.2768-2.3835c-.1313-.117-.0143-.277.1415-.1846a12.693 12.693 0 0 0 6.285 1.6574c1.5384 0 3.2348-.318 4.7917-.9764.2359-.0985.4328.1538.203.324h-.002zm.5784-.6564c-.1784-.2257-1.1753-.1087-1.6225-.0554-.1374.0164-.158-.1026-.0349-.1867.796-.5558 2.0984-.3958 2.2502-.2092.1539.1867-.041 1.4872-.7856 2.1087-.1149.0964-.2236.0451-.1723-.082.1682-.4165.5436-1.3498.3651-1.5754zm-1.5917-4.1702v-.5394c0-.082.0615-.1375.1374-.1375h2.4348c.078 0 .1395.0554.1395.1354v.4636c0 .078-.0656.1805-.1846.3405L15.0997 6.635c.4677-.0102.9641.0595 1.3887.2974.0964.0534.123.1334.1292.2113v.5744c0 .082-.0882.1723-.1784.123a2.8163 2.8163 0 0 0-2.5723.0062c-.0861.0451-.1743-.0451-.1743-.1251v-.5477c0-.0882.002-.238.0902-.3713l1.4626-2.0881h-1.2718c-.078 0-.1415-.0534-.1436-.1354l.002.002zm4.808-.7466c1.0995 0 1.6944.9395 1.6944 2.1333 0 1.1528-.6564 2.0676-1.6943 2.0676-1.079 0-1.6656-.9395-1.6656-2.1087 0-1.1774.5948-2.0922 1.6656-2.0922zm.0062.7713c-.5456 0-.5805.7384-.5805 1.202 0 .4615-.0061 1.4481.5744 1.4481.5743 0 .601-.7958.601-1.282 0-.318-.0144-.6994-.1108-1.001-.082-.2625-.2482-.3671-.4841-.3671zm-6.008 3.3414c-.0493.041-.1395.0451-.1744.0164-.2543-.1949-.4246-.4923-.4246-.4923-.4061.4123-.6954.5374-1.2225.5374-.6215 0-1.1077-.3835-1.1077-1.1486a1.2512 1.2512 0 0 1 .7897-1.2041c.402-.1764.9641-.2072 1.3928-.2564 0 0 .0349-.4615-.0902-.6297a.521.521 0 0 0-.4164-.1908c-.2728 0-.5395.1477-.5928.4328-.0144.082-.0739.1518-.1395.1436L9.945 5.08a.1292.1292 0 0 1-.1108-.1537c.1641-.8657.9498-1.1282 1.6554-1.1282.361 0 .8307.0964 1.1158.3671.359.3344.3262.7795.3262 1.2677v1.1487c0 .3446.1436.4964.279.681.0471.0677.0574.1477-.002.197-.1519.125-.5703.4881-.5703.4881zm-.7467-1.7969v-.16c-.5353 0-1.1015.115-1.1015.7426 0 .318.1662.5333.4513.5333.2051 0 .3938-.1272.5128-.3344.1436-.2564.1374-.4943.1374-.7815zM2.9278 7.948c-.0472.041-.1375.045-.1723.0163-.2544-.1949-.4246-.4923-.4246-.4923-.4082.4123-.6954.5374-1.2226.5374-.6235 0-1.1076-.3835-1.1076-1.1486a1.2512 1.2512 0 0 1 .7897-1.2041c.402-.1764.964-.2072 1.3928-.2564 0 0 .0348-.4615-.0903-.6297a.521.521 0 0 0-.4164-.1908c-.2748 0-.5395.1477-.5928.4328-.0143.082-.0759.1518-.1395.1436L.2345 5.08a.1292.1292 0 0 1-.1087-.1537c.162-.8657.9497-1.1282 1.6553-1.1282.361 0 .8308.0964 1.1159.3671.359.3344.324.7795.324 1.2677v1.1487c0 .3446.1437.4964.279.681.0472.0677.0575.1477-.002.197-.1518.125-.5702.4881-.5702.4881zm-.7446-1.797v-.16c-.5354 0-1.1015.115-1.1015.7426 0 .318.164.5333.4512.5333.2052 0 .3939-.1272.5128-.3344.1436-.2564.1375-.4943.1375-.7815zm2.9127-.3343v2.002a.1379.1379 0 0 1-.1395.1374H4.218a.1374.1374 0 0 1-.1395-.1374v-3.766a.1379.1379 0 0 1 .1395-.1375h.6913a.1374.1374 0 0 1 .1374.1374v.482h.0143c.1805-.4758.519-.6994.9744-.6994.4636 0 .7528.2236.962.6995a1.0523 1.0523 0 0 1 1.0215-.6995c.3118 0 .6502.1272.8574.4143.236.318.1867.7795.1867 1.1857v2.3855c0 .076-.0636.1354-.1436.1354H8.181a.1374.1374 0 0 1-.1334-.1354v-2.004c0-.16.0144-.558-.0205-.7077-.0554-.2564-.2215-.3282-.4369-.3282a.4923.4923 0 0 0-.441.3118c-.076.1908-.0698.5087-.0698.724v2.0041c0 .076-.0635.1354-.1435.1354h-.7385a.1374.1374 0 0 1-.1333-.1354v-2.004c0-.4226.0677-1.042-.4574-1.042-.5334 0-.5128.603-.5128 1.042h.002zm16.8077 2.002a.1374.1374 0 0 1-.1374.1374h-.7405a.1374.1374 0 0 1-.1374-.1374v-3.766a.1374.1374 0 0 1 .1374-.1375h.683c.0821 0 .1396.0636.1396.1067v.5764h.0143c.2051-.517.4964-.7631 1.0092-.7631.3323 0 .6564.119.8636.4451.1928.3036.1928.8123.1928 1.1774V7.837a.1395.1395 0 0 1-.1415.119h-.7426a.1395.1395 0 0 1-.1313-.119V5.552c0-.763-.2933-.7856-.4635-.7856-.197 0-.357.1538-.4246.2953a1.7025 1.7025 0 0 0-.1231.722l.002 2.0349zM.1914 20.0582c-.1271 0-.1907-.0615-.1907-.1907v-4.4491c0-.1272.0636-.1908.1907-.1908H.616c.0616 0 .1129.0144.1477.039.0349.0246.0595.0738.0718.1436l.0575.3035c.6133-.4184 1.2102-.6276 1.7907-.6276.5948 0 .9969.2256 1.2081.6769.6318-.4513 1.2636-.677 1.8954-.677.441 0 .7794.1231 1.0153.3693.236.2502.3549.603.3549 1.0584v3.3538c0 .1271-.0656.1907-.1928.1907h-.5641c-.1272 0-.1928-.0615-.1928-.1907v-3.085c0-.318-.0616-.5539-.1805-.7057-.1231-.1538-.3139-.2297-.5744-.2297-.4677 0-.9353.1436-1.4092.4307a.997.997 0 0 1 .0103.1416v3.448c0 .1272-.0636.1908-.1908.1908H3.297c-.1272 0-.1908-.0615-.1908-.1907v-3.085c0-.318-.0615-.5539-.1825-.7057-.1231-.1538-.3139-.2297-.5744-.2297-.4861 0-.9517.1395-1.399.4205v3.5999c0 .1271-.0615.1907-.1907.1907H.1914zm9.731.1436c-.4533 0-.8-.1272-1.044-.3815-.242-.2544-.3631-.6133-.3631-1.0769v-3.321c0-.1292.0615-.1927.1908-.1927h.564c.1293 0 .1929.0635.1929.1907v3.0215c0 .3425.0656.5948.201.7569.1333.162.3487.242.642.242.4595 0 .923-.1518 1.3887-.4574v-3.565c0-.1272.0615-.1908.1908-.1908h.564c.1293 0 .1929.0636.1929.1908v4.4511c0 .1252-.0636.1887-.1928.1887h-.4103c-.0636 0-.1149-.0123-.1497-.0369-.0349-.0266-.0575-.0738-.0718-.1436l-.0657-.3323c-.5948.437-1.204.6564-1.8297.6564zm5.4399 0c-.5374 0-1.0195-.0882-1.4461-.2666a.3754.3754 0 0 1-.158-.1047c-.0287-.039-.043-.0984-.043-.1805v-.2687c0-.1148.0369-.1723.1148-.1723.0452 0 .1231.0205.238.0575.4225.1333.8615.199 1.3128.199.3138 0 .5517-.0616.7138-.1806.164-.121.244-.2954.244-.523a.4923.4923 0 0 0-.1476-.3734 1.606 1.606 0 0 0-.5415-.285l-.8144-.3037c-.7097-.2605-1.0625-.7056-1.0625-1.3333 0-.4143.16-.7487.484-1.001.3221-.2543.7447-.3815 1.2677-.3815a3.487 3.487 0 0 1 1.2164.2195c.076.0246.1313.0574.1641.0985.0308.041.0472.1025.0472.1846v.2584c0 .1149-.041.1723-.123.1723a.8615.8615 0 0 1-.2216-.0472 3.5495 3.5495 0 0 0-1.0359-.1538c-.6112 0-.919.2072-.919.6195 0 .164.0514.2953.154.3897.1025.0964.3035.201.603.3159l.7466.2872c.3774.1436.6482.318.8144.519.1661.1989.2482.4574.2482.7753 0 .4513-.1682.8102-.5067 1.0769-.3385.2666-.7877.4-1.3497.4v.002zm3.0645-.1436c-.1272 0-.1928-.0615-.1928-.1907v-4.4491c0-.1272.0656-.1908.1928-.1908h.5641c.1272 0 .1928.0636.1928.1908v4.4511c0 .1251-.0656.1887-.1928.1887h-.564zm.2872-5.688c-.1846 0-.3303-.0513-.437-.1559a.558.558 0 0 1-.1579-.4143c0-.1724.0534-.3098.158-.4144a.5907.5907 0 0 1 .4369-.158c.1846 0 .3282.0534.4349.158.1066.1026.1579.242.1579.4144 0 .1702-.0513.3076-.158.4143-.1046.1026-.2502.1559-.4348.1559zm4.002 5.7926c-.7529 0-1.3293-.2133-1.7272-.642-.4-.4307-.599-1.0502-.599-1.8625 0-.8061.2052-1.4318.6175-1.8728.4102-.441.9948-.6625 1.7476-.6625.3446 0 .683.0615 1.0154.1825.0697.0247.119.0554.1477.0944s.043.1026.043.1908v.2564c0 .1271-.041.1907-.123.1907-.0329 0-.082-.0082-.1539-.0287a2.8307 2.8307 0 0 0-.7959-.1128c-.5353 0-.923.1333-1.1589.404s-.3528.6996-.3528 1.2924v.123c0 .5764.119 1.001.359 1.2718.24.2687.6174.404 1.1343.404.2666 0 .5538-.043.8615-.1332.0718-.0206.119-.0288.1436-.0288.082 0 .1251.0636.1251.1908v.2585c0 .082-.0123.1435-.039.1805-.0246.0369-.0759.0718-.1518.1025-.3138.1354-.6769.201-1.0933.201z",
    apple:
      "M16.36 12.76c-.02-2.1 1.72-3.12 1.8-3.17-1-1.44-2.53-1.64-3.07-1.66-1.29-.13-2.55.77-3.21.77-.66 0-1.69-.75-2.79-.73-1.42.02-2.74.83-3.47 2.1-1.5 2.59-.38 6.41 1.06 8.51.72 1.03 1.56 2.18 2.66 2.14 1.08-.04 1.49-.69 2.79-.69 1.3 0 1.67.69 2.8.67 1.16-.02 1.89-1.04 2.59-2.08.84-1.21 1.18-2.39 1.2-2.45-.03-.01-2.34-.9-2.36-3.41zM14.27 6.53c.59-.72.99-1.72.88-2.72-.85.04-1.9.57-2.51 1.28-.54.63-1.02 1.65-.9 2.63.95.07 1.93-.48 2.53-1.19z"
  };

  const SOCIAL_LABELS = {
    facebook: "Facebook",
    instagram: "Instagram",
    tiktok: "TikTok",
    spotify: "Spotify",
    youtube: "YouTube",
    amazon: "Amazon Music",
    apple: "Apple Music"
  };

  function createSocialIconLink(soc, iconOnly) {
    const key = (soc.id || soc.label || "").toLowerCase();
    const label = soc.label || SOCIAL_LABELS[key] || soc.id || "Social";
    const a = createExternalLink(soc.url, "", iconOnly ? "social-icon-link social-icon-only" : "social-icon-link");
    a.setAttribute("aria-label", label);
    a.title = label;

    const pathData = SOCIAL_ICONS[key];
    if (pathData) {
      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "currentColor");
      svg.setAttribute("aria-hidden", "true");
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", pathData);
      svg.appendChild(path);
      a.appendChild(svg);
    }
    if (!iconOnly) {
      a.appendChild(createEl("span", "", label));
    }

    return a;
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (typeof text === "string") {
      el.textContent = text;
    }
    return el;
  }

  function createExternalLink(href, text, className) {
    const a = createEl("a", className, text);
    a.href = href;
    if (href.startsWith("http://") || href.startsWith("https://")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function padTwo(num) {
    return String(num).padStart(2, "0");
  }

  function renderHeaderAndHero() {
    const { label } = data;
    const brandEl = document.getElementById("header-brand");
    const headerLogo = document.getElementById("header-logo");
    const heroTitle = document.getElementById("hero-title");
    const heroLogo = document.getElementById("hero-logo");
    const heroAbout = document.getElementById("hero-about");
    const headerSocials = document.getElementById("header-socials");
    const mobileSocials = document.getElementById("mobile-socials");

    if (brandEl) {
      brandEl.setAttribute("aria-label", label.name + " — Torna all'inizio");
    }
    if (headerLogo) {
      headerLogo.src = label.logoSrc;
      headerLogo.alt = label.name;
    }
    if (heroTitle) heroTitle.textContent = label.name;
    if (heroLogo) {
      heroLogo.src = label.logoSrc;
      heroLogo.alt = label.logoAlt || label.name;
    }

    if (heroAbout) {
      heroAbout.replaceChildren();
      const paragraphs = Array.isArray(label.about)
        ? label.about
        : label.tagline
          ? [label.tagline]
          : [];
      paragraphs.forEach((entry) => {
        const p = document.createElement("p");
        if (typeof entry === "string") {
          p.textContent = entry;
        } else if (entry && typeof entry === "object") {
          if (entry.prefix) p.appendChild(document.createTextNode(entry.prefix));
          if (entry.linkUrl && entry.linkText) {
            p.appendChild(createExternalLink(entry.linkUrl, entry.linkText, "about-link"));
          }
          if (entry.suffix) p.appendChild(document.createTextNode(entry.suffix));
        }
        heroAbout.appendChild(p);
      });
    }

    if (Array.isArray(label.socials)) {
      [headerSocials, mobileSocials].forEach((container) => {
        if (!container) return;
        container.replaceChildren();
        label.socials.forEach((soc) => {
          container.appendChild(createSocialIconLink(soc));
        });
      });
    }
  }

  function normalizeNewsLinks(item) {
    if (Array.isArray(item.links)) {
      return item.links.filter((l) => l && l.url && l.url.trim());
    }
    if (item.linkUrl && item.linkLabel) {
      return [{ label: item.linkLabel, url: item.linkUrl }];
    }
    return [];
  }

  function appendNewsText(container, item) {
    const paragraphs = Array.isArray(item.text)
      ? item.text
      : item.text
        ? [item.text]
        : item.summary
          ? [item.summary]
          : [];
    paragraphs.forEach((paragraph) => {
      container.appendChild(createEl("p", "news-summary", paragraph));
    });
  }

  function createNewsLinksEl(item) {
    const links = normalizeNewsLinks(item);
    if (links.length === 0) return null;
    const wrap = createEl("div", "news-links");
    links.forEach((link) => {
      const isExternal = link.url.startsWith("http://") || link.url.startsWith("https://");
      const label = (link.label || link.url) + (isExternal ? " ↗" : " →");
      wrap.appendChild(createExternalLink(link.url, label, "inline-link"));
    });
    return wrap;
  }

  const ITALIAN_MONTHS = {
    gen: 0,
    gennaio: 0,
    feb: 1,
    febbraio: 1,
    mar: 2,
    marzo: 2,
    apr: 3,
    aprile: 3,
    mag: 4,
    maggio: 4,
    giu: 5,
    giugno: 5,
    lug: 6,
    luglio: 6,
    ago: 7,
    agosto: 7,
    set: 8,
    settembre: 8,
    ott: 9,
    ottobre: 9,
    nov: 10,
    novembre: 10,
    dic: 11,
    dicembre: 11
  };

  function parseNewsDate(dateStr) {
    if (typeof dateStr !== "string") return 0;
    const trimmed = dateStr.trim();
    if (!trimmed) return 0;

    // Support ISO YYYY-MM-DD
    const isoMatch = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(trimmed);
    if (isoMatch) {
      return Date.UTC(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));
    }

    // Support "DD MMM YYYY" (e.g. "18 DIC 2026")
    const parts = trimmed.split(/\s+/);
    if (parts.length === 3) {
      const day = Number(parts[0]);
      const month = ITALIAN_MONTHS[parts[1].toLowerCase()];
      const year = Number(parts[2]);
      if (Number.isFinite(day) && month !== undefined && Number.isFinite(year)) {
        return Date.UTC(year, month, day);
      }
    }

    const parsed = Date.parse(trimmed);
    return Number.isNaN(parsed) ? 0 : parsed;
  }

  function getSortedNews() {
    const items = Array.isArray(data.news) ? data.news : [];
    return items.slice().sort((a, b) => parseNewsDate(b.date) - parseNewsDate(a.date));
  }

  function renderNews() {
    const container = document.getElementById("news-list");
    const countEl = document.getElementById("news-count");
    const items = getSortedNews();

    if (countEl) {
      countEl.textContent = padTwo(items.length);
    }
    if (!container) return;
    container.replaceChildren();

    if (items.length === 0) {
      container.appendChild(createEl("p", "news-summary", "Nessuna news pubblicata al momento."));
      return;
    }

    const featuredItem = items[0];
    const listItems = items.slice(1, 3);

    // Featured editorial card (left column)
    const featuredEl = createEl("article", "news-featured");
    if (featuredItem.image) {
      const mediaWrap = createEl("div", "news-featured-media");
      const img = document.createElement("img");
      img.src = featuredItem.image;
      img.alt = featuredItem.title;
      mediaWrap.appendChild(img);
      featuredEl.appendChild(mediaWrap);
    }

    if (featuredItem.category || featuredItem.date) {
      const featMeta = createEl("div", "news-meta");
      if (featuredItem.category) {
        featMeta.appendChild(createEl("span", "tag tag-accent", featuredItem.category));
      }
      if (featuredItem.date) {
        featMeta.appendChild(createEl("span", "news-date", featuredItem.date));
      }
      featuredEl.appendChild(featMeta);
    }

    featuredEl.appendChild(createEl("h3", "news-featured-title", featuredItem.title));
    appendNewsText(featuredEl, featuredItem);

    const featuredLinks = createNewsLinksEl(featuredItem);
    if (featuredLinks) {
      featuredEl.appendChild(featuredLinks);
    }
    container.appendChild(featuredEl);

    // Right column: strictly 2 recent news + archive button
    const rightCol = createEl("div", "news-right-col");
    const listEl = createEl("div", "news-index-list");

    listItems.forEach((item) => {
      const row = createEl("article", "news-row");
      const rowGrid = createEl("div", item.image ? "news-row-grid" : "news-row-grid no-image");

      if (item.image) {
        const thumb = document.createElement("img");
        thumb.className = "news-row-thumb";
        thumb.src = item.image;
        thumb.alt = item.title;
        thumb.loading = "lazy";
        rowGrid.appendChild(thumb);
      }

      const content = createEl("div", "news-row-content");
      if (item.category || item.date) {
        const meta = createEl("div", "news-meta");
        if (item.category) {
          meta.appendChild(createEl("span", "tag", item.category));
        }
        if (item.date) {
          meta.appendChild(createEl("span", "news-date", item.date));
        }
        content.appendChild(meta);
      }

      content.appendChild(createEl("h3", "news-row-title", item.title));
      appendNewsText(content, item);

      const rowLinks = createNewsLinksEl(item);
      if (rowLinks) {
        content.appendChild(rowLinks);
      }

      rowGrid.appendChild(content);
      row.appendChild(rowGrid);
      listEl.appendChild(row);
    });

    rightCol.appendChild(listEl);

    if (items.length > 3) {
      const archiveBtn = createEl(
        "button",
        "btn btn-ghost news-archive-btn",
        "Apri tutte le news (" + padTwo(items.length) + ") →"
      );
      archiveBtn.type = "button";
      archiveBtn.id = "open-news-archive";
      archiveBtn.addEventListener("click", () => openNewsModal(archiveBtn));
      rightCol.appendChild(archiveBtn);
    }

    container.appendChild(rightCol);
  }

  function renderRoster() {
    const grid = document.getElementById("roster-grid");
    const countEl = document.getElementById("roster-count");
    const artists = Array.isArray(data.roster) ? data.roster : [];

    if (countEl) {
      countEl.textContent = padTwo(artists.length);
    }
    if (!grid) return;
    grid.replaceChildren();

    artists.forEach((artist) => {
      const card = createEl("article", "artist-card");

      const thumbBtn = createEl("button", "artist-thumb-btn");
      thumbBtn.type = "button";
      thumbBtn.setAttribute("aria-label", "Apri scheda di " + artist.name);
      const img = document.createElement("img");
      img.src = artist.image;
      img.alt = artist.name + " — immagine artista";
      img.loading = "lazy";
      thumbBtn.appendChild(img);
      thumbBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openArtistModal(artist, thumbBtn);
      });
      card.appendChild(thumbBtn);

      const body = createEl("div", "artist-body");

      const meta = createEl("div", "artist-meta");
      if (artist.catalog) {
        meta.appendChild(createEl("span", "", artist.catalog));
      }
      meta.appendChild(createEl("span", "", artist.genre || ""));
      body.appendChild(meta);

      body.appendChild(createEl("h3", "artist-name", artist.name));
      body.appendChild(createEl("p", "artist-bio", artist.shortBio));

      const footer = createEl("div", "artist-footer");
      const linksWrap = createEl("div", "artist-links");
      const cardSocialKeys = new Set(["instagram", "tiktok", "spotify", "youtube"]);
      if (artist.links) {
        Object.entries(artist.links).forEach(([platform, url]) => {
          if (url && url.trim() && cardSocialKeys.has(platform.toLowerCase())) {
            const label = SOCIAL_LABELS[platform.toLowerCase()] || platform;
            const iconLink = createSocialIconLink({ id: platform, label: label, url: url }, true);
            iconLink.addEventListener("click", (e) => e.stopPropagation());
            linksWrap.appendChild(iconLink);
          }
        });
      }
      footer.appendChild(linksWrap);

      const detailBtn = createEl("button", "card-detail-btn", "Scheda →");
      detailBtn.type = "button";
      detailBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openArtistModal(artist, detailBtn);
      });
      footer.appendChild(detailBtn);

      body.appendChild(footer);
      card.appendChild(body);

      card.addEventListener("click", () => openArtistModal(artist, card));
      grid.appendChild(card);
    });
  }

  function copyToClipboard(text, btn) {
    const showCopied = () => {
      const original = btn.dataset.originalLabel || "Copia";
      btn.textContent = "Copiato!";
      btn.classList.add("is-copied");
      window.clearTimeout(btn._copyTimer);
      btn._copyTimer = window.setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove("is-copied");
      }, 1800);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(showCopied).catch(() => fallbackCopy(text, showCopied));
    } else {
      fallbackCopy(text, showCopied);
    }
  }

  function fallbackCopy(text, onSuccess) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (_) {
      // Ignore if clipboard access is blocked
    }
    document.body.removeChild(textarea);
  }

  function renderContactsAndFooter() {
    const { contact, label } = data;
    const headlineEl = document.getElementById("contact-headline");
    const introEl = document.getElementById("contact-intro");
    const badgeEl = document.getElementById("contact-location-badge");
    const rulesEl = document.getElementById("demo-guidelines");
    const footerCopyEl = document.getElementById("footer-copy");
    const footerLogoEl = document.getElementById("footer-logo");
    const footerSocialsEl = document.getElementById("footer-socials");

    if (headlineEl) headlineEl.textContent = contact.headline;
    if (introEl) introEl.textContent = contact.intro;
    if (badgeEl) badgeEl.textContent = label.city || "Bologna";

    if (rulesEl && Array.isArray(contact.demoGuidelines)) {
      rulesEl.replaceChildren();
      contact.demoGuidelines.forEach((rule) => {
        rulesEl.appendChild(createEl("li", "", rule));
      });
    }

    if (footerCopyEl) {
      const year = new Date().getFullYear();
      footerCopyEl.textContent = "© " + year + " " + label.name + " · " + (label.city || "Bologna");
    }

    if (footerLogoEl) {
      footerLogoEl.src = label.logoSrc;
      footerLogoEl.alt = label.name;
    }

    if (footerSocialsEl && Array.isArray(label.socials)) {
      footerSocialsEl.replaceChildren();
      label.socials.forEach((soc) => {
        footerSocialsEl.appendChild(createSocialIconLink(soc));
      });
    }
  }

  function setFormStatus(statusEl, type, message) {
    if (!statusEl) return;
    statusEl.hidden = false;
    statusEl.className = "form-status " + (type === "success" ? "is-success" : "is-error");
    statusEl.textContent = message;
  }

  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const submitBtn = document.getElementById("contact-submit");
    const statusEl = document.getElementById("contact-form-status");
    const prefillBtn = document.getElementById("demo-prefill-btn");
    const subjectInput = document.getElementById("contact-subject");
    const firstNameInput = document.getElementById("contact-first-name");
    const messageInput = document.getElementById("contact-message");

    if (prefillBtn && subjectInput) {
      prefillBtn.addEventListener("click", () => {
        if (!subjectInput.value.trim()) {
          subjectInput.value = "Invio demo";
        }
        const target = firstNameInput && !firstNameInput.value.trim() ? firstNameInput : messageInput;
        if (target) {
          target.focus();
        }
      });
    }

    if (!form || !submitBtn) return;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        setFormStatus(statusEl, "error", "Controlla i campi obbligatori prima di inviare.");
        return;
      }

      const accessKey = (data.contact && data.contact.web3formsAccessKey ? data.contact.web3formsAccessKey : "").trim();
      const infoEmail = (data.contact && data.contact.infoEmail) || "info@bologninadischi.it";

      if (!accessKey) {
        setFormStatus(
          statusEl,
          "error",
          "Form non ancora collegato: incolla la tua Access Key di Web3Forms in data.js (oppure scrivi direttamente a " +
            infoEmail +
            ")."
        );
        return;
      }

      const firstName = (form.elements.first_name.value || "").trim();
      const lastName = (form.elements.last_name.value || "").trim();
      const email = (form.elements.email.value || "").trim();
      const phone = (form.elements.phone.value || "").trim();
      const subject = (form.elements.subject.value || "").trim();
      const message = (form.elements.message.value || "").trim();
      const botcheck = Boolean(form.elements.botcheck && form.elements.botcheck.checked);

      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Invio in corso...";
      if (statusEl) {
        statusEl.hidden = true;
      }

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: "[" + data.label.name + "] " + subject,
            from_name: firstName + " " + lastName,
            email: email,
            Nome: firstName,
            Cognome: lastName,
            Telefono: phone || "Non indicato",
            Oggetto: subject,
            Messaggio: message,
            botcheck: botcheck
          })
        });

        const result = await response.json();
        if (response.ok && result && result.success) {
          form.reset();
          setFormStatus(
            statusEl,
            "success",
            "Messaggio inviato con successo! Grazie per averci scritto, ti risponderemo al più presto da " +
              infoEmail +
              "."
          );
        } else {
          setFormStatus(
            statusEl,
            "error",
            "Impossibile inviare il messaggio al momento. Riprova tra poco oppure scrivi a " + infoEmail + "."
          );
        }
      } catch (_) {
        setFormStatus(
          statusEl,
          "error",
          "Errore di rete durante l'invio. Controlla la connessione oppure scrivi a " + infoEmail + "."
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  function openArtistModal(artist, triggerEl) {
    const dialog = document.getElementById("artist-modal");
    if (!dialog) return;

    lastTriggerEl = triggerEl || document.activeElement;

    const imgEl = document.getElementById("modal-artist-image");
    const catEl = document.getElementById("modal-artist-catalog");
    const genreEl = document.getElementById("modal-artist-genre");
    const nameEl = document.getElementById("modal-artist-name");
    const bioEl = document.getElementById("modal-artist-bio");
    const lineupSection = document.getElementById("modal-lineup-section");
    const lineupEl = document.getElementById("modal-artist-lineup");
    const discographySection = document.getElementById("modal-discography-section");
    const discographyEl = document.getElementById("modal-artist-discography");
    const linksSection = document.getElementById("modal-links-section");
    const linksEl = document.getElementById("modal-artist-links");

    if (imgEl) {
      imgEl.src = artist.image;
      imgEl.alt = artist.name;
    }
    if (catEl) {
      catEl.textContent = artist.catalog || "";
      catEl.hidden = !artist.catalog;
    }
    if (genreEl) genreEl.textContent = artist.genre || "";
    if (nameEl) nameEl.textContent = artist.name;

    if (bioEl) {
      bioEl.replaceChildren();
      const paragraphs = Array.isArray(artist.fullBio)
        ? artist.fullBio
        : artist.fullBio
          ? [artist.fullBio]
          : artist.shortBio
            ? [artist.shortBio]
            : [];
      paragraphs.forEach((text) => {
        bioEl.appendChild(createEl("p", "", text));
      });
    }

    if (lineupEl && lineupSection) {
      lineupEl.replaceChildren();
      const lineup = Array.isArray(artist.lineup) ? artist.lineup : [];
      if (lineup.length === 0) {
        lineupSection.hidden = true;
      } else {
        lineupSection.hidden = false;
        lineup.forEach((member) => {
          lineupEl.appendChild(createEl("li", "lineup-item", member));
        });
      }
    }

    if (discographyEl && discographySection) {
      discographyEl.replaceChildren();
      const groups = Array.isArray(artist.discography) ? artist.discography : [];
      if (groups.length === 0) {
        discographySection.hidden = true;
      } else {
        discographySection.hidden = false;
        groups.forEach((group) => {
          const groupWrap = createEl("div", "discography-group");
          if (group.heading) {
            groupWrap.appendChild(createEl("h5", "discography-group-title", group.heading));
          }
          const ul = createEl("ul", "discography-list");
          (Array.isArray(group.items) ? group.items : []).forEach((itemText) => {
            ul.appendChild(createEl("li", "", itemText));
          });
          groupWrap.appendChild(ul);
          discographyEl.appendChild(groupWrap);
        });
      }
    }

    if (linksEl && linksSection) {
      linksEl.replaceChildren();
      let hasLinks = false;
      if (artist.links) {
        Object.entries(artist.links).forEach(([platform, url]) => {
          if (url && url.trim()) {
            hasLinks = true;
            const label = SOCIAL_LABELS[platform.toLowerCase()] || platform;
            linksEl.appendChild(createSocialIconLink({ id: platform, label: label, url: url }, true));
          }
        });
      }
      linksSection.hidden = !hasLinks;
    }

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      dialog.setAttribute("open", "");
    }
    dialog.scrollTop = 0;
  }

  function closeArtistModal() {
    const dialog = document.getElementById("artist-modal");
    if (!dialog) return;

    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }

    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function setupModalEvents() {
    const dialog = document.getElementById("artist-modal");
    const closeBtn = document.getElementById("modal-close");
    if (!dialog) return;

    if (closeBtn) {
      closeBtn.addEventListener("click", closeArtistModal);
    }

    // Close when clicking the backdrop outside .modal-card
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        closeArtistModal();
      }
    });

    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeArtistModal();
    });
  }

  function renderNewsArchiveList(items) {
    const listEl = document.getElementById("news-archive-list");
    if (!listEl) return;

    listEl.replaceChildren();

    items.forEach((item) => {
      const article = createEl(
        "article",
        item.image ? "news-archive-item" : "news-archive-item no-image"
      );

      if (item.image) {
        const media = createEl("div", "news-archive-media");
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.title;
        img.loading = "lazy";
        media.appendChild(img);
        article.appendChild(media);
      }

      const content = createEl("div", "news-archive-content");
      if (item.category || item.date) {
        const meta = createEl("div", "news-meta");
        if (item.category) {
          meta.appendChild(createEl("span", "tag", item.category));
        }
        if (item.date) {
          meta.appendChild(createEl("span", "news-date", item.date));
        }
        content.appendChild(meta);
      }

      content.appendChild(createEl("h4", "news-archive-title", item.title));
      appendNewsText(content, item);

      const linksEl = createNewsLinksEl(item);
      if (linksEl) {
        content.appendChild(linksEl);
      }

      article.appendChild(content);
      listEl.appendChild(article);
    });
  }

  function openNewsModal(triggerEl) {
    const dialog = document.getElementById("news-modal");
    if (!dialog) return;

    lastNewsTriggerEl = triggerEl || document.activeElement;

    const items = getSortedNews();
    const countEl = document.getElementById("news-modal-count");
    const bodyEl = document.getElementById("news-modal-body");

    if (countEl) {
      countEl.textContent = padTwo(items.length);
    }

    renderNewsArchiveList(items);

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      dialog.setAttribute("open", "");
    }

    if (bodyEl) {
      bodyEl.scrollTop = 0;
    }
  }

  function closeNewsModal() {
    const dialog = document.getElementById("news-modal");
    if (!dialog) return;

    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }

    if (lastNewsTriggerEl && typeof lastNewsTriggerEl.focus === "function") {
      lastNewsTriggerEl.focus();
      lastNewsTriggerEl = null;
    }
  }

  function setupNewsModalEvents() {
    const dialog = document.getElementById("news-modal");
    const closeBtn = document.getElementById("news-modal-close");
    if (!dialog) return;

    if (closeBtn) {
      closeBtn.addEventListener("click", closeNewsModal);
    }

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        closeNewsModal();
      }
    });

    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeNewsModal();
    });
  }

  function setupMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    const closeMenu = () => {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      menu.hidden = isOpen;
      toggle.setAttribute("aria-expanded", String(!isOpen));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  renderHeaderAndHero();
  renderNews();
  renderRoster();
  renderContactsAndFooter();
  setupContactForm();
  setupModalEvents();
  setupNewsModalEvents();
  setupMobileMenu();
})();
