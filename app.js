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
      "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.4 13.9c-2.1 1.3-5.2 1.4-7.4.3-.3-.1-.4-.5-.2-.8.1-.3.5-.4.8-.2 1.8.9 4.5.8 6.2-.3.3-.2.7-.1.9.2.2.3.1.6-.3.8zm.4-2.5c-1.8 1.1-4.5 1.2-6.5.3-.3-.1-.5-.5-.3-.8.1-.3.5-.5.8-.3 1.7.7 4 .7 5.5-.2.3-.2.7-.1.9.2.2.3.1.6-.4.8zM12 7.5c1.8 0 3.3 1.5 3.3 3.3 0 .4-.3.7-.7.7s-.7-.3-.7-.7c0-1-.9-1.9-1.9-1.9s-1.9.9-1.9 1.9c0 .4-.3.7-.7.7s-.7-.3-.7-.7c0-1.8 1.5-3.3 3.3-3.3z",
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

  function renderNews() {
    const container = document.getElementById("news-list");
    const countEl = document.getElementById("news-count");
    const items = Array.isArray(data.news) ? data.news : [];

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

    const items = Array.isArray(data.news) ? data.news : [];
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
