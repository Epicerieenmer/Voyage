document.addEventListener("DOMContentLoaded", () => {
  const isMobileViewport = () => window.innerWidth <= 640;
  const isTabletOrMobileViewport = () => window.innerWidth <= 1024;

  const escapeAttr = (val) =>
    String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const normalizeText = (str) =>
    (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();

  const buildGoogleMapsUrl = (title, subplaceLabel = "", regionLabel = "", countryLabel = "") => {
    const cleanRegion = String(regionLabel || "")
      .replace(/^(Archipel|Région|État|Province|Zone|Département)\s*:\s*\d+\.\s*/i, "")
      .replace(/^\d+\.\s*/, "")
      .trim();

    const parts = [title, subplaceLabel, cleanRegion, countryLabel]
      .map((s) => String(s || "").trim())
      .filter(Boolean);

    const query = encodeURIComponent(parts.join(", "));
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
  };

  // =========================================================================
  // TAXONOMIE COMPLÈTE : THÈMES PRINCIPAUX + SOUS-THÈMES + TAGS TRANSVERSAUX
  // =========================================================================
  const TAXONOMY = {
    nature: {
      label: "🌿 Nature & Grands Espaces",
      icon: "🌿",
      subthemes: {
        parc: { label: "🌳 Parcs & Réserves", icon: "🌿" },
        "point-de-vue": { label: "🌄 Points de vue & Sommets", icon: "🌄" },
        cascade: { label: "💦 Cascades & Rivières", icon: "💦" },
        foret: { label: "🌲 Forêts & Volcans", icon: "🌋" },
        faune: { label: "🦜 Faune & Observation", icon: "🦜" }
      }
    },
    mer: {
      label: "🌊 Mer, Lagons & Eau",
      icon: "🌊",
      subthemes: {
        lagon: { label: "🏝️ Plages, Lagons & Motu", icon: "🏝️" },
        plongee: { label: "🤿 Plongée & Snorkeling", icon: "🤿" },
        surf: { label: "🏄 Surf & Glisse", icon: "🏄" },
        bateau: { label: "⛵ Sorties mer & Kayak", icon: "⛵" },
        "faune-marine": { label: "🐋 Baleines, Raies & Tortues", icon: "🐋" }
      }
    },
    aventure: {
      label: "🥾 Rando & Activités",
      icon: "🥾",
      subthemes: {
        rando: { label: "🥾 Randonnées & Treks", icon: "🥾" },
        velo: { label: "🚴 Vélo & VTT", icon: "🚴" },
        escalade: { label: "🧗 Grimpe & Canyoning", icon: "🧗" },
        excursion: { label: "🚤 Excursions & Tours", icon: "🚤" },
        bienetre: { label: "♨️ Sources chaudes & Détente", icon: "♨️" }
      }
    },
    culture: {
      label: "🗿 Culture & Patrimoine",
      icon: "🗿",
      subthemes: {
        culture: { label: "🗿 Traditions & Histoire", icon: "🗿" },
        monument: { label: "🏛️ Monuments & Sites sacrés", icon: "🏛️" },
        musee: { label: "🖼️ Musées & Galeries", icon: "🖼️" },
        architecture: { label: "🏰 Architecture & Villages", icon: "🏰" },
        festivite: { label: "🎭 Festivals & Spectacles", icon: "🎭" }
      }
    },
    gastronomie: {
      label: "🧺 Saveurs & Vie Locale",
      icon: "🧺",
      subthemes: {
        marche: { label: "🧺 Marchés locaux", icon: "🧺" },
        gastronomie: { label: "🍍 Spécialités & Street-food", icon: "🍍" },
        cafe: { label: "☕ Cafés, Bars & Rooftops", icon: "☕" },
        vignoble: { label: "🍷 Domaines, Rhums & Brasseries", icon: "🍷" }
      }
    },
    pratique: {
      label: "🧭 Logistique & Séjours",
      icon: "🧭",
      subthemes: {
        hebergement: { label: "🏡 Hébergements & Écolodges", icon: "🏡" },
        transport: { label: "⛴️ Ferry / Navettes / Liaisons", icon: "⛴️" },
        utile: { label: "📌 Infos & Essentiels", icon: "📌" }
      }
    }
  };

  const LEGACY_THEME_MAP = {
    rando: { theme: "aventure", subtheme: "rando" },
    parc: { theme: "nature", subtheme: "parc" },
    "point-de-vue": { theme: "nature", subtheme: "point-de-vue" },
    monument: { theme: "culture", subtheme: "monument" },
    culture: { theme: "culture", subtheme: "culture" },
    marche: { theme: "gastronomie", subtheme: "marche" },
    lagon: { theme: "mer", subtheme: "lagon" },
    plongee: { theme: "mer", subtheme: "plongee" },
    activite: { theme: "aventure", subtheme: "excursion" },
    hebergement: { theme: "pratique", subtheme: "hebergement" }
  };

  const resolveActivityTaxonomy = (act) => {
    let rawTheme = String(act?.theme || "").trim();
    let rawSub = String(act?.subtheme || act?.sousTheme || "").trim();

    if (LEGACY_THEME_MAP[rawTheme] && !TAXONOMY[rawTheme]) {
      const mapped = LEGACY_THEME_MAP[rawTheme];
      rawTheme = mapped.theme;
      if (!rawSub) rawSub = mapped.subtheme;
    }

    const theme = TAXONOMY[rawTheme] ? rawTheme : "aventure";
    const subthemesObj = TAXONOMY[theme].subthemes || {};
    const firstSubKey = Object.keys(subthemesObj)[0] || "excursion";
    const subtheme = subthemesObj[rawSub] ? rawSub : firstSubKey;

    const rawTags = Array.isArray(act?.tags) ? act.tags : [];
    const normalizedTags = Array.from(
      new Set(
        [theme, subtheme, ...rawTags]
          .map((t) => {
            const cleaned = String(t || "").trim();
            if (!cleaned) return "";
            if (LEGACY_THEME_MAP[cleaned]) {
              return LEGACY_THEME_MAP[cleaned].subtheme;
            }
            return cleaned;
          })
          .filter(Boolean)
      )
    );

    const subMeta = subthemesObj[subtheme] || {
      label: subtheme,
      icon: TAXONOMY[theme]?.icon || "📍"
    };

    return {
      theme,
      subtheme,
      tags: normalizedTags,
      themeLabel: TAXONOMY[theme]?.label || theme,
      subthemeLabel: subMeta.label,
      icon: subMeta.icon || TAXONOMY[theme]?.icon || "📍"
    };
  };

  const themeIcons = {};
  const themeLabels = {};
  const subthemeLabels = {};

  Object.entries(TAXONOMY).forEach(([tKey, tVal]) => {
    themeIcons[tKey] = tVal.icon;
    themeLabels[tKey] = tVal.label;
    Object.entries(tVal.subthemes || {}).forEach(([sKey, sVal]) => {
      themeIcons[sKey] = sVal.icon;
      subthemeLabels[sKey] = sVal.label;
    });
  });

  Object.entries(LEGACY_THEME_MAP).forEach(([oldKey, mapping]) => {
    if (!themeIcons[oldKey]) {
      themeIcons[oldKey] = themeIcons[mapping.subtheme] || themeIcons[mapping.theme] || "📍";
    }
    if (!themeLabels[oldKey]) {
      themeLabels[oldKey] = subthemeLabels[mapping.subtheme] || themeLabels[mapping.theme] || oldKey;
    }
  });

  const themeOrder = Object.keys(TAXONOMY);

  // 1. Repositionner le bouton Accueil dans l'en-tête de destination
  const stickyNavEl = document.querySelector(".sticky-nav");
  const headerBlockEl = document.querySelector(".destination-header-block");
  if (stickyNavEl && headerBlockEl) {
    headerBlockEl.insertBefore(stickyNavEl, headerBlockEl.firstChild);

    const eyebrowEl = headerBlockEl.querySelector(".destination-eyebrow");
    if (eyebrowEl) eyebrowEl.remove();

    const heroTitleEl = headerBlockEl.querySelector(".destination-hero-title");
    if (heroTitleEl) {
      heroTitleEl.innerHTML = heroTitleEl.innerHTML
        .replace(/guide\s+de\s+voyage\s*[:\-–—]?\s*/gi, "")
        .trim();
    }
  }

  function hideEmptySubthemes() {
    document.querySelectorAll(".subtheme-pills button, .subtheme-pills .filter-pill, .subtheme-pill").forEach((pill) => {
      if (pill.dataset.subtheme === "all" || /tous les sous-thèmes/i.test(pill.textContent)) {
        pill.classList.remove("is-empty");
        pill.hidden = false;
        return;
      }

      const countEl = pill.querySelector(".pill-count, .subtheme-count, .count, small, span:last-child");
      const rawCount = countEl ? countEl.textContent.trim() : "";
      const endsWithZero = /(?:^|\s)0$/.test(pill.textContent.replace(/\s+/g, " ").trim());
      const isZero = rawCount === "0" || endsWithZero;

      pill.classList.toggle("is-empty", isZero);
      pill.hidden = isZero;
    });

    document.querySelectorAll(".subtheme-group").forEach((group) => {
      const visibleItems = group.querySelectorAll(".activity-item:not([hidden])").length;
      const isEmpty = visibleItems === 0;
      group.classList.toggle("is-empty", isEmpty);
      group.hidden = isEmpty;
    });
  }

  // Placer le panneau (avec la carte et les filtres) juste sous le titre et au-dessus du résumé
  const stickyTopPanelEl = document.querySelector(".sticky-top-panel");
  const overviewBox = document.querySelector(".country-overview-box");
  if (stickyTopPanelEl && overviewBox && overviewBox.parentNode) {
    overviewBox.parentNode.insertBefore(stickyTopPanelEl, overviewBox);
  }

  // Ordre exact de haut en bas : Région -> Ville -> Maps -> Budget -> Filtre (Thème + Sous-thème)
  if (stickyTopPanelEl) {
    stickyTopPanelEl.classList.remove("is-state-selected");

    const statePillsEl = stickyTopPanelEl.querySelector(".state-pills") || document.querySelector(".state-pills");
    const subplacePillsEl =
      stickyTopPanelEl.querySelector(".subplace-pills, #subplace-filter-bar") ||
      document.querySelector(".subplace-pills, #subplace-filter-bar");
    const mapBoxEl = stickyTopPanelEl.querySelector(".sticky-map-box") || document.querySelector(".sticky-map-box");
    const controlsEl =
      stickyTopPanelEl.querySelector(".destination-controls") || document.querySelector(".destination-controls");
    const budgetBar = document.getElementById("budget-filter-bar") || document.querySelector(".budget-pills");
    const themeBar = document.getElementById("theme-filter-bar") || document.querySelector(".theme-pills");

    if (statePillsEl) stickyTopPanelEl.appendChild(statePillsEl);
    if (subplacePillsEl) stickyTopPanelEl.appendChild(subplacePillsEl);
    if (mapBoxEl) stickyTopPanelEl.appendChild(mapBoxEl);

    if (controlsEl) {
      stickyTopPanelEl.appendChild(controlsEl);
      if (budgetBar) controlsEl.appendChild(budgetBar);
      if (themeBar) controlsEl.appendChild(themeBar);
    } else {
      if (budgetBar) stickyTopPanelEl.appendChild(budgetBar);
      if (themeBar) stickyTopPanelEl.appendChild(themeBar);
    }
  }

  let lastScrollY = window.scrollY;
  const handleScrollUpButton = () => {
    const currentY = window.scrollY;
    const isScrollingUp = currentY < lastScrollY && currentY > 60;

    if (stickyNavEl) {
      stickyNavEl.classList.toggle("is-scrolling-up", isScrollingUp);
    }

    lastScrollY = Math.max(0, currentY);
  };

  window.addEventListener("scroll", handleScrollUpButton, { passive: true });

  // 2. Génération dynamique des sections de destination avec Thèmes + Sous-thèmes dépliables
  const dynamicSectionsMount = document.getElementById("destination-dynamic-sections");
  const resolveDestinationData = () => {
    const raw =
      typeof DESTINATION_PAGE_DATA !== "undefined"
        ? DESTINATION_PAGE_DATA
        : typeof POLYNESIE_FRANCAISE_DATA !== "undefined"
          ? POLYNESIE_FRANCAISE_DATA
          : Object.keys(window)
              .filter((k) => /_DATA$/.test(k) && k !== "VISITOR_REGIONS_DATA")
              .map((k) => window[k])
              .find(
                (obj) =>
                  obj &&
                  typeof obj === "object" &&
                  (obj.archipels || obj.regions || obj.states || obj.provinces || obj.zones || obj.departements)
              ) || null;

    if (!raw) return null;

    const groups =
      raw.archipels ||
      raw.regions ||
      raw.states ||
      raw.provinces ||
      raw.zones ||
      raw.departments ||
      raw.departements ||
      [];

    const normalizedGroups = Array.isArray(groups)
      ? groups.map((grp, gIdx) => {
          const items =
            grp.islands ||
            grp.subplaces ||
            grp.cities ||
            grp.villes ||
            grp.places ||
            grp.areas ||
            grp.departments ||
            grp.departements ||
            grp.zones ||
            [];

          const normalizedItems =
            Array.isArray(items) && items.length > 0
              ? items.map((it, iIdx) => ({
                  ...it,
                  id: it.id || `${grp.id || `grp_${gIdx}`}_sub_${iIdx}`,
                  label: it.label || it.name || it.title || `Sous-zone ${iIdx + 1}`,
                  activities: Array.isArray(it.activities) ? it.activities : []
                }))
              : Array.isArray(grp.activities) && grp.activities.length > 0
                ? [
                    {
                      id: `${grp.id || `grp_${gIdx}`}_main`,
                      label: grp.label || grp.title || grp.name || "Général",
                      lat: grp.lat,
                      lng: grp.lng,
                      zoom: grp.zoom,
                      activities: grp.activities
                    }
                  ]
                : [];

          return {
            ...grp,
            id: grp.id || `group_${gIdx}`,
            title: grp.title || grp.label || grp.name || `Zone ${gIdx + 1}`,
            islands: normalizedItems
          };
        })
      : [];

    return {
      ...raw,
      archipels: normalizedGroups
    };
  };

  const destData = resolveDestinationData();

  const pageLabels = destData && destData.labels ? destData.labels : {};

  const GROUP_LABEL = pageLabels.group || "Région / Zone";
  const GROUP_LABEL_LOWER = GROUP_LABEL.toLowerCase();
  const ITEM_LABEL = pageLabels.item || "Sous-zone / Ville";
  const ITEM_LABEL_LOWER = ITEM_LABEL.toLowerCase();
  const ALL_ITEMS_LABEL = pageLabels.allItems || "Toutes les sous-zones";

  const getActivityImportance = (el) => {
    const raw = Number(el?.getAttribute("data-importance"));
    if (Number.isNaN(raw)) return 3;
    return Math.max(1, Math.min(5, raw));
  };

  const renderActivityCardHtml = (act, tax) => {
    const summaryText = act.summary || act.description || "";
    const durationText = act.duration || "";
    const departureText = act.departure || "";
    const transportText = act.transport || "";
    const importanceVal = Math.max(1, Math.min(5, Number(act.importance ?? act.priority) || 3));
    const priceText =
      act.priceLabel || (Number(act.price) === 0 ? "Gratuit" : `~${act.price} €/p`);
    const tagsAttr = tax.tags.join(",");
    const extraTags = tax.tags.filter((t) => t !== tax.theme && t !== tax.subtheme);

    return `
      <label
        class="check-item activity-item"
        ${act.id ? `data-activity-id="${escapeAttr(act.id)}"` : ""}
        data-subplace="${escapeAttr(act.islandId || "")}"
        data-subplace-label="${escapeAttr(act.islandLabel || "")}"
        data-theme="${escapeAttr(tax.theme)}"
        data-subtheme="${escapeAttr(tax.subtheme)}"
        data-tags="${escapeAttr(tagsAttr)}"
        data-importance="${escapeAttr(importanceVal)}"
        data-lat="${escapeAttr(act.lat)}"
        data-lng="${escapeAttr(act.lng)}"
        data-price="${escapeAttr(act.price ?? 0)}"
        data-transport="${escapeAttr(transportText)}"
        data-duration="${escapeAttr(durationText)}"
        data-departure="${escapeAttr(departureText)}"
        data-summary="${escapeAttr(summaryText)}"
      >
        <input type="checkbox">
        <div class="activity-content">
          <span class="activity-title">${escapeAttr(act.title)}</span>
          <div class="activity-details">
            <p class="activity-summary">${escapeAttr(summaryText || "Résumé non renseigné pour cette activité.")}</p>
            <div class="activity-specs">
              ${durationText ? `<span class="activity-spec">⏱️ <strong>Temps :</strong> ${escapeAttr(durationText)}</span>` : ""}
              ${departureText ? `<span class="activity-spec">🚩 <strong>Départ :</strong> ${escapeAttr(departureText)}</span>` : ""}
              ${transportText ? `<span class="activity-spec">🧭 <strong>Accès :</strong> ${escapeAttr(transportText)}</span>` : ""}
              <span class="activity-spec">💶 <strong>Budget :</strong> ${escapeAttr(priceText)}</span>
            </div>
          </div>
          <div class="activity-meta">
            <span class="activity-tag price-tag">${escapeAttr(priceText)}</span>
            <span class="activity-tag subtheme-tag">${escapeAttr(tax.subthemeLabel)}</span>
            ${extraTags.slice(0, 3).map((tg) => `<span class="activity-tag extra-tag">#${escapeAttr(tg)}</span>`).join("")}
            ${durationText ? `<span class="activity-tag duration-tag">⏱️ ${escapeAttr(durationText)}</span>` : ""}
            ${transportText ? `<span class="activity-tag transport-tag">${escapeAttr(transportText)}</span>` : ""}
          </div>
        </div>
      </label>
    `;
  };

  if (dynamicSectionsMount && destData && Array.isArray(destData.archipels)) {
    dynamicSectionsMount.innerHTML = destData.archipels
      .map((arch) => {
        const islandsHtml = (arch.islands || [])
          .map((isl) => {
            const tree = {};
            const seenInIsland = new Set();

            (isl.activities || []).forEach((act, i) => {
              const uniqueKey = act.id || `${isl.id}__${i}__${act.title}`;
              if (seenInIsland.has(uniqueKey)) return;
              seenInIsland.add(uniqueKey);

              const tax = resolveActivityTaxonomy(act);
              if (!tree[tax.theme]) tree[tax.theme] = {};
              if (!tree[tax.theme][tax.subtheme]) tree[tax.theme][tax.subtheme] = [];
              tree[tax.theme][tax.subtheme].push({
                ...act,
                islandId: isl.id,
                islandLabel: isl.label,
                _tax: tax
              });
            });

            const themesHtml = Object.keys(tree)
              .sort((a, b) => {
                const ia = themeOrder.indexOf(a);
                const ib = themeOrder.indexOf(b);
                return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
              })
              .map((tKey) => {
                const subMap = tree[tKey];
                const subKeys = Object.keys(subMap);
                const totalInTheme = subKeys.reduce((acc, sk) => acc + subMap[sk].length, 0);

                const subthemesHtml = subKeys
                  .map((sKey) => {
                    const actsList = subMap[sKey];
                    const itemsHtml = actsList
                      .map((act) => renderActivityCardHtml(act, act._tax))
                      .join("");

                    return `
                      <div class="subtheme-group" data-theme="${escapeAttr(tKey)}" data-subtheme="${escapeAttr(sKey)}">
                        <div class="subtheme-header">
                          <span class="subtheme-title">${escapeAttr(subthemeLabels[sKey] || sKey)}</span>
                          <span class="subtheme-count">${actsList.length}</span>
                        </div>
                        <div class="subtheme-items">
                          ${itemsHtml}
                        </div>
                      </div>
                    `;
                  })
                  .join("");

                return `
                  <div class="theme-group is-expanded" data-theme="${escapeAttr(tKey)}">
                    <button
                      type="button"
                      class="theme-group-toggle"
                      data-theme-toggle="${escapeAttr(tKey)}"
                      aria-expanded="true"
                    >
                      <span class="theme-title">${escapeAttr(themeLabels[tKey] || tKey)}</span>
                      <span class="theme-group-meta">
                        <span class="theme-count-badge">${totalInTheme}</span>
                        <span class="theme-chevron" aria-hidden="true">▾</span>
                      </span>
                    </button>
                    <div class="theme-group-body">
                      ${subthemesHtml}
                    </div>
                  </div>
                `;
              })
              .join("");

            return `
              <div class="subplace-group" data-subplace="${escapeAttr(isl.id)}" data-subplace-label="${escapeAttr(isl.label)}"${typeof isl.lat === "number" ? ` data-lat="${isl.lat}"` : ""}${typeof isl.lng === "number" ? ` data-lng="${isl.lng}"` : ""}${typeof isl.zoom === "number" ? ` data-zoom="${isl.zoom}"` : ""}>
                <h4 class="subplace-heading">${escapeAttr(isl.icon || pageLabels.itemIcon || "📍")} ${escapeAttr(isl.label)}</h4>
                ${themesHtml}
              </div>
            `;
          })
          .join("");

        return `
          <section id="${escapeAttr(arch.id)}" data-lat="${escapeAttr(arch.lat)}" data-lng="${escapeAttr(arch.lng)}" data-zoom="${escapeAttr(arch.zoom || 8)}" data-map-label="${escapeAttr(arch.mapLabel || arch.title)}" hidden>
            <h3>${escapeAttr(arch.title)}</h3>
            <p class="state-intro">${escapeAttr(arch.intro || "")}</p>
            ${islandsHtml}
          </section>
        `;
      })
      .join("");

    dynamicSectionsMount.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const groupEl = btn.closest(".theme-group");
        if (!groupEl) return;
        const expanded = !groupEl.classList.contains("is-expanded");
        groupEl.classList.toggle("is-expanded", expanded);
        btn.setAttribute("aria-expanded", String(expanded));
      });
    });
  }

  let syncMapWithFilters = () => {};
  let updateFilterStatus = () => {};
  let focusActivityOnMap = () => {};
  let syncPanelShortcutsUI = () => {};
  let updateCountrySummaryPercentage = () => {};
  let previewedActivityEl = null;

  const scrollItemIntoMobileComfort = (item) => {
    if (!isMobileViewport() || !item) return;
    const panelHeight = document.querySelector(".sticky-top-panel")?.offsetHeight || 0;
    const targetY = item.getBoundingClientRect().top + window.scrollY - panelHeight - 14;
    window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
  };

  // 3. Sauvegarde, logique à 2 clics & pourcentage dans le résumé de la destination
  const pageKey = "checklist_" + window.location.pathname;
  const ratingsStorageKey = "ratings_5_" + window.location.pathname;
  const activityItems = Array.from(document.querySelectorAll(".activity-item"));
  const checkboxes = Array.from(document.querySelectorAll(".check-item input[type='checkbox']"));

  const readRatingsMap = () => {
    try {
      return JSON.parse(localStorage.getItem(ratingsStorageKey) || "{}");
    } catch (_) {
      return {};
    }
  };

  const getActivityRatingKey = (item, fallbackIndex = 0) => {
    const customId = item.getAttribute("data-custom-id");
    if (customId) return `custom_${customId}`;
    const actId = item.getAttribute("data-activity-id");
    if (actId) return `act_${actId}`;
    const title = normalizeText(item.querySelector(".activity-title")?.textContent || `item_${fallbackIndex}`);
    const lat = item.getAttribute("data-lat") || "";
    const lng = item.getAttribute("data-lng") || "";
    return `item_${fallbackIndex}_${title.slice(0, 28)}_${lat}_${lng}`;
  };

  const computeCountryCompletionPercent = () => {
    const allItems = Array.from(document.querySelectorAll(".activity-item"));
    if (allItems.length === 0) return 0;

    const ratingsMap = readRatingsMap();
    let scoreSum = 0;

    allItems.forEach((item, idx) => {
      const cb = item.querySelector("input[type='checkbox']");
      const isDone = Boolean(cb?.checked);
      const key = getActivityRatingKey(item, idx);
      const stars = Number(ratingsMap[key]) || 0;

      const itemScore = isDone ? 1 : stars > 0 ? (stars / 5) * 0.5 : 0;
      scoreSum += itemScore;
    });

    return Math.round((scoreSum / allItems.length) * 100);
  };

  updateCountrySummaryPercentage = () => {
    const pct = computeCountryCompletionPercent();
    const allItems = Array.from(document.querySelectorAll(".activity-item"));
    const checkedCount = allItems.filter((el) => el.querySelector("input[type='checkbox']")?.checked).length;

    const ratingsMap = readRatingsMap();
    const ratedValues = allItems
      .map((el, idx) => Number(ratingsMap[getActivityRatingKey(el, idx)]) || 0)
      .filter((v) => v > 0);

    const avgStars =
      ratedValues.length > 0
        ? (ratedValues.reduce((acc, v) => acc + v, 0) / ratedValues.length).toFixed(1)
        : null;

    const overviewEl = document.querySelector(".country-overview-box");
    if (overviewEl) {
      let summaryBadge = overviewEl.querySelector(".country-completion-summary");
      if (!summaryBadge) {
        summaryBadge = document.createElement("div");
        summaryBadge.className = "country-completion-summary";
        summaryBadge.innerHTML = `
          <div class="country-completion-header">
            <span class="country-completion-label">Progression du guide</span>
            <strong class="country-completion-value">0%</strong>
          </div>
          <div class="trip-progress-track">
            <div class="trip-progress-fill" style="width: 0%"></div>
          </div>
          <small class="country-completion-meta"></small>
        `;
        overviewEl.prepend(summaryBadge);
      }

      const valEl = summaryBadge.querySelector(".country-completion-value");
      const fillEl = summaryBadge.querySelector(".trip-progress-fill");
      const metaEl = summaryBadge.querySelector(".country-completion-meta");

      if (valEl) valEl.textContent = `${pct}%`;
      if (fillEl) fillEl.style.width = `${pct}%`;
      if (metaEl) {
        const avgPart = avgStars ? ` · ★ ${avgStars}/5 (${ratedValues.length} avis)` : "";
        metaEl.textContent = `${checkedCount}/${allItems.length} faite(s)${avgPart}`;
      }
    }

    document.querySelectorAll("[data-country-pct], #country-completion-pct").forEach((el) => {
      el.textContent = `${pct}%`;
    });
  };

  const persistCheckboxes = () => {
    try {
      localStorage.setItem(pageKey, JSON.stringify(checkboxes.map((cb) => cb.checked)));
    } catch (_) {}
  };

  const syncActivityVisualStates = () => {
    activityItems.forEach((item) => {
      const cb = item.querySelector("input[type='checkbox']");
      const isDone = Boolean(cb?.checked);
      item.classList.toggle("is-done", isDone);
      if (isDone) {
        item.classList.remove("is-preview");
        if (previewedActivityEl === item) {
          previewedActivityEl = null;
        }
      }
    });
  };

  const INTERACTIVE_ITEM_SELECTOR =
    ".delete-custom-poi-btn, .verify-poi-btn, .report-activity-btn, .star-rate-btn, .google-maps-link-btn, .comment-activity-btn, .activity-comments-section";

  if (checkboxes.length > 0) {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(pageKey) || "null");
    } catch (_) {
      saved = null;
    }

    if (Array.isArray(saved)) {
      checkboxes.forEach((box, i) => {
        if (typeof saved[i] === "boolean") {
          box.checked = saved[i];
        }
      });
    }
    syncActivityVisualStates();

    activityItems.forEach((item) => {
      const box = item.querySelector("input[type='checkbox']");
      if (!box) return;

      box.addEventListener("change", (e) => {
        e.preventDefault();
        box.checked = item.classList.contains("is-done");
      });

      item.addEventListener("click", (e) => {
        if (e.target.closest(INTERACTIVE_ITEM_SELECTOR)) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();

        const isCurrentlyDone = Boolean(box.checked);
        const isCurrentlyPreview = item.classList.contains("is-preview");

        if (isCurrentlyDone) {
          box.checked = false;
          item.classList.remove("is-done", "is-preview");
          if (previewedActivityEl === item) previewedActivityEl = null;
          persistCheckboxes();
          syncMapWithFilters();
          updateFilterStatus();
          updateCountrySummaryPercentage();
          return;
        }

        if (!isCurrentlyPreview) {
          activityItems.forEach((other) => {
            if (other !== item) {
              other.classList.remove("is-preview");
            }
          });
          previewedActivityEl = item;
          item.classList.add("is-preview");
          focusActivityOnMap(item);
          scrollItemIntoMobileComfort(item);
        } else {
          item.classList.remove("is-preview");
          if (previewedActivityEl === item) previewedActivityEl = null;
          box.checked = true;
          item.classList.add("is-done");
          persistCheckboxes();
          syncMapWithFilters();
          updateFilterStatus();
          updateCountrySummaryPercentage();
        }
      });
    });
  }

  // 4. Carte interactive Leaflet & filtres destinations
  const realMapEl = document.getElementById("real-map");
  const mapLabelEl = document.getElementById("map-active-place");
  const overviewBoxEl = document.querySelector(".country-overview-box");
  const budgetBarEl = document.getElementById("budget-filter-bar");
  const themeBarEl = document.getElementById("theme-filter-bar");
  const subplaceBarEl = document.getElementById("subplace-filter-bar") || document.querySelector(".subplace-pills");
  const stateBarEl = document.querySelector(".state-pills");
  const budgetButtons = Array.from(document.querySelectorAll("#budget-filter-bar [data-budget]"));
  let themeButtons = Array.from(document.querySelectorAll("#theme-filter-bar [data-theme]"));
  const stateButtons = Array.from(document.querySelectorAll(".state-pills [data-state]"));
  const destinationSections = Array.from(document.querySelectorAll(".container section[id]"));
  const allSections = Array.from(document.querySelectorAll(".container section[id][data-lat][data-lng]"));

  let subthemeBarEl = document.getElementById("subtheme-filter-bar");
  if (themeBarEl && !subthemeBarEl) {
    subthemeBarEl = document.createElement("div");
    subthemeBarEl.id = "subtheme-filter-bar";
    subthemeBarEl.className = "subtheme-pills";
    subthemeBarEl.hidden = true;
    themeBarEl.insertAdjacentElement("afterend", subthemeBarEl);
  }

  if (themeBarEl && themeButtons.length === 0) {
    themeBarEl.innerHTML = `
      <button type="button" class="filter-pill is-active" data-theme="all">✨ Tous les thèmes</button>
      ${Object.entries(TAXONOMY)
        .map(
          ([tKey, tCfg]) =>
            `<button type="button" class="filter-pill" data-theme="${escapeAttr(tKey)}">${escapeAttr(tCfg.label)}</button>`
        )
        .join("")}
    `;
    themeButtons = Array.from(themeBarEl.querySelectorAll("[data-theme]"));
  }

  const enableHorizontalWheelScroll = (barEl) => {
    if (!barEl) return;
    barEl.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          barEl.scrollLeft += e.deltaY;
          e.preventDefault();
        }
      },
      { passive: false }
    );
  };

  enableHorizontalWheelScroll(stateBarEl);
  enableHorizontalWheelScroll(subplaceBarEl);
  enableHorizontalWheelScroll(themeBarEl);
  enableHorizontalWheelScroll(subthemeBarEl);

  let map = null;
  let stateMarkersLayer = null;
  let activityMarkersLayer = null;
  let countryBounds = null;
  let defaultCenter = [23.6345, -102.5528];
  let defaultZoom = 5;
  let isSyncingFromZoom = false;

  const refreshMapSize = (delay = 80) => {
    if (!map) return;
    setTimeout(() => {
      if (map) map.invalidateSize();
    }, delay);
  };

  let isPanelMinimized = false;
  let showMapInPanel = true;
  let activeState = "all";
  let activeSubplace = "all";
  let activeBudget = "all";
  let selectedThemes = new Set();
  let selectedSubthemes = new Set();
  let showPriceInPanel = false;
  let showFiltersInPanel = false;

  if (realMapEl && typeof L !== "undefined") {
    const isPolynesiePage =
      window.location.pathname.includes("polynesie") ||
      document.body.getAttribute("data-place-name")?.toLowerCase().includes("polyn");

    if (isPolynesiePage) {
      defaultCenter = [-17.6797, -149.4068];
      defaultZoom = 6;
    }

    map = L.map("real-map", {
      scrollWheelZoom: false,
      tap: true
    }).setView(defaultCenter, defaultZoom);
    window.map = map;
    window.destinationMap = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 18
    }).addTo(map);

    stateMarkersLayer = L.layerGroup().addTo(map);
    activityMarkersLayer = L.layerGroup().addTo(map);

    const coords = [];

    allSections.forEach((sec) => {
      const lat = Number(sec.getAttribute("data-lat"));
      const lng = Number(sec.getAttribute("data-lng"));
      if (Number.isNaN(lat) || Number.isNaN(lng)) return;
      coords.push([lat, lng]);
    });

    if (coords.length > 1) {
      const bounds = L.latLngBounds(coords);
      if (bounds.isValid()) {
        countryBounds = bounds;
        map.fitBounds(countryBounds, { padding: [20, 20], maxZoom: 6 });
        defaultCenter = bounds.getCenter();
      }
    } else if (coords.length === 1) {
      defaultCenter = coords[0];
      defaultZoom = 6;
      map.setView(defaultCenter, defaultZoom);
    }

    map.on("zoomend", () => {
      if (isSyncingFromZoom || activeState === "all") return;
      isSyncingFromZoom = true;
      syncMapWithFilters({ fromZoom: true });
      isSyncingFromZoom = false;
    });

    refreshMapSize(120);
  }

  if (stickyTopPanelEl && !stickyTopPanelEl.querySelector(".panel-shortcuts-bar")) {
    const mapBoxShortcutEl =
      stickyTopPanelEl.querySelector(".sticky-map-box") || document.querySelector(".sticky-map-box");
    const budgetBarShortcutEl =
      document.getElementById("budget-filter-bar") || document.querySelector(".budget-pills");
    const themeBarShortcutEl =
      document.getElementById("theme-filter-bar") || document.querySelector(".theme-pills");

    const shortcutsBar = document.createElement("div");
    shortcutsBar.className = "panel-shortcuts-bar";
    shortcutsBar.innerHTML = `
      <div class="panel-shortcuts-group">
        <button type="button" class="panel-shortcut-btn" data-shortcut="map">🗺️ Carte</button>
        <button type="button" class="panel-shortcut-btn" data-shortcut="price">💶 Prix</button>
        <button type="button" class="panel-shortcut-btn" data-shortcut="filters">🏷️ Filtres</button>
      </div>
      <button type="button" class="panel-collapse-btn" id="toggle-full-panel-btn" hidden>
        ⬆ Réduire
      </button>
    `;

    if (mapBoxShortcutEl && mapBoxShortcutEl.parentNode === stickyTopPanelEl) {
      stickyTopPanelEl.insertBefore(shortcutsBar, mapBoxShortcutEl);
    } else {
      stickyTopPanelEl.prepend(shortcutsBar);
    }

    const mapShortcutBtn = shortcutsBar.querySelector('[data-shortcut="map"]');
    const priceShortcutBtn = shortcutsBar.querySelector('[data-shortcut="price"]');
    const filtersShortcutBtn = shortcutsBar.querySelector('[data-shortcut="filters"]');
    const collapsePanelBtn = document.getElementById("toggle-full-panel-btn");

    syncPanelShortcutsUI = () => {
      const hasSelectedPlace = activeState !== "all";

      if (collapsePanelBtn) {
        collapsePanelBtn.hidden = !hasSelectedPlace;
        collapsePanelBtn.textContent = isPanelMinimized ? "⬇ Déplier" : "⬆ Réduire";
      }

      stickyTopPanelEl.classList.toggle("is-panel-minimized", hasSelectedPlace && isPanelMinimized);

      const hideDetails = hasSelectedPlace && isPanelMinimized;

      if (mapBoxShortcutEl) {
        const shouldShowMap = !hideDetails && showMapInPanel;
        mapBoxShortcutEl.hidden = !shouldShowMap;
        mapBoxShortcutEl.classList.toggle("is-collapsed", !shouldShowMap);
        if (mapShortcutBtn) {
          mapShortcutBtn.classList.toggle("is-active", showMapInPanel && !hideDetails);
        }
        if (shouldShowMap) {
          refreshMapSize(100);
        }
      }

      if (budgetBarShortcutEl) {
        const shouldShowPrice = !hideDetails && hasSelectedPlace && showPriceInPanel;
        budgetBarShortcutEl.hidden = !shouldShowPrice;
        if (priceShortcutBtn) {
          const hasBudget = activeBudget !== "all";
          priceShortcutBtn.classList.toggle("is-active", shouldShowPrice || hasBudget);
        }
      }

      if (themeBarShortcutEl) {
        const shouldShowFilters = !hideDetails && hasSelectedPlace && showFiltersInPanel;
        themeBarShortcutEl.hidden = !shouldShowFilters;
        if (subthemeBarEl) {
          const shouldShowSubs = shouldShowFilters && selectedThemes.size > 0;
          subthemeBarEl.hidden = !shouldShowSubs;
        }
        if (filtersShortcutBtn) {
          const hasFilter = selectedThemes.size > 0 || selectedSubthemes.size > 0;
          filtersShortcutBtn.classList.toggle("is-active", shouldShowFilters || hasFilter);
        }
      }
    };

    mapShortcutBtn?.addEventListener("click", () => {
      isPanelMinimized = false;
      showMapInPanel = !showMapInPanel;
      syncPanelShortcutsUI();
    });

    priceShortcutBtn?.addEventListener("click", () => {
      isPanelMinimized = false;
      showPriceInPanel = !showPriceInPanel;
      syncPanelShortcutsUI();
    });

    filtersShortcutBtn?.addEventListener("click", () => {
      isPanelMinimized = false;
      showFiltersInPanel = !showFiltersInPanel;
      syncPanelShortcutsUI();
    });

    collapsePanelBtn?.addEventListener("click", () => {
      isPanelMinimized = !isPanelMinimized;
      syncPanelShortcutsUI();
    });
  }

  // Géolocalisation en direct sur la carte
  let userLocationMarker = null;
  let userAccuracyCircle = null;

  const getDistanceKm = (lat1, lon1, lat2, lon2) => {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const findNearestActivity = (lat, lng) => {
    let best = null;
    document.querySelectorAll(".activity-item[data-lat][data-lng]").forEach((item) => {
      const aLat = Number(item.getAttribute("data-lat"));
      const aLng = Number(item.getAttribute("data-lng"));
      if (Number.isNaN(aLat) || Number.isNaN(aLng)) return;
      const dist = getDistanceKm(lat, lng, aLat, aLng);
      const title = item.querySelector(".activity-title")?.textContent?.trim() || "Activité";
      if (!best || dist < best.dist) {
        best = { item, title, dist };
      }
    });
    return best;
  };

  const locateUserOnMap = () => {
    if (!map || typeof L === "undefined") return;
    if (!("geolocation" in navigator)) {
      if (mapLabelEl) mapLabelEl.textContent = "Géolocalisation non supportée sur cet appareil.";
      return;
    }

    if (mapLabelEl) mapLabelEl.textContent = "📡 Recherche de ta position...";

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng, accuracy } = pos.coords;

        if (userLocationMarker) map.removeLayer(userLocationMarker);
        if (userAccuracyCircle) map.removeLayer(userAccuracyCircle);

        userAccuracyCircle = L.circle([lat, lng], {
          radius: Math.min(accuracy || 50, 2000),
          color: "#0284c7",
          fillColor: "#38bdf8",
          fillOpacity: 0.18,
          weight: 1.5
        }).addTo(map);

        userLocationMarker = L.circleMarker([lat, lng], {
          radius: 8,
          fillColor: "#2563eb",
          color: "#ffffff",
          weight: 3,
          opacity: 1,
          fillOpacity: 1
        })
          .bindTooltip("📍 Tu es ici", { direction: "top" })
          .addTo(map);

        const nearest = findNearestActivity(lat, lng);
        const nearestText = nearest
          ? ` · Plus proche : ${nearest.title} (${nearest.dist.toFixed(1)} km)`
          : "";

        if (mapLabelEl) {
          mapLabelEl.textContent = `📍 Position trouvée${nearestText}`;
        }

        isPanelMinimized = false;
        showMapInPanel = true;
        syncPanelShortcutsUI();
        map.flyTo([lat, lng], 13, { duration: 0.6 });
        refreshMapSize(80);
      },
      (err) => {
        const msg =
          err.code === 1
            ? "Permission GPS refusée dans le navigateur."
            : "Impossible de récupérer ta position pour le moment.";
        if (mapLabelEl) mapLabelEl.textContent = `⚠️ ${msg}`;
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 15000 }
    );
  };

  const shortcutsGroupForGeo = document.querySelector(".panel-shortcuts-group");
  if (shortcutsGroupForGeo && !document.getElementById("locate-me-btn")) {
    const geoBtn = document.createElement("button");
    geoBtn.type = "button";
    geoBtn.id = "locate-me-btn";
    geoBtn.className = "panel-shortcut-btn";
    geoBtn.textContent = "🎯 Ma position";
    geoBtn.title = "Centrer la carte sur ta position actuelle";
    geoBtn.addEventListener("click", locateUserOnMap);
    shortcutsGroupForGeo.appendChild(geoBtn);
  }

  let resizeTimer = null;
  const handleViewportResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (map) map.invalidateSize();
    }, 160);
  };
  window.addEventListener("resize", handleViewportResize, { passive: true });
  window.addEventListener("orientationchange", handleViewportResize, { passive: true });

  focusActivityOnMap = (item) => {
    if (!map || !item) return;
    const lat = Number(item.getAttribute("data-lat"));
    const lng = Number(item.getAttribute("data-lng"));
    const title = item.querySelector(".activity-title")?.textContent?.trim() || "Activité";

    syncMapWithFilters();

    if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
      const targetZoom = Math.max(map.getZoom() || 11, isTabletOrMobileViewport() ? 12 : 13);
      map.flyTo([lat, lng], targetZoom, { duration: 0.55 });
      if (mapLabelEl) {
        mapLabelEl.textContent = `Aperçu : ${title} (2e clic pour valider)`;
      }
      refreshMapSize(70);
    }
  };

  const mapBox = document.querySelector(".sticky-map-box");
  if (mapBox && mapLabelEl && !mapBox.querySelector(".map-header-bar")) {
    const headerBar = document.createElement("div");
    headerBar.className = "map-header-bar";
    mapLabelEl.parentNode.insertBefore(headerBar, mapLabelEl);
    headerBar.appendChild(mapLabelEl);

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "map-toggle-btn";
    toggleBtn.textContent = "Masquer la carte";
    toggleBtn.addEventListener("click", () => {
      const collapsed = mapBox.classList.toggle("is-collapsed");
      toggleBtn.textContent = collapsed ? "Afficher la carte" : "Masquer la carte";
      if (!collapsed && map) {
        refreshMapSize(260);
      }
    });
    headerBar.appendChild(toggleBtn);
  }

  const getSubplaceId = (el) =>
    el.getAttribute("data-subplace") ||
    el.getAttribute("data-island") ||
    el.getAttribute("data-city") ||
    el.getAttribute("data-zone") ||
    "";

  const matchesSubplace = (itemSubplaceId) => {
    if (activeSubplace === "all") return true;
    return (itemSubplaceId || "") === activeSubplace;
  };

  const matchesBudget = (price) => {
    if (activeBudget === "all") return true;
    if (activeBudget === "free") return price === 0;
    if (activeBudget === "50") return price <= 50;
    if (activeBudget === "100") return price <= 100;
    return true;
  };

  const itemMatchesSelectedThemes = (itemEl) => {
    if (selectedThemes.size === 0) return true;
    const theme = itemEl.getAttribute("data-theme") || "aventure";
    const tags = (itemEl.getAttribute("data-tags") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    return Array.from(selectedThemes).some((tKey) => theme === tKey || tags.includes(tKey));
  };

  const matchesThemeAndSubtheme = (itemEl) => {
    if (!itemMatchesSelectedThemes(itemEl)) return false;

    if (selectedSubthemes.size > 0) {
      const subtheme = itemEl.getAttribute("data-subtheme") || "";
      const tags = (itemEl.getAttribute("data-tags") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      return Array.from(selectedSubthemes).some((sKey) => subtheme === sKey || tags.includes(sKey));
    }

    return true;
  };

  const movePillSmoothlyToLeft = (barEl, pillEl) => {
    if (!barEl || !pillEl) return;

    const scrollNow = () => {
      const barRect = barEl.getBoundingClientRect();
      const pillRect = pillEl.getBoundingClientRect();
      const offsetFromBarLeft = pillRect.left - barRect.left;
      const targetScrollLeft = Math.max(0, barEl.scrollLeft + offsetFromBarLeft - 4);

      barEl.scrollTo({
        left: targetScrollLeft,
        behavior: "smooth"
      });
    };

    requestAnimationFrame(() => {
      scrollNow();
      setTimeout(scrollNow, 60);
    });
  };

  const renderSubthemePillsForActiveTheme = (sectionEl = null) => {
    if (!subthemeBarEl) return;

    const activeThemeKeys = Array.from(selectedThemes).filter((tKey) => Boolean(TAXONOMY[tKey]));
    if (activeThemeKeys.length === 0) {
      subthemeBarEl.hidden = true;
      subthemeBarEl.innerHTML = "";
      return;
    }

    const combinedSubs = [];
    const seenSubKeys = new Set();
    activeThemeKeys.forEach((tKey) => {
      const subsObj = TAXONOMY[tKey].subthemes || {};
      Object.entries(subsObj).forEach(([sKey, sCfg]) => {
        if (!seenSubKeys.has(sKey)) {
          seenSubKeys.add(sKey);
          combinedSubs.push({ sKey, sCfg, parentTheme: tKey });
        }
      });
    });

    const scopeItems = sectionEl
      ? Array.from(sectionEl.querySelectorAll(".activity-item"))
      : [];

    const countForSub = (sKey) =>
      scopeItems.filter((item) => {
        const subId = getSubplaceId(item);
        const rawPrice = Number(item.getAttribute("data-price"));
        const price = Number.isNaN(rawPrice) ? 0 : rawPrice;
        if (!matchesSubplace(subId) || !matchesBudget(price)) return false;
        if (!itemMatchesSelectedThemes(item)) return false;
        const itemSub = item.getAttribute("data-subtheme") || "";
        const itemTags = (item.getAttribute("data-tags") || "").split(",").filter(Boolean);
        return itemSub === sKey || itemTags.includes(sKey);
      }).length;

    const allSubsSelected = selectedSubthemes.size === 0;
    subthemeBarEl.hidden = !showFiltersInPanel || isPanelMinimized;
    subthemeBarEl.innerHTML = `
      <button
        type="button"
        class="filter-pill subtheme-pill ${allSubsSelected ? "is-active" : ""}"
        data-subtheme="all"
      >
        Tous les sous-thèmes
      </button>
      ${combinedSubs
        .map(({ sKey, sCfg }) => {
          const cnt = countForSub(sKey);
          const isSubActive = selectedSubthemes.has(sKey);
          return `
            <button
              type="button"
              class="filter-pill subtheme-pill ${isSubActive ? "is-active" : ""}"
              data-subtheme="${escapeAttr(sKey)}"
            >
              <span>${escapeAttr(sCfg.label)}</span>
              <span class="pill-count">${cnt}</span>
            </button>
          `;
        })
        .join("")}
    `;

    subthemeBarEl.querySelectorAll("[data-subtheme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const clickedSub = btn.getAttribute("data-subtheme") || "all";
        if (clickedSub === "all") {
          selectedSubthemes.clear();
        } else if (selectedSubthemes.has(clickedSub)) {
          selectedSubthemes.delete(clickedSub);
        } else {
          selectedSubthemes.add(clickedSub);
        }
        applyDestinationFilters();
        if (selectedSubthemes.has(clickedSub)) {
          const updatedBtn = subthemeBarEl.querySelector(`[data-subtheme="${clickedSub}"]`);
          movePillSmoothlyToLeft(subthemeBarEl, updatedBtn);
        }
      });
    });

    hideEmptySubthemes();
  };

  syncMapWithFilters = (options = {}) => {
    const { fromZoom = false } = options;
    if (!map || typeof L === "undefined") return;

    stateMarkersLayer.clearLayers();
    activityMarkersLayer.clearLayers();

    allSections.forEach((sec) => {
      if (activeState !== "all" && sec.id === activeState) return;

      const lat = Number(sec.getAttribute("data-lat"));
      const lng = Number(sec.getAttribute("data-lng"));
      if (Number.isNaN(lat) || Number.isNaN(lng)) return;

      const isVisited = sec.getAttribute("data-state-visited") === "true";
      const label = sec.getAttribute("data-map-label") || sec.querySelector("h3")?.textContent?.trim() || sec.id;
      const isOverview = activeState === "all";

      const pointMarker = L.circleMarker([lat, lng], {
        radius: isOverview
          ? isTabletOrMobileViewport() ? 8 : 7
          : isTabletOrMobileViewport() ? 7 : 6,
        fillColor: isVisited ? "#16a34a" : "#0f766e",
        color: "#ffffff",
        weight: 2,
        opacity: isOverview ? 1 : 0.78,
        fillOpacity: isOverview ? 0.95 : 0.65
      })
        .bindTooltip(`${label} (cliquer pour afficher les ${ITEM_LABEL_LOWER}s et activités)`, { direction: "top" })
        .addTo(stateMarkersLayer);

      pointMarker.on("click", () => {
        activeState = sec.id;
        activeSubplace = "all";
        isPanelMinimized = false;
        applyDestinationFilters({ scrollStateToStart: true, scrollSubplaceToStart: true });
      });
    });

    if (activeState === "all") {
      if (mapLabelEl) {
        mapLabelEl.textContent = `Lieu : Vue d'ensemble (clique sur un(e) ${GROUP_LABEL_LOWER} ou un point)`;
      }

      if (!fromZoom) {
        if (countryBounds && countryBounds.isValid()) {
          map.fitBounds(countryBounds, { padding: [20, 20], maxZoom: 6 });
        } else {
          map.setView(defaultCenter, defaultZoom);
        }
      }

      refreshMapSize(60);
      return;
    }

    const selectedSection = document.getElementById(activeState);
    if (!selectedSection) return;

    const allSubplacesInSec = Array.from(
      selectedSection.querySelectorAll(".subplace-group[data-subplace], .island-subgroup[data-island]")
    );

    const activeSubplaceEl =
      activeSubplace !== "all"
        ? selectedSection.querySelector(
            `.subplace-group[data-subplace="${activeSubplace}"], .island-subgroup[data-island="${activeSubplace}"]`
          )
        : null;

    const activeSubplaceLabel =
      activeSubplace !== "all"
        ? activeSubplaceEl?.getAttribute("data-subplace-label") ||
          activeSubplaceEl
            ?.querySelector(".subplace-heading, .island-heading")
            ?.textContent?.replace(/^🏝️\s*|^📍\s*/, "")
            .trim() ||
          activeSubplace
        : null;

    const secLabel =
      selectedSection.getAttribute("data-map-label") ||
      selectedSection.querySelector("h3")?.textContent?.trim() ||
      activeState;

    const currentZoom = map.getZoom() || defaultZoom;
    const minImportanceForZoom =
      currentZoom <= 7 ? 4 : currentZoom <= 10 ? 3 : currentZoom <= 11 ? 2 : 1;

    const visibleActivitiesAll = Array.from(
      selectedSection.querySelectorAll(".activity-item[data-price][data-lat][data-lng]")
    ).filter((item) => !item.hidden);

    const hasActiveUserFilter =
      activeBudget !== "all" || selectedThemes.size > 0 || selectedSubthemes.size > 0;
    const isZoomedIn = currentZoom >= 12 || activeSubplace !== "all";
    const shouldFilterByZoomAndImportance =
      !isZoomedIn && !hasActiveUserFilter && visibleActivitiesAll.length > 8;

    let visibleActivities = visibleActivitiesAll;

    if (shouldFilterByZoomAndImportance) {
      const filteredByImp = visibleActivitiesAll.filter((item) => {
        const isChecked = Boolean(item.querySelector("input[type='checkbox']")?.checked);
        const isPreview = item.classList.contains("is-preview") && !isChecked;
        if (isChecked || isPreview) return true;
        return getActivityImportance(item) >= minImportanceForZoom;
      });

      const minQuota = Math.min(5, visibleActivitiesAll.length);
      if (filteredByImp.length >= minQuota) {
        visibleActivities = filteredByImp;
      } else {
        visibleActivities = [...visibleActivitiesAll]
          .sort((a, b) => getActivityImportance(b) - getActivityImportance(a))
          .slice(0, minQuota);
      }
    }

    if (mapLabelEl) {
      const zoomHint = shouldFilterByZoomAndImportance
        ? ` · Priorité ≥ ${minImportanceForZoom}/5 (${visibleActivities.length}/${visibleActivitiesAll.length})`
        : "";
      mapLabelEl.textContent = activeSubplaceLabel
        ? `Lieu : ${secLabel} — ${activeSubplaceLabel}${zoomHint}`
        : `Lieu : ${secLabel} — ${ALL_ITEMS_LABEL}${zoomHint}`;
    }

    const allCoordsToFit = [];

    allSubplacesInSec.forEach((sub) => {
      const subId = getSubplaceId(sub);
      const subLat = Number(sub.getAttribute("data-lat"));
      const subLng = Number(sub.getAttribute("data-lng"));
      if (Number.isNaN(subLat) || Number.isNaN(subLng)) return;

      const subLabel =
        sub.getAttribute("data-subplace-label") ||
        sub
          .querySelector(".subplace-heading, .island-heading")
          ?.textContent?.replace(/^🏝️\s*|^📍\s*/, "")
          .trim() ||
        subId;

      if (activeSubplace === "all") {
        allCoordsToFit.push([subLat, subLng]);
      }

      const isCurrentSub = activeSubplace !== "all" && subId === activeSubplace;
      if (isCurrentSub) return;

      const islandMarker = L.circleMarker([subLat, subLng], {
        radius: isTabletOrMobileViewport() ? 8 : 7,
        fillColor: "#0284c7",
        color: "#ffffff",
        weight: 2,
        opacity: activeSubplace === "all" ? 1 : 0.85,
        fillOpacity: activeSubplace === "all" ? 0.95 : 0.72
      })
        .bindTooltip(`${subLabel} (cliquer pour afficher ses activités)`, { direction: "top" })
        .addTo(stateMarkersLayer);

      islandMarker.on("click", () => {
        activeSubplace = subId;
        applyDestinationFilters({ scrollSubplaceToStart: true });
      });
    });

    const actCoords = [];
    let hasFocusedPreview = false;

    visibleActivities.forEach((item) => {
      const lat = Number(item.getAttribute("data-lat"));
      const lng = Number(item.getAttribute("data-lng"));
      if (Number.isNaN(lat) || Number.isNaN(lng)) return;

      const title = item.querySelector(".activity-title")?.textContent?.trim() || "Activité";
      const priceTag = item.querySelector(".price-tag")?.textContent?.trim() || "";
      const subtheme = item.getAttribute("data-subtheme") || "";
      const theme = item.getAttribute("data-theme") || "aventure";
      const icon = themeIcons[subtheme] || themeIcons[theme] || "📍";
      const imp = getActivityImportance(item);
      const isChecked = Boolean(item.querySelector("input[type='checkbox']")?.checked);
      const isPreview = item.classList.contains("is-preview") && !isChecked;

      if (isPreview) hasFocusedPreview = true;

      actCoords.push([lat, lng]);
      allCoordsToFit.push([lat, lng]);

      const stateClass = isChecked ? "is-done" : isPreview ? "is-preview" : "";
      const pinSize = imp >= 4 ? 34 : imp <= 2 ? 26 : 30;
      const divIcon = L.divIcon({
        className: "",
        html: `<div class="theme-pin-marker ${stateClass}" style="width:${pinSize}px;height:${pinSize}px;">${icon}</div>`,
        iconSize: [pinSize, pinSize],
        iconAnchor: [pinSize / 2, pinSize / 2]
      });

      const marker = L.marker([lat, lng], {
        icon: divIcon,
        zIndexOffset: imp * 200 + (isPreview ? 1000 : 0)
      })
        .bindTooltip(`${icon} ${title}${priceTag ? ` (${priceTag})` : ""}`, { direction: "top" })
        .addTo(activityMarkersLayer);

      marker.on("click", () => {
        item.click();
        const panelHeight = document.querySelector(".sticky-top-panel")?.offsetHeight || 0;
        const yOffset = panelHeight + (isMobileViewport() ? 16 : 24);
        const targetY = item.getBoundingClientRect().top + window.scrollY - yOffset;
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      });
    });

    if (!fromZoom && !hasFocusedPreview) {
      if (activeSubplace !== "all" && activeSubplaceEl) {
        const subLat = Number(activeSubplaceEl.getAttribute("data-lat"));
        const subLng = Number(activeSubplaceEl.getAttribute("data-lng"));
        const subZoom = Number(activeSubplaceEl.getAttribute("data-zoom")) || 11;

        if (actCoords.length > 1) {
          map.fitBounds(L.latLngBounds(actCoords), { padding: [24, 24], maxZoom: 13 });
        } else if (actCoords.length === 1) {
          map.setView(actCoords[0], subZoom);
        } else if (!Number.isNaN(subLat) && !Number.isNaN(subLng)) {
          L.circleMarker([subLat, subLng], {
            radius: 8,
            fillColor: "#0f766e",
            color: "#ffffff",
            weight: 2,
            opacity: 1,
            fillOpacity: 0.95
          })
            .bindTooltip(`${activeSubplaceLabel || activeSubplace}`, { direction: "top" })
            .addTo(activityMarkersLayer);

          map.setView([subLat, subLng], subZoom);
        }
      } else if (allCoordsToFit.length > 1) {
        map.fitBounds(L.latLngBounds(allCoordsToFit), { padding: [24, 24], maxZoom: 10 });
      } else if (allCoordsToFit.length === 1) {
        const secZoom = Number(selectedSection.getAttribute("data-zoom")) || 8;
        map.setView(allCoordsToFit[0], secZoom);
      } else {
        const secLat = Number(selectedSection.getAttribute("data-lat"));
        const secLng = Number(selectedSection.getAttribute("data-lng"));
        const secZoom = Number(selectedSection.getAttribute("data-zoom")) || 8;
        if (!Number.isNaN(secLat) && !Number.isNaN(secLng)) {
          map.setView([secLat, secLng], secZoom);
        }
      }
    }

    refreshMapSize(60);
  };

  let applyDestinationFilters = () => {};

  const renderSubplacePillsForSection = (sectionEl) => {
    if (!subplaceBarEl) return;

    if (!sectionEl) {
      subplaceBarEl.hidden = true;
      subplaceBarEl.innerHTML = "";
      return;
    }

    const subgroups = Array.from(
      sectionEl.querySelectorAll(".subplace-group[data-subplace], .island-subgroup[data-island]")
    );
    if (subgroups.length === 0) {
      subplaceBarEl.hidden = true;
      subplaceBarEl.innerHTML = "";
      return;
    }

    const allLabel = subplaceBarEl.getAttribute("data-all-label") || ALL_ITEMS_LABEL;

    const places = subgroups.map((sub) => {
      const id = getSubplaceId(sub);
      const label =
        sub.getAttribute("data-subplace-label") ||
        sub
          .querySelector(".subplace-heading, .island-heading")
          ?.textContent?.replace(/^🏝️\s*|^📍\s*/, "")
          .trim() ||
        id;
      return { id, label };
    });

    subplaceBarEl.hidden = false;
    subplaceBarEl.innerHTML = `
      <button type="button" class="filter-pill ${activeSubplace === "all" ? "is-active" : ""}" data-subplace="all">
        ${escapeAttr(allLabel)}
      </button>
      ${places
        .map(
          (p) => `
            <button type="button" class="filter-pill ${activeSubplace === p.id ? "is-active" : ""}" data-subplace="${escapeAttr(p.id)}">
              ${escapeAttr(p.label)}
            </button>
          `
        )
        .join("")}
    `;

    subplaceBarEl.querySelectorAll("[data-subplace]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSubplace = btn.getAttribute("data-subplace") || "all";
        applyDestinationFilters({ scrollSubplaceToStart: true });
        const updatedBtn = subplaceBarEl.querySelector(`[data-subplace="${activeSubplace}"]`);
        if (activeSubplace !== "all") {
          movePillSmoothlyToLeft(subplaceBarEl, updatedBtn);
        }
      });
    });
  };

  const stickyPanel = document.querySelector(".sticky-top-panel");
  if (stickyPanel && !document.querySelector(".filter-status-bar")) {
    const statusBar = document.createElement("div");
    statusBar.className = "filter-status-bar";
    statusBar.innerHTML = `
      <span class="filter-status-count"></span>
      <button type="button" class="reset-filters-btn" hidden>✕ Réinitialiser les filtres</button>
    `;
    stickyPanel.insertAdjacentElement("afterend", statusBar);

    const countEl = statusBar.querySelector(".filter-status-count");
    const resetBtn = statusBar.querySelector(".reset-filters-btn");

    updateFilterStatus = () => {
      if (activeState === "all") {
        statusBar.hidden = true;
        return;
      }
      statusBar.hidden = false;

      const visibleItems = Array.from(document.querySelectorAll(".activity-item"))
        .filter((el) => !el.hidden && !el.closest("[hidden]"));
      const checkedCount = visibleItems.filter((el) => el.querySelector("input[type='checkbox']")?.checked).length;

      const themeNames = Array.from(selectedThemes).map(
        (tKey) => TAXONOMY[tKey]?.label || tKey
      );
      const subNames = Array.from(selectedSubthemes).map(
        (sKey) => subthemeLabels[sKey] || sKey
      );

      const themeBadge =
        themeNames.length > 0
          ? ` · <strong>${escapeAttr(themeNames.join(", "))}</strong>`
          : "";
      const subBadge =
        subNames.length > 0
          ? ` › <strong>${escapeAttr(subNames.join(", "))}</strong>`
          : "";

      countEl.innerHTML = `<strong>${visibleItems.length}</strong> activité${visibleItems.length > 1 ? "s" : ""} affichée${visibleItems.length > 1 ? "s" : ""} · <strong>${checkedCount}</strong> faite${checkedCount > 1 ? "s" : ""}${themeBadge}${subBadge}`;

      const hasSubFilter =
        activeSubplace !== "all" ||
        activeBudget !== "all" ||
        selectedThemes.size > 0 ||
        selectedSubthemes.size > 0;
      resetBtn.hidden = !hasSubFilter;
    };

    resetBtn.addEventListener("click", () => {
      activeSubplace = "all";
      activeBudget = "all";
      selectedThemes.clear();
      selectedSubthemes.clear();
      applyDestinationFilters({ scrollSubplaceToStart: true });
    });
  }

  if (stateButtons.length > 0 && destinationSections.length > 0) {
    const filterStorageKey = "dest_filters_" + window.location.pathname;
    let savedFilters = {};
    try {
      savedFilters = JSON.parse(localStorage.getItem(filterStorageKey) || "{}");
    } catch (_) {
      savedFilters = {};
    }

    const validBudgets = new Set(["all", "free", "50", "100"]);
    const validThemeKeys = new Set(Object.keys(TAXONOMY));
    const validSubthemeKeys = new Set(
      Object.values(TAXONOMY).flatMap((tCfg) => Object.keys(tCfg.subthemes || {}))
    );

    activeState = "all";
    activeSubplace = "all";
    activeBudget = validBudgets.has(savedFilters.budget) ? savedFilters.budget : "all";

    const initialThemes = Array.isArray(savedFilters.themes)
      ? savedFilters.themes
      : savedFilters.theme && savedFilters.theme !== "all"
        ? [savedFilters.theme]
        : [];
    selectedThemes = new Set(initialThemes.filter((t) => validThemeKeys.has(t)));

    const initialSubthemes = Array.isArray(savedFilters.subthemes)
      ? savedFilters.subthemes
      : savedFilters.subtheme && savedFilters.subtheme !== "all"
        ? [savedFilters.subtheme]
        : [];
    selectedSubthemes = new Set(
      initialSubthemes.filter((s) => validSubthemeKeys.has(s) && selectedThemes.size > 0)
    );

    applyDestinationFilters = (options = {}) => {
      const { scrollStateToStart = false, scrollSubplaceToStart = false } = options;
      const hasSelectedPlace = activeState !== "all";
      const currentSection = hasSelectedPlace ? document.getElementById(activeState) : null;

      if (stickyTopPanelEl) {
        stickyTopPanelEl.classList.toggle("is-state-selected", hasSelectedPlace);
      }

      try {
        localStorage.setItem(
          filterStorageKey,
          JSON.stringify({
            state: activeState,
            subplace: activeSubplace,
            budget: activeBudget,
            themes: Array.from(selectedThemes),
            subthemes: Array.from(selectedSubthemes)
          })
        );
      } catch (_) {}

      if (overviewBoxEl) overviewBoxEl.hidden = hasSelectedPlace;
      if (budgetBarEl) budgetBarEl.hidden = !hasSelectedPlace || !showPriceInPanel || isPanelMinimized;
      if (themeBarEl) themeBarEl.hidden = !hasSelectedPlace || !showFiltersInPanel || isPanelMinimized;

      renderSubplacePillsForSection(currentSection);
      renderSubthemePillsForActiveTheme(currentSection);

      destinationSections.forEach((sec) => {
        const stateMatch = hasSelectedPlace && sec.id === activeState;
        sec.hidden = !stateMatch;

        if (!stateMatch) return;

        const itemsInSec = Array.from(sec.querySelectorAll(".activity-item[data-price]"));
        itemsInSec.forEach((item) => {
          const rawPrice = Number(item.getAttribute("data-price"));
          const price = Number.isNaN(rawPrice) ? 0 : rawPrice;
          const subplaceId = getSubplaceId(item);
          item.hidden = !(
            matchesSubplace(subplaceId) &&
            matchesBudget(price) &&
            matchesThemeAndSubtheme(item)
          );
        });

        sec.querySelectorAll(".subtheme-group").forEach((subGroup) => {
          const hasVisibleInSubGroup = Array.from(
            subGroup.querySelectorAll(".activity-item[data-price]")
          ).some((el) => !el.hidden);
          subGroup.hidden = !hasVisibleInSubGroup;
          subGroup.classList.toggle("is-empty", !hasVisibleInSubGroup);
        });

        sec.querySelectorAll(".theme-group").forEach((group) => {
          const visibleActsInGroup = Array.from(
            group.querySelectorAll(".activity-item[data-price]")
          ).filter((el) => !el.hidden);
          const isEmpty = visibleActsInGroup.length === 0;
          group.hidden = isEmpty;
          group.classList.toggle("is-empty", isEmpty);

          const countBadge = group.querySelector(".theme-count-badge");
          if (countBadge) {
            countBadge.textContent = String(visibleActsInGroup.length);
          }

          if (selectedThemes.size > 0 || selectedSubthemes.size > 0) {
            group.classList.add("is-expanded");
            group.querySelector("[data-theme-toggle]")?.setAttribute("aria-expanded", "true");
          }
        });

        sec.querySelectorAll(".subplace-group, .island-subgroup").forEach((sub) => {
          const hasVisibleInSub = Array.from(sub.querySelectorAll(".activity-item[data-price]")).some(
            (el) => !el.hidden
          );
          sub.hidden = !hasVisibleInSub;
        });
      });

      stateButtons.forEach((btn) => {
        const isAct = btn.getAttribute("data-state") === activeState;
        btn.classList.toggle("is-active", isAct);
      });

      budgetButtons.forEach((btn) => {
        btn.classList.toggle("is-active", btn.getAttribute("data-budget") === activeBudget);
      });

      themeButtons.forEach((btn) => {
        const tVal = btn.getAttribute("data-theme");
        const isActive = tVal === "all" ? selectedThemes.size === 0 : selectedThemes.has(tVal);
        btn.classList.toggle("is-active", isActive);
      });

      if (scrollStateToStart && activeState !== "all") {
        const activeStateBtn = stateBarEl?.querySelector(`[data-state="${activeState}"]`);
        movePillSmoothlyToLeft(stateBarEl, activeStateBtn);
      }

      if (scrollSubplaceToStart && activeSubplace !== "all") {
        const activeSubBtn = subplaceBarEl?.querySelector(`[data-subplace="${activeSubplace}"]`);
        movePillSmoothlyToLeft(subplaceBarEl, activeSubBtn);
      }

      hideEmptySubthemes();
      syncPanelShortcutsUI();
      syncMapWithFilters();
      updateFilterStatus();
      updateCountrySummaryPercentage();
      if (map) {
        requestAnimationFrame(() => map.invalidateSize());
      }
    };

    stateButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const clicked = btn.getAttribute("data-state") || "all";
        activeState = clicked === activeState && clicked !== "all" ? "all" : clicked;
        activeSubplace = "all";
        isPanelMinimized = false;
        applyDestinationFilters({ scrollStateToStart: true, scrollSubplaceToStart: true });
      });
    });

    budgetButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeBudget = btn.getAttribute("data-budget") || "all";
        applyDestinationFilters();
      });
    });

    themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const clickedTheme = btn.getAttribute("data-theme") || "all";
        if (clickedTheme === "all") {
          selectedThemes.clear();
          selectedSubthemes.clear();
        } else if (selectedThemes.has(clickedTheme)) {
          selectedThemes.delete(clickedTheme);
          const removedSubs = Object.keys(TAXONOMY[clickedTheme]?.subthemes || {});
          removedSubs.forEach((sk) => {
            const stillInOtherTheme = Array.from(selectedThemes).some(
              (otherT) => Boolean(TAXONOMY[otherT]?.subthemes?.[sk])
            );
            if (!stillInOtherTheme) {
              selectedSubthemes.delete(sk);
            }
          });
        } else {
          selectedThemes.add(clickedTheme);
        }

        applyDestinationFilters();
        if (clickedTheme !== "all" && selectedThemes.has(clickedTheme)) {
          const updatedBtn = themeBarEl?.querySelector(`[data-theme="${clickedTheme}"]`);
          movePillSmoothlyToLeft(themeBarEl, updatedBtn);
        }
      });
    });

    applyDestinationFilters();

    const urlParams = new URLSearchParams(window.location.search);
    const requestedSectionId = urlParams.get("section");
    const requestedSubplaceId = urlParams.get("subplace");
    const requestedPlaceLabel = urlParams.get("place");

    if (requestedSectionId || requestedSubplaceId || requestedPlaceLabel) {
      let matchedSection = requestedSectionId
        ? document.getElementById(requestedSectionId)
        : null;

      let matchedSubplaceEl = null;
      let matchedActivityEl = null;

      const normPlace = normalizeText(requestedPlaceLabel);

      if (normPlace) {
        matchedActivityEl = activityItems.find((item) => {
          const titleText = normalizeText(item.querySelector(".activity-title")?.textContent || "");
          const subLabel = normalizeText(item.getAttribute("data-subplace-label") || "");
          return titleText === normPlace || titleText.includes(normPlace) || subLabel === normPlace;
        }) || null;
      }

      if (matchedActivityEl && !matchedSection) {
        matchedSection = matchedActivityEl.closest("section[id]");
      }

      if (!matchedSection && normPlace) {
        matchedSection =
          destinationSections.find((sec) => {
            const secTitle = normalizeText(
              sec.getAttribute("data-map-label") || sec.querySelector("h3")?.textContent || sec.id
            );
            return secTitle.includes(normPlace);
          }) || null;
      }

      if (matchedSection) {
        const candidateSubId =
          requestedSubplaceId ||
          matchedActivityEl?.getAttribute("data-subplace") ||
          "";

        if (candidateSubId) {
          matchedSubplaceEl = matchedSection.querySelector(
            `.subplace-group[data-subplace="${candidateSubId}"], .island-subgroup[data-island="${candidateSubId}"]`
          );
        }

        if (!matchedSubplaceEl && normPlace) {
          matchedSubplaceEl =
            Array.from(
              matchedSection.querySelectorAll(".subplace-group[data-subplace], .island-subgroup[data-island]")
            ).find((sub) => {
              const subLabel = normalizeText(
                sub.getAttribute("data-subplace-label") ||
                  sub.querySelector(".subplace-heading, .island-heading")?.textContent ||
                  ""
              );
              return subLabel.includes(normPlace);
            }) || null;
        }

        activeState = matchedSection.id;
        activeSubplace = matchedSubplaceEl
          ? getSubplaceId(matchedSubplaceEl)
          : candidateSubId || "all";
        isPanelMinimized = false;
        showMapInPanel = true;

        applyDestinationFilters({ scrollStateToStart: true, scrollSubplaceToStart: true });

        setTimeout(() => {
          const targetEl = matchedActivityEl || matchedSubplaceEl || matchedSection;
          if (matchedActivityEl) {
            activityItems.forEach((other) => other.classList.remove("is-preview"));
            previewedActivityEl = matchedActivityEl;
            matchedActivityEl.classList.add("is-preview");
            focusActivityOnMap(matchedActivityEl);
          }

          if (targetEl) {
            const panelHeight = document.querySelector(".sticky-top-panel")?.offsetHeight || 0;
            const targetY = targetEl.getBoundingClientRect().top + window.scrollY - panelHeight - 18;
            window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
          }
        }, 180);
      }
    }
  }

  document.querySelectorAll(".place-mention[data-lat][data-lng]").forEach((mention) => {
    mention.addEventListener("click", () => {
      if (!map) return;
      document.querySelectorAll(".place-mention.is-active").forEach((el) => el.classList.remove("is-active"));
      mention.classList.add("is-active");
      const lat = Number(mention.getAttribute("data-lat"));
      const lng = Number(mention.getAttribute("data-lng"));
      const zoom = Number(mention.getAttribute("data-zoom")) || 8;
      const label = mention.getAttribute("data-label") || mention.textContent.trim();
      if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
        isPanelMinimized = false;
        showMapInPanel = true;
        syncPanelShortcutsUI();
        map.flyTo([lat, lng], zoom, { duration: 0.7 });
        if (mapLabelEl && label) mapLabelEl.textContent = `Lieu : ${label}`;
        refreshMapSize(80);
      }
    });
  });

  // 5. Enrichissement visuel de la page d'accueil (badge + barres de progression)
  const homeHero = document.querySelector(".home-container .hero");
  if (homeHero && !homeHero.querySelector(".home-eyebrow")) {
    const eyebrow = document.createElement("span");
    eyebrow.className = "home-eyebrow";
    eyebrow.textContent = "Carnet & Checklist de Voyage";
    homeHero.insertBefore(eyebrow, homeHero.firstChild);
  }

  document.querySelectorAll(".trip-card").forEach((card) => {
    if (card.querySelector(".trip-progress-track")) return;
    const badge = card.querySelector(".trip-badge");
    const text = badge ? badge.textContent.trim() : "";
    const match = text.match(/(\d+)\s*%/);
    let pct = match ? parseInt(match[1], 10) : (badge?.classList.contains("done") ? 100 : 0);
    pct = Math.max(0, Math.min(100, pct));

    const track = document.createElement("div");
    track.className = "trip-progress-track";
    track.innerHTML = `<div class="trip-progress-fill" style="width: ${pct}%"></div>`;
    card.appendChild(track);
  });

  const travelContinentEmojis = {
    "Europe": "🇪🇺",
    "Amériques": "🌎",
    "Amérique du Nord": "🌎",
    "Amérique du Sud": "🏔️",
    "Océanie": "🌏",
    "Asie": "🏮",
    "Afrique": "🌍",
    "Antarctique": "🇦🇶"
  };

  // 6. Bloc 1 ("Où voyages-tu ?") : Continent -> Sous-continent -> Pays
  const whereTravelContinentsGrid = document.getElementById("my-trips-continents-grid");
  const whereTravelSubcontinentsPanel = document.getElementById("my-trips-subcontinents-panel");
  const whereTravelCountriesPanel = document.getElementById("my-trips-countries-panel");
  const searchInputEl = document.getElementById("travel-country-search");
  const searchResultsEl = document.getElementById("travel-search-results");

  if (
    whereTravelContinentsGrid &&
    whereTravelCountriesPanel &&
    typeof VISITOR_REGIONS_DATA !== "undefined"
  ) {
    let activeTravelContinent = null;
    let activeTravelSubcontinent = null;
    let travelStep = "continents";

    const hasReadySheet = (entry) => Boolean(entry && entry.ready);

    const getDestinationUrl = (countryName) => {
      const slug = countryName
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

      return `destinations/${slug}.html`;
    };

    const openCountryDestination = async (countryName, targetInfo = null) => {
      if (!countryName) return;

      const customUrl = VISITOR_REGIONS_DATA[countryName]?.url;
      const baseUrl = customUrl || getDestinationUrl(countryName);
      const fallbackUrl = `destinations/en-construction.html?pays=${encodeURIComponent(countryName)}`;

      const appendTargetParams = (url) => {
        if (!targetInfo) return url;
        const params = new URLSearchParams();
        if (targetInfo.targetSectionId) params.set("section", targetInfo.targetSectionId);
        if (targetInfo.targetSubplaceId) params.set("subplace", targetInfo.targetSubplaceId);
        if (targetInfo.title && targetInfo.kind !== "country") params.set("place", targetInfo.title);
        const queryString = params.toString();
        if (!queryString) return url;
        return `${url}${url.includes("?") ? "&" : "?"}${queryString}`;
      };

      try {
        const response = await fetch(baseUrl, { method: "HEAD" });
        if (response.ok) {
          window.location.href = appendTargetParams(baseUrl);
          return;
        }
      } catch (_) {}

      window.location.href = appendTargetParams(fallbackUrl);
    };

    const getTravelContinents = () => {
      const seen = new Set();
      const list = [];
      Object.values(VISITOR_REGIONS_DATA).forEach((entry) => {
        if (!hasReadySheet(entry)) return;
        const c = entry.continent || "Autres";
        if (!seen.has(c)) {
          seen.add(c);
          list.push(c);
        }
      });
      return list;
    };

    const getTravelSubcontinents = (continent) => {
      const seen = new Set();
      const list = [];
      Object.values(VISITOR_REGIONS_DATA).forEach((entry) => {
        if (!hasReadySheet(entry)) return;
        if ((entry.continent || "Autres") === continent && entry.subcontinent && !seen.has(entry.subcontinent)) {
          seen.add(entry.subcontinent);
          list.push(entry.subcontinent);
        }
      });
      return list;
    };

    const getTravelCountries = (continent, subcontinent = null) => {
      return Object.entries(VISITOR_REGIONS_DATA)
        .filter(([, entry]) => {
          if (!hasReadySheet(entry)) return false;
          const matchContinent = (entry.continent || "Autres") === continent;
          if (!matchContinent) return false;
          if (!subcontinent) return true;
          return (entry.subcontinent || "Autres") === subcontinent;
        })
        .map(([name]) => name);
    };

    const setTravelPanelsVisibility = (step) => {
      const showContinents = step === "continents";
      const showSubcontinents = step === "subcontinents";
      const showCountries = step === "countries";

      whereTravelContinentsGrid.hidden = !showContinents;
      whereTravelContinentsGrid.style.display = showContinents ? "" : "none";

      if (whereTravelSubcontinentsPanel) {
        whereTravelSubcontinentsPanel.hidden = !showSubcontinents;
        whereTravelSubcontinentsPanel.style.display = showSubcontinents ? "" : "none";
        if (!showSubcontinents) whereTravelSubcontinentsPanel.innerHTML = "";
      }

      whereTravelCountriesPanel.hidden = !showCountries;
      whereTravelCountriesPanel.style.display = showCountries ? "" : "none";
      if (!showCountries) whereTravelCountriesPanel.innerHTML = "";
    };

    const renderWhereTravelView = () => {
      if (travelStep === "continents" || !activeTravelContinent) {
        travelStep = "continents";
        setTravelPanelsVisibility("continents");

        const continents = getTravelContinents();
        whereTravelContinentsGrid.innerHTML = continents
          .map((continent) => {
            const emoji = travelContinentEmojis[continent] || "🌐";
            const count = getTravelCountries(continent, null).length;

            return `
              <button
                type="button"
                class="visitor-bubble"
                data-travel-continent="${escapeAttr(continent)}"
              >
                <span>${emoji} ${escapeAttr(continent)}</span>
                <span class="visitor-bubble-percent">${count} pays</span>
              </button>
            `;
          })
          .join("");

        whereTravelContinentsGrid.querySelectorAll("[data-travel-continent]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (searchInputEl) {
              searchInputEl.value = "";
              const clearBtn = searchInputEl.parentElement?.querySelector(".search-clear-btn");
              if (clearBtn) clearBtn.hidden = true;
            }
            if (searchResultsEl) {
              searchResultsEl.hidden = true;
              searchResultsEl.style.display = "none";
              searchResultsEl.innerHTML = "";
            }

            const chosenContinent = btn.getAttribute("data-travel-continent");
            activeTravelContinent = chosenContinent;
            activeTravelSubcontinent = null;
            const subs = getTravelSubcontinents(chosenContinent);
            travelStep = subs.length > 0 ? "subcontinents" : "countries";
            renderWhereTravelView();
          });
        });
        return;
      }

      if (travelStep === "subcontinents") {
        setTravelPanelsVisibility("subcontinents");

        if (whereTravelSubcontinentsPanel) {
          const subs = getTravelSubcontinents(activeTravelContinent);
          const emoji = travelContinentEmojis[activeTravelContinent] || "🌐";
          whereTravelSubcontinentsPanel.innerHTML = `
            <div class="countries-view-header">
              <button type="button" class="back-continents-btn" id="travel-back-to-continents">
                ← Continents
              </button>
              <div class="countries-view-title">
                <h3>${emoji} ${escapeAttr(activeTravelContinent)}</h3>
                <span class="region-panel-sub">Choisis un sous-continent</span>
              </div>
            </div>
            <div class="visitor-countries-multi-list">
              ${subs
                .map((sub) => {
                  const subCount = getTravelCountries(activeTravelContinent, sub).length;
                  return `
                    <button
                      type="button"
                      class="visitor-bubble"
                      data-travel-sub="${escapeAttr(sub)}"
                    >
                      <span>${escapeAttr(sub)}</span>
                      <span class="visitor-bubble-percent">${subCount} pays</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          `;

          document.getElementById("travel-back-to-continents")?.addEventListener("click", () => {
            activeTravelContinent = null;
            activeTravelSubcontinent = null;
            travelStep = "continents";
            renderWhereTravelView();
          });

          whereTravelSubcontinentsPanel.querySelectorAll("[data-travel-sub]").forEach((btn) => {
            btn.addEventListener("click", () => {
              activeTravelSubcontinent = btn.getAttribute("data-travel-sub");
              travelStep = "countries";
              renderWhereTravelView();
            });
          });
        }
        return;
      }

      setTravelPanelsVisibility("countries");

      const emoji = travelContinentEmojis[activeTravelContinent] || "🌐";
      const countries = getTravelCountries(activeTravelContinent, activeTravelSubcontinent);
      const hasSubs = getTravelSubcontinents(activeTravelContinent).length > 0;

      whereTravelCountriesPanel.innerHTML = `
        <div class="countries-view-header">
          <button type="button" class="back-continents-btn" id="travel-back-from-countries">
            ${hasSubs && activeTravelSubcontinent ? "← Sous-continents" : "← Continents"}
          </button>
          <div class="countries-view-title">
            <h3>${emoji} ${escapeAttr(activeTravelContinent)}${activeTravelSubcontinent ? ` — ${escapeAttr(activeTravelSubcontinent)}` : ""}</h3>
            <span class="region-panel-sub">Clique sur un pays pour ouvrir sa fiche</span>
          </div>
        </div>

        <div class="visitor-countries-multi-list">
          ${countries
            .map((country) => {
              const flag = VISITOR_REGIONS_DATA[country]?.flag || "🏳️";
              return `
                <button
                  type="button"
                  class="visitor-bubble"
                  data-travel-country="${escapeAttr(country)}"
                >
                  <span>${flag} ${escapeAttr(country)}</span>
                  <span class="visitor-bubble-percent">→</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `;

      document.getElementById("travel-back-from-countries")?.addEventListener("click", () => {
        if (hasSubs && activeTravelSubcontinent) {
          activeTravelSubcontinent = null;
          travelStep = "subcontinents";
        } else {
          activeTravelContinent = null;
          activeTravelSubcontinent = null;
          travelStep = "continents";
        }
        renderWhereTravelView();
      });

      whereTravelCountriesPanel.querySelectorAll("[data-travel-country]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = btn.getAttribute("data-travel-country");
          openCountryDestination(chosen);
        });
      });
    };

    if (searchInputEl && searchResultsEl) {
      let clearBtn = searchInputEl.parentElement?.querySelector(".search-clear-btn");
      if (!clearBtn && searchInputEl.parentElement) {
        clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "search-clear-btn";
        clearBtn.textContent = "✕";
        clearBtn.title = "Effacer la recherche";
        clearBtn.hidden = !searchInputEl.value;
        searchInputEl.parentElement.appendChild(clearBtn);
      }

      let activeSearchIndex = -1;
      let currentSearchItems = [];

      const restoreTravelView = () => {
        activeSearchIndex = -1;
        currentSearchItems = [];
        searchResultsEl.hidden = true;
        searchResultsEl.style.display = "none";
        searchResultsEl.innerHTML = "";
        if (clearBtn) clearBtn.hidden = true;
        renderWhereTravelView();
      };

      const buildRichSearchEntries = () => {
        const entries = [];
        const seenKeys = new Set();

        const pushUnique = (item) => {
          const key = normalizeText(`${item.kind}|${item.title}|${item.country}|${item.parent}`);
          if (!item.title || seenKeys.has(key)) return;
          seenKeys.add(key);
          entries.push(item);
        };

        Object.entries(VISITOR_REGIONS_DATA).forEach(([countryName, entry]) => {
          if (!hasReadySheet(entry)) return;
          const flag = entry.flag || "🏳️";
          const continent = entry.continent || "";
          const subcontinent = entry.subcontinent || "";

          pushUnique({
            kind: "country",
            badge: "Pays",
            priority: 100,
            title: countryName,
            icon: flag,
            meta: [subcontinent, continent].filter(Boolean).join(" · "),
            country: countryName,
            ready: true,
            raw: entry
          });

          const subList =
            entry.regions ||
            entry.places ||
            entry.states ||
            entry.provinces ||
            entry.departments ||
            entry.departements ||
            entry.cities ||
            entry.villes ||
            entry.islands ||
            entry.zones ||
            entry.items ||
            [];

          if (Array.isArray(subList)) {
            subList.forEach((subItem) => {
              const label =
                typeof subItem === "string"
                  ? subItem
                  : subItem?.label || subItem?.name || subItem?.title || "";
              if (!label) return;

              pushUnique({
                kind: "region",
                badge: "Région / Zone",
                priority: 80,
                title: label,
                parent: countryName,
                icon: flag,
                meta: [countryName, subcontinent].filter(Boolean).join(" · "),
                country: countryName,
                ready: true,
                raw: subItem
              });
            });
          }
        });

        const loadedDestData = resolveDestinationData();

        if (loadedDestData && Array.isArray(loadedDestData.archipels)) {
          const destCountryName =
            loadedDestData.country ||
            loadedDestData.name ||
            document.body.getAttribute("data-place-name") ||
            "Destination";

          const destEntry = VISITOR_REGIONS_DATA[destCountryName] || {};
          if (!hasReadySheet(destEntry)) {
            return entries;
          }
          const destFlag = destEntry.flag || "🗺️";

          loadedDestData.archipels.forEach((arch) => {
            const archTitle = arch.title || arch.name || "";
            if (archTitle) {
              pushUnique({
                kind: "province",
                badge: loadedDestData.labels?.group || "Région / Archipel",
                priority: 75,
                title: archTitle,
                parent: destCountryName,
                icon: destFlag,
                meta: destCountryName,
                country: destCountryName,
                ready: true,
                targetSectionId: arch.id || ""
              });
            }

            (arch.islands || []).forEach((isl) => {
              const islLabel = isl.label || isl.name || "";
              if (islLabel) {
                pushUnique({
                  kind: "island",
                  badge: loadedDestData.labels?.item || "Île / Ville",
                  priority: 70,
                  title: islLabel,
                  parent: archTitle || destCountryName,
                  icon: "🏝️",
                  meta: [archTitle, destCountryName].filter(Boolean).join(" · "),
                  country: destCountryName,
                  ready: true,
                  targetSectionId: arch.id || "",
                  targetSubplaceId: isl.id || ""
                });
              }

              (isl.activities || []).forEach((act) => {
                const actTitle = act.title || act.name || "";
                if (!actTitle) return;
                const tax = resolveActivityTaxonomy(act);

                pushUnique({
                  kind: "activity",
                  badge: "Lieu / Activité",
                  priority: 55,
                  title: actTitle,
                  parent: islLabel || archTitle || destCountryName,
                  icon: tax.icon,
                  meta: [islLabel, destCountryName, tax.subthemeLabel].filter(Boolean).join(" · "),
                  extraSearch: `${tax.theme} ${tax.subtheme} ${tax.tags.join(" ")} ${act.summary || ""} ${act.description || ""} ${act.transport || ""}`,
                  country: destCountryName,
                  ready: true,
                  targetSectionId: arch.id || "",
                  targetSubplaceId: isl.id || ""
                });
              });
            });
          });
        }

        return entries;
      };

      const searchCatalog = buildRichSearchEntries();

      const scoreSearchItem = (item, fullQuery, tokens) => {
        const normTitle = normalizeText(item.title);
        const normMeta = normalizeText(item.meta);
        const normExtra = normalizeText(item.extraSearch || "");
        const combined = `${normTitle} ${normMeta} ${normExtra}`;

        const allTokensMatch = tokens.every((tok) => combined.includes(tok));
        if (!allTokensMatch) return -1;

        let score = item.priority;

        if (normTitle === fullQuery) score += 60;
        else if (normTitle.startsWith(fullQuery)) score += 35;
        else if (tokens.some((tok) => normTitle.startsWith(tok))) score += 20;
        else if (normTitle.includes(fullQuery)) score += 12;

        if (item.ready) score += 10;

        return score;
      };

      const activateSearchResult = (item) => {
        if (!item) return;

        if (item.ready) {
          openCountryDestination(item.country, item);
          return;
        }

        const fallbackEntry = VISITOR_REGIONS_DATA[item.country];
        if (fallbackEntry && typeof window.openEtToiCountryModal === "function") {
          window.openEtToiCountryModal(item.country, fallbackEntry);
          return;
        }

        openCountryDestination(item.country, item);
      };

      const highlightActiveSearchButton = () => {
        const buttons = Array.from(searchResultsEl.querySelectorAll("[data-search-idx]"));
        buttons.forEach((btn, idx) => {
          const isSel = idx === activeSearchIndex;
          btn.classList.toggle("is-active", isSel);
          if (isSel) {
            btn.scrollIntoView({ block: "nearest" });
          }
        });
      };

      const renderSearchResults = (rawQuery) => {
        if (clearBtn) clearBtn.hidden = !rawQuery;
        const fullQuery = normalizeText(rawQuery);
        const tokens = fullQuery.split(/\s+/).filter(Boolean);
        activeSearchIndex = -1;

        if (!tokens.length) {
          restoreTravelView();
          return;
        }

        const matches = searchCatalog
          .map((item) => ({ item, score: scoreSearchItem(item, fullQuery, tokens) }))
          .filter((entry) => entry.score >= 0)
          .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, "fr"))
          .slice(0, 16)
          .map((entry) => entry.item);

        currentSearchItems = matches;

        whereTravelContinentsGrid.hidden = true;
        whereTravelContinentsGrid.style.display = "none";
        whereTravelCountriesPanel.hidden = true;
        whereTravelCountriesPanel.style.display = "none";
        if (whereTravelSubcontinentsPanel) {
          whereTravelSubcontinentsPanel.hidden = true;
          whereTravelSubcontinentsPanel.style.display = "none";
        }

        searchResultsEl.hidden = false;
        searchResultsEl.style.display = "";

        if (matches.length === 0) {
          searchResultsEl.innerHTML = `
            <p class="search-empty-msg">Aucun pays, région, île, ville ou lieu trouvé pour « ${escapeAttr(rawQuery)} ».</p>
          `;
          return;
        }

        searchResultsEl.innerHTML = matches
          .map((item, idx) => {
            return `
              <button
                type="button"
                class="visitor-bubble search-result-bubble"
                data-search-idx="${idx}"
              >
                <span class="search-result-main">
                  <span>${escapeAttr(item.icon)} <strong>${escapeAttr(item.title)}</strong></span>
                  <small class="search-result-meta">
                    <span class="search-kind-badge">${escapeAttr(item.badge)}</span>
                    ${item.meta ? ` · ${escapeAttr(item.meta)}` : ""}
                  </small>
                </span>
                <span class="visitor-bubble-percent">→</span>
              </button>
            `;
          })
          .join("");

        searchResultsEl.querySelectorAll("[data-search-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-search-idx"));
            activateSearchResult(currentSearchItems[idx]);
          });
        });
      };

      searchInputEl.addEventListener("input", (e) => {
        renderSearchResults(e.target.value);
      });

      searchInputEl.addEventListener("keydown", (e) => {
        if (searchResultsEl.hidden || currentSearchItems.length === 0) {
          if (e.key === "Escape") {
            searchInputEl.value = "";
            restoreTravelView();
          }
          return;
        }

        if (e.key === "ArrowDown") {
          e.preventDefault();
          activeSearchIndex = (activeSearchIndex + 1) % currentSearchItems.length;
          highlightActiveSearchButton();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          activeSearchIndex =
            (activeSearchIndex - 1 + currentSearchItems.length) % currentSearchItems.length;
          highlightActiveSearchButton();
        } else if (e.key === "Enter") {
          e.preventDefault();
          const chosen = currentSearchItems[activeSearchIndex >= 0 ? activeSearchIndex : 0];
          activateSearchResult(chosen);
        } else if (e.key === "Escape") {
          e.preventDefault();
          searchInputEl.value = "";
          restoreTravelView();
        }
      });

      clearBtn?.addEventListener("click", () => {
        searchInputEl.value = "";
        restoreTravelView();
        searchInputEl.focus();
      });
    }

    renderWhereTravelView();
  }

  // 7. Bloc 2 ("Et toi") : Continent -> Sous-continent -> Pays + carte + modale à cocher
  const etToiMapEl = document.getElementById("visitor-world-map");
  const etToiMapLabelEl = document.getElementById("visitor-map-label");
  const etToiContinentsGrid = document.getElementById("visitor-continents-grid");
  const etToiSubcontinentsPanel = document.getElementById("visitor-subcontinents-panel");
  const etToiCountriesPanel = document.getElementById("visitor-countries-panel");
  const etToiCounterEl = document.getElementById("visitor-counter");

  const etToiModalBackdrop = document.getElementById("region-modal-backdrop");
  const etToiModalTitle = document.getElementById("region-modal-title");
  const etToiModalSubtitle = document.getElementById("region-modal-subtitle");
  const etToiModalList = document.getElementById("region-modal-list");
  const etToiModalClose = document.getElementById("region-modal-close");
  const etToiSelectAllBtn = document.getElementById("modal-select-all");
  const etToiClearAllBtn = document.getElementById("modal-clear-all");

  if (typeof VISITOR_REGIONS_DATA !== "undefined" && (etToiMapEl || etToiCountriesPanel)) {
    const etToiStorageKey = "et_toi_visited_places_v1";

    let savedPlaces = {};
    try {
      savedPlaces = JSON.parse(localStorage.getItem(etToiStorageKey) || "{}");
    } catch (_) {
      savedPlaces = {};
    }

    const saveEtToiPlaces = () => {
      try {
        localStorage.setItem(etToiStorageKey, JSON.stringify(savedPlaces));
      } catch (_) {}
    };

    const extractCountryPlaces = (countryName, entry) => {
      if (!entry) return [{ id: `${countryName}__main`, label: countryName }];
      const candidates = entry.regions || entry.places || entry.states || entry.islands || entry.items;
      if (Array.isArray(candidates) && candidates.length > 0) {
        return candidates
          .map((item, index) => {
            if (typeof item === "string") {
              return { id: `${countryName}__${index}__${item}`, label: item };
            }
            const label = item.label || item.name || item.title || `${countryName} ${index + 1}`;
            return {
              id: item.id || `${countryName}__${index}__${label}`,
              label
            };
          })
          .filter((p) => Boolean(p.label));
      }
      return [{ id: `${countryName}__main`, label: countryName }];
    };

    const getCountryCoords = (entry) => {
      if (!entry) return null;
      const lat = Number(entry.lat ?? entry.latitude);
      const lng = Number(entry.lng ?? entry.lon ?? entry.longitude);
      if (Number.isNaN(lat) || Number.isNaN(lng)) return null;
      return [lat, lng];
    };

    const getCountryStats = (countryName, entry) => {
      const places = extractCountryPlaces(countryName, entry);
      const total = places.length;
      const checked = places.filter((p) => Boolean(savedPlaces[p.id])).length;
      const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
      return { places, total, checked, pct };
    };

    const updateGlobalEtToiStats = () => {
      const entries = Object.entries(VISITOR_REGIONS_DATA);
      let totalPlaces = 0;
      let totalChecked = 0;
      let countriesCompleted = 0;

      entries.forEach(([countryName, entry]) => {
        const { total, checked, pct } = getCountryStats(countryName, entry);
        totalPlaces += total;
        totalChecked += checked;
        if (total > 0 && pct === 100) countriesCompleted += 1;
      });

      const globalPct = totalPlaces > 0 ? Math.round((totalChecked / totalPlaces) * 100) : 0;
      if (etToiCounterEl) {
        etToiCounterEl.textContent = `${totalChecked} / ${totalPlaces} lieux (${globalPct}%) · ${countriesCompleted} pays à 100 %`;
      }
    };

    let etToiMap = null;
    let etToiMarkersLayer = null;

    if (etToiMapEl && typeof L !== "undefined") {
      etToiMap = L.map("visitor-world-map", {
        scrollWheelZoom: false,
        tap: true
      }).setView([20, 0], 2);
      window.visitorWorldMap = etToiMap;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap",
        maxZoom: 18
      }).addTo(etToiMap);

      etToiMarkersLayer = L.layerGroup().addTo(etToiMap);
    }

    let activeModalCountry = null;
    let activeModalEntry = null;
    let activeEtToiContinent = null;
    let activeEtToiSubcontinent = null;
    let etToiStep = "continents";

    const getEtToiContinents = () => {
      const seen = new Set();
      const list = [];
      Object.values(VISITOR_REGIONS_DATA).forEach((entry) => {
        const c = entry.continent || "Autres";
        if (!seen.has(c)) {
          seen.add(c);
          list.push(c);
        }
      });
      return list;
    };

    const getEtToiSubcontinents = (continent) => {
      const seen = new Set();
      const list = [];
      Object.values(VISITOR_REGIONS_DATA).forEach((entry) => {
        if ((entry.continent || "Autres") === continent && entry.subcontinent && !seen.has(entry.subcontinent)) {
          seen.add(entry.subcontinent);
          list.push(entry.subcontinent);
        }
      });
      return list;
    };

    const getMapEntriesForCurrentState = () => {
      return Object.entries(VISITOR_REGIONS_DATA).filter(([, entry]) => {
        const cont = entry.continent || "Autres";
        if (activeEtToiContinent && cont !== activeEtToiContinent) return false;
        if (activeEtToiSubcontinent && (entry.subcontinent || "Autres") !== activeEtToiSubcontinent) {
          return false;
        }
        return true;
      });
    };

    const syncEtToiMap = (entriesList, focusCountry = null) => {
      if (!etToiMap || !etToiMarkersLayer) return;
      etToiMarkersLayer.clearLayers();

      const bounds = [];
      let focusedCoord = null;

      entriesList.forEach(([countryName, entry]) => {
        const coords = getCountryCoords(entry);
        if (!coords) return;

        const { checked, total, pct } = getCountryStats(countryName, entry);
        const flag = entry.flag || "📍";
        const isComplete = pct === 100 && total > 0;
        const isPartial = checked > 0 && !isComplete;
        const isFocused = focusCountry === countryName;

        const fillColor = isFocused
          ? "#f97316"
          : isComplete
            ? "#16a34a"
            : isPartial
              ? "#0284c7"
              : "#64748b";

        const marker = L.circleMarker(coords, {
          radius: isFocused ? 10 : isTabletOrMobileViewport() ? 8 : 7,
          fillColor,
          color: "#ffffff",
          weight: 2,
          opacity: 1,
          fillOpacity: 0.94
        })
          .bindTooltip(`${flag} ${countryName} (${checked}/${total} · ${pct}%)`, { direction: "top" })
          .addTo(etToiMarkersLayer);

        marker.on("click", () => {
          const cont = entry.continent || "Autres";
          activeEtToiContinent = cont;
          activeEtToiSubcontinent = entry.subcontinent || null;
          etToiStep = "countries";
          openEtToiModalForCountry(countryName, entry);
        });

        bounds.push(coords);
        if (isFocused) {
          focusedCoord = coords;
        }
      });

      if (etToiMapLabelEl) {
        if (focusCountry) {
          etToiMapLabelEl.textContent = `Carte : ${focusCountry} — coche ses lieux dans la fenêtre`;
        } else if (activeEtToiSubcontinent) {
          etToiMapLabelEl.textContent = `Carte : ${activeEtToiContinent} — ${activeEtToiSubcontinent}`;
        } else if (activeEtToiContinent) {
          etToiMapLabelEl.textContent = `Carte : ${activeEtToiContinent}`;
        } else {
          etToiMapLabelEl.textContent = "Carte : progression par pays (gris = 0 %, bleu = en cours, vert = 100 %)";
        }
      }

      if (focusedCoord) {
        etToiMap.flyTo(focusedCoord, Math.max(etToiMap.getZoom() || 4, 5), { duration: 0.55 });
      } else if (bounds.length === 1) {
        etToiMap.setView(bounds[0], 5);
      } else if (bounds.length > 1) {
        etToiMap.fitBounds(bounds, { padding: [24, 24], maxZoom: 5 });
      }

      setTimeout(() => {
        if (etToiMap) etToiMap.invalidateSize();
      }, 70);
    };

    const closeEtToiModal = () => {
      if (!etToiModalBackdrop) return;
      etToiModalBackdrop.hidden = true;
      etToiModalBackdrop.classList.remove("is-open");
      document.body.classList.remove("modal-open");
      activeModalCountry = null;
      activeModalEntry = null;
      renderEtToiView();
    };

    const openEtToiModalForCountry = (countryName, entry) => {
      activeModalCountry = countryName;
      activeModalEntry = entry;

      const { places, checked, total, pct } = getCountryStats(countryName, entry);
      const flag = entry?.flag || "🏳️";

      if (etToiModalTitle) {
        etToiModalTitle.textContent = `${flag} ${countryName}`;
      }
      if (etToiModalSubtitle) {
        etToiModalSubtitle.textContent = `${checked} / ${total} lieu(x) coché(s) (${pct}%)`;
      }

      if (etToiModalList) {
        etToiModalList.innerHTML = places
          .map((place) => {
            const isChecked = Boolean(savedPlaces[place.id]);
            return `
              <label class="region-check-item">
                <input
                  type="checkbox"
                  data-place-id="${escapeAttr(place.id)}"
                  ${isChecked ? "checked" : ""}
                >
                <span>${escapeAttr(place.label)}</span>
              </label>
            `;
          })
          .join("");

        etToiModalList.querySelectorAll("input[type='checkbox']").forEach((cb) => {
          cb.addEventListener("change", () => {
            const placeId = cb.getAttribute("data-place-id");
            if (!placeId) return;
            savedPlaces[placeId] = cb.checked;
            saveEtToiPlaces();

            const updated = getCountryStats(activeModalCountry, activeModalEntry);
            if (etToiModalSubtitle) {
              etToiModalSubtitle.textContent = `${updated.checked} / ${updated.total} lieu(x) coché(s) (${updated.pct}%)`;
            }
            updateGlobalEtToiStats();
            renderEtToiView(activeModalCountry);
          });
        });
      }

      if (etToiModalBackdrop) {
        etToiModalBackdrop.hidden = false;
        etToiModalBackdrop.classList.add("is-open");
        document.body.classList.add("modal-open");
      }

      renderEtToiView(countryName);
    };

    window.openEtToiCountryModal = openEtToiModalForCountry;

    if (etToiModalClose) {
      etToiModalClose.addEventListener("click", closeEtToiModal);
    }
    if (etToiModalBackdrop) {
      etToiModalBackdrop.addEventListener("click", (e) => {
        if (e.target === etToiModalBackdrop) {
          closeEtToiModal();
        }
      });
    }
    if (etToiSelectAllBtn) {
      etToiSelectAllBtn.addEventListener("click", () => {
        if (!activeModalCountry || !activeModalEntry) return;
        const { places } = getCountryStats(activeModalCountry, activeModalEntry);
        places.forEach((p) => {
          savedPlaces[p.id] = true;
        });
        saveEtToiPlaces();
        openEtToiModalForCountry(activeModalCountry, activeModalEntry);
        updateGlobalEtToiStats();
      });
    }
    if (etToiClearAllBtn) {
      etToiClearAllBtn.addEventListener("click", () => {
        if (!activeModalCountry || !activeModalEntry) return;
        const { places } = getCountryStats(activeModalCountry, activeModalEntry);
        places.forEach((p) => {
          delete savedPlaces[p.id];
        });
        saveEtToiPlaces();
        openEtToiModalForCountry(activeModalCountry, activeModalEntry);
        updateGlobalEtToiStats();
      });
    }

    const setEtToiPanelsVisibility = (step) => {
      const showContinents = step === "continents";
      const showSubcontinents = step === "subcontinents";
      const showCountries = step === "countries";

      if (etToiContinentsGrid) {
        etToiContinentsGrid.hidden = !showContinents;
        etToiContinentsGrid.style.display = showContinents ? "" : "none";
      }
      if (etToiSubcontinentsPanel) {
        etToiSubcontinentsPanel.hidden = !showSubcontinents;
        etToiSubcontinentsPanel.style.display = showSubcontinents ? "" : "none";
        if (!showSubcontinents) etToiSubcontinentsPanel.innerHTML = "";
      }
      if (etToiCountriesPanel) {
        etToiCountriesPanel.hidden = !showCountries;
        etToiCountriesPanel.style.display = showCountries ? "" : "none";
        if (!showCountries) etToiCountriesPanel.innerHTML = "";
      }
    };

    const renderEtToiView = (focusCountry = null) => {
      if (etToiStep === "continents" || !activeEtToiContinent) {
        etToiStep = "continents";
        setEtToiPanelsVisibility("continents");

        if (etToiContinentsGrid) {
          const continents = getEtToiContinents();
          etToiContinentsGrid.innerHTML = continents
            .map((continent) => {
              const emoji = travelContinentEmojis[continent] || "🌐";
              const count = Object.values(VISITOR_REGIONS_DATA).filter(
                (e) => (e.continent || "Autres") === continent
              ).length;
              return `
                <button
                  type="button"
                  class="visitor-bubble"
                  data-et-continent="${escapeAttr(continent)}"
                >
                  <span>${emoji} ${escapeAttr(continent)}</span>
                  <span class="visitor-bubble-percent">${count} pays</span>
                </button>
              `;
            })
            .join("");

          etToiContinentsGrid.querySelectorAll("[data-et-continent]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const chosenContinent = btn.getAttribute("data-et-continent");
              activeEtToiContinent = chosenContinent;
              activeEtToiSubcontinent = null;
              const subs = getEtToiSubcontinents(chosenContinent);
              etToiStep = subs.length > 0 ? "subcontinents" : "countries";
              renderEtToiView();
            });
          });
        }
        syncEtToiMap(getMapEntriesForCurrentState(), focusCountry);
        return;
      }

      if (etToiStep === "subcontinents") {
        setEtToiPanelsVisibility("subcontinents");

        if (etToiSubcontinentsPanel) {
          const subs = getEtToiSubcontinents(activeEtToiContinent);
          const emoji = travelContinentEmojis[activeEtToiContinent] || "🌐";
          etToiSubcontinentsPanel.innerHTML = `
            <div class="countries-view-header">
              <button type="button" class="back-continents-btn" id="et-back-to-continents">
                ← Continents
              </button>
              <div class="countries-view-title">
                <h3>${emoji} ${escapeAttr(activeEtToiContinent)}</h3>
                <span class="region-panel-sub">Choisis un sous-continent</span>
              </div>
            </div>
            <div class="visitor-countries-multi-list">
              ${subs
                .map((sub) => {
                  const subCount = Object.values(VISITOR_REGIONS_DATA).filter(
                    (e) => (e.continent || "Autres") === activeEtToiContinent && e.subcontinent === sub
                  ).length;
                  return `
                    <button
                      type="button"
                      class="visitor-bubble"
                      data-et-sub="${escapeAttr(sub)}"
                    >
                      <span>${escapeAttr(sub)}</span>
                      <span class="visitor-bubble-percent">${subCount} pays</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          `;

          document.getElementById("et-back-to-continents")?.addEventListener("click", () => {
            activeEtToiContinent = null;
            activeEtToiSubcontinent = null;
            etToiStep = "continents";
            renderEtToiView();
          });

          etToiSubcontinentsPanel.querySelectorAll("[data-et-sub]").forEach((btn) => {
            btn.addEventListener("click", () => {
              activeEtToiSubcontinent = btn.getAttribute("data-et-sub");
              etToiStep = "countries";
              renderEtToiView();
            });
          });
        }
        syncEtToiMap(getMapEntriesForCurrentState(), focusCountry);
        return;
      }

      setEtToiPanelsVisibility("countries");

      const entries = getMapEntriesForCurrentState();
      const emoji = travelContinentEmojis[activeEtToiContinent] || "🌐";
      const hasSubs = getEtToiSubcontinents(activeEtToiContinent).length > 0;

      if (etToiCountriesPanel) {
        etToiCountriesPanel.innerHTML = `
          <div class="countries-view-header">
            <button type="button" class="back-continents-btn" id="et-back-from-countries">
              ${hasSubs && activeEtToiSubcontinent ? "← Sous-continents" : "← Continents"}
            </button>
            <div class="countries-view-title">
              <h3>${emoji} ${escapeAttr(activeEtToiContinent)}${activeEtToiSubcontinent ? ` — ${escapeAttr(activeEtToiSubcontinent)}` : ""}</h3>
              <span class="region-panel-sub">Clique sur un pays pour cocher ses lieux</span>
            </div>
          </div>
          <div class="visitor-countries-multi-list">
            ${entries
              .map(([countryName, entry]) => {
                const { checked, total, pct } = getCountryStats(countryName, entry);
                const flag = entry.flag || "🏳️";
                const isComplete = pct === 100 && total > 0;
                const isPartial = checked > 0 && !isComplete;
                const isFocused = focusCountry === countryName;

                return `
                  <button
                    type="button"
                    class="visitor-bubble ${isComplete ? "is-complete" : ""} ${isPartial ? "is-partial" : ""} ${isFocused ? "is-active" : ""}"
                    data-et-toi-country="${escapeAttr(countryName)}"
                  >
                    <span>${flag} ${escapeAttr(countryName)}</span>
                    <span class="visitor-bubble-percent">${checked}/${total} · ${pct}%</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        `;

        document.getElementById("et-back-from-countries")?.addEventListener("click", () => {
          if (hasSubs && activeEtToiSubcontinent) {
            activeEtToiSubcontinent = null;
            etToiStep = "subcontinents";
          } else {
            activeEtToiContinent = null;
            activeEtToiSubcontinent = null;
            etToiStep = "continents";
          }
          renderEtToiView();
        });

        etToiCountriesPanel.querySelectorAll("[data-et-toi-country]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const cName = btn.getAttribute("data-et-toi-country");
            const cEntry = VISITOR_REGIONS_DATA[cName];
            if (cName && cEntry) {
              openEtToiModalForCountry(cName, cEntry);
            }
          });
        });
      }

      syncEtToiMap(entries, focusCountry);
    };

    window.addEventListener(
      "resize",
      () => {
        if (etToiMap) {
          setTimeout(() => etToiMap.invalidateSize(), 160);
        }
      },
      { passive: true }
    );
    window.addEventListener(
      "orientationchange",
      () => {
        if (etToiMap) {
          setTimeout(() => etToiMap.invalidateSize(), 180);
        }
      },
      { passive: true }
    );

    updateGlobalEtToiStats();
    renderEtToiView();
  }

  // 8. Ajout depuis la carte, validation (3/3), masquage croix si vérifié & signalement masqué
  const REPORT_WEBHOOK_URL = "";

  const reportsStorageKey = "admin_poi_reports_v1";
  let adminReports = [];
  try {
    adminReports = JSON.parse(localStorage.getItem(reportsStorageKey) || "[]");
  } catch (_) {
    adminReports = [];
  }

  const persistAdminReports = () => {
    try {
      localStorage.setItem(reportsStorageKey, JSON.stringify(adminReports));
    } catch (_) {}
  };

  const submitActivityMessage = async (reportPayload) => {
    adminReports.unshift(reportPayload);
    persistAdminReports();

    if (REPORT_WEBHOOK_URL) {
      try {
        const res = await fetch(REPORT_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(reportPayload)
        });
        if (res.ok) {
          return { sent: true };
        }
      } catch (_) {}
    }

    return { sent: false };
  };

  let reportModalBackdrop = document.getElementById("report-poi-modal-backdrop");
  if (!reportModalBackdrop) {
    reportModalBackdrop = document.createElement("div");
    reportModalBackdrop.id = "report-poi-modal-backdrop";
    reportModalBackdrop.className = "region-modal-backdrop";
    reportModalBackdrop.hidden = true;
    reportModalBackdrop.innerHTML = `
      <div class="region-modal-card poi-modal-card report-modal-card" role="dialog" aria-modal="true" aria-labelledby="report-poi-title">
        <div class="region-modal-header">
          <div>
            <h3 id="report-poi-title">🚩 Signaler un lieu ou une activité</h3>
            <p class="region-panel-sub" id="report-poi-target">—</p>
          </div>
          <button type="button" class="region-close-btn" id="report-poi-close" aria-label="Fermer">✕</button>
        </div>
        <form id="report-poi-form" class="poi-form">
          <label class="poi-field">
            <span>Ton message *</span>
            <textarea
              id="report-poi-message"
              rows="3"
              required
              placeholder="Ex. Lieu fermé, accès modifié, erreur de tarif ou de coordonnées..."
            ></textarea>
          </label>
          <p class="report-modal-feedback" id="report-poi-feedback" hidden></p>
          <div class="poi-actions">
            <button type="button" class="modal-bulk-btn" id="report-poi-cancel">Annuler</button>
            <button type="submit" class="poi-submit-btn report-submit-btn" id="report-poi-submit">Envoyer</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(reportModalBackdrop);
  }

  const reportTargetEl = document.getElementById("report-poi-target");
  const reportForm = document.getElementById("report-poi-form");
  const reportMessageInput = document.getElementById("report-poi-message");
  const reportFeedbackEl = document.getElementById("report-poi-feedback");
  const reportSubmitBtn = document.getElementById("report-poi-submit");

  let activeReportContext = null;

  const closeReportModal = () => {
    reportModalBackdrop.hidden = true;
    reportModalBackdrop.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    activeReportContext = null;
    if (reportFeedbackEl) {
      reportFeedbackEl.hidden = true;
      reportFeedbackEl.textContent = "";
    }
  };

  document.getElementById("report-poi-close")?.addEventListener("click", closeReportModal);
  document.getElementById("report-poi-cancel")?.addEventListener("click", closeReportModal);
  reportModalBackdrop.addEventListener("click", (e) => {
    if (e.target === reportModalBackdrop) closeReportModal();
  });

  reportForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!activeReportContext) return;

    const cleanMessage = reportMessageInput?.value?.trim() || "";
    if (!cleanMessage) {
      if (reportFeedbackEl) {
        reportFeedbackEl.textContent = "Merci d'écrire un message avant d'envoyer.";
        reportFeedbackEl.hidden = false;
      }
      return;
    }

    if (reportSubmitBtn) reportSubmitBtn.disabled = true;

    const { btn, metaInfo } = activeReportContext;
    const payload = {
      id: "msg_" + Date.now(),
      createdAt: new Date().toISOString(),
      page: window.location.pathname,
      activityId: metaInfo.activityId || null,
      customId: metaInfo.customId || null,
      activityTitle: metaInfo.title,
      lat: metaInfo.lat ?? null,
      lng: metaInfo.lng ?? null,
      confirmations: metaInfo.confirmations ?? null,
      message: cleanMessage
    };

    const result = await submitActivityMessage(payload);

    if (btn) {
      btn.classList.add("is-reported");
      btn.textContent = "🚩 Envoyé";
    }

    if (reportFeedbackEl) {
      reportFeedbackEl.textContent = result.sent
        ? "✓ Merci, ton message a bien été envoyé."
        : "✓ Message enregistré en local (ajoute REPORT_WEBHOOK_URL pour l'envoi distant).";
      reportFeedbackEl.hidden = false;
    }

    if (reportSubmitBtn) reportSubmitBtn.disabled = false;

    setTimeout(() => {
      closeReportModal();
    }, 900);
  });

  const handleReportButtonClick = (e, metaInfo) => {
    e.preventDefault();
    e.stopPropagation();

    activeReportContext = {
      btn: e.currentTarget,
      metaInfo
    };

    if (reportTargetEl) {
      reportTargetEl.textContent = `Concernant : ${metaInfo.title}`;
    }
    if (reportMessageInput) {
      reportMessageInput.value = "";
    }
    if (reportFeedbackEl) {
      reportFeedbackEl.hidden = true;
      reportFeedbackEl.textContent = "";
    }

    reportModalBackdrop.hidden = false;
    reportModalBackdrop.classList.add("is-open");
    document.body.classList.add("modal-open");
    setTimeout(() => reportMessageInput?.focus(), 50);
  };

  let attachActivityComments = () => {};

  document.querySelectorAll(".activity-item:not(.is-user-added)").forEach((item, idx) => {
    const contentEl = item.querySelector(".activity-content");
    const titleEl = item.querySelector(".activity-title");
    if (!contentEl || !titleEl || item.querySelector(".report-activity-btn")) return;

    const activityId =
      item.getAttribute("data-activity-id") ||
      `page_act_${idx}_${normalizeText(titleEl.textContent).slice(0, 24)}`;
    item.setAttribute("data-activity-id", activityId);

    let titleRow = item.querySelector(".activity-title-row");
    if (!titleRow) {
      titleRow = document.createElement("div");
      titleRow.className = "activity-title-row";
      titleEl.parentNode.insertBefore(titleRow, titleEl);
      titleRow.appendChild(titleEl);
    }

    let actionsBox = titleRow.querySelector(".poi-item-actions");
    if (!actionsBox) {
      actionsBox = document.createElement("div");
      actionsBox.className = "poi-item-actions";
      titleRow.appendChild(actionsBox);
    }

    const sectionEl = item.closest("section[id]");
    const subplaceLabel = item.getAttribute("data-subplace-label") || "";
    const regionLabel =
      sectionEl?.getAttribute("data-map-label") ||
      sectionEl?.querySelector("h3")?.textContent?.trim() ||
      "";
    const countryLabel =
      document.body.getAttribute("data-place-name") ||
      (destData ? destData.country : "") ||
      "";

    const mapsBtn = document.createElement("a");
    mapsBtn.className = "google-maps-link-btn";
    mapsBtn.href = buildGoogleMapsUrl(titleEl.textContent.trim(), subplaceLabel, regionLabel, countryLabel);
    mapsBtn.target = "_blank";
    mapsBtn.rel = "noopener noreferrer";
    mapsBtn.title = "Ouvrir cet endroit dans Google Maps";
    mapsBtn.textContent = "📍 Google Maps";
    actionsBox.appendChild(mapsBtn);

    const reportBtn = document.createElement("button");
    reportBtn.type = "button";
    reportBtn.className = "report-activity-btn";
    reportBtn.title = "Envoyer un message sur cette activité";
    reportBtn.textContent = "🚩 Signaler";
    actionsBox.appendChild(reportBtn);

    reportBtn.addEventListener("click", (e) => {
      handleReportButtonClick(e, {
        activityId,
        title: titleEl.textContent.trim(),
        lat: item.getAttribute("data-lat"),
        lng: item.getAttribute("data-lng")
      });
    });
  });

  // Encadré saison : phrase + 12 mois + ligne de sous-continents
  const seasonMonthsRow = document.getElementById("season-compass-months");
  const seasonZonesRow = document.getElementById("season-compass-zones");

  if (seasonMonthsRow && seasonZonesRow) {
    const seasonalSubcontinentsByMonth = {
      1: ["Amérique du Sud", "Océanie", "Asie du Sud-Est"],
      2: ["Amérique du Sud", "Océanie", "Asie du Sud-Est"],
      3: ["Asie du Sud-Est", "Amérique centrale", "Amérique du Nord"],
      4: ["Europe du Sud", "Asie de l'Est", "Afrique du Nord"],
      5: ["Europe du Sud", "Amérique du Sud", "Polynésie / Océanie"],
      6: ["Europe de l'Ouest", "Amérique du Nord", "Afrique australe"],
      7: ["Europe de l'Ouest", "Amérique du Nord", "Afrique australe"],
      8: ["Europe du Nord", "Amérique du Nord", "Afrique australe"],
      9: ["Europe du Sud", "Afrique australe", "Polynésie / Océanie"],
      10: ["Asie du Sud-Est", "Amérique du Sud", "Afrique australe"],
      11: ["Amérique du Sud", "Asie du Sud-Est", "Polynésie / Océanie"],
      12: ["Amérique du Sud", "Asie du Sud-Est", "Océanie"]
    };

    const subcontinentContinentMap = {
      "Amérique du Sud": "Amériques",
      "Amérique centrale": "Amériques",
      "Amérique du Nord": "Amériques",
      "Asie du Sud-Est": "Asie",
      "Asie de l'Est": "Asie",
      "Europe du Sud": "Europe",
      "Europe de l'Ouest": "Europe",
      "Europe du Nord": "Europe",
      "Afrique du Nord": "Afrique",
      "Afrique australe": "Afrique",
      "Océanie": "Océanie",
      "Polynésie / Océanie": "Océanie"
    };

    const renderSeasonSubcontinents = (monthNum) => {
      const month = Number(monthNum) || 11;
      seasonMonthsRow.querySelectorAll("[data-month]").forEach((btn) => {
        btn.classList.toggle("is-active", Number(btn.getAttribute("data-month")) === month);
      });

      const subcontinents = seasonalSubcontinentsByMonth[month] || [];
      seasonZonesRow.innerHTML = subcontinents
        .map((sub) => {
          const parentCont = subcontinentContinentMap[sub] || "";
          const emoji = travelContinentEmojis[parentCont] || "🧭";
          return `<button type="button" class="season-zone-chip" data-season-sub="${escapeAttr(sub)}" data-season-continent="${escapeAttr(parentCont)}">${emoji} ${escapeAttr(sub)}</button>`;
        })
        .join("");

      seasonZonesRow.querySelectorAll("[data-season-sub]").forEach((chip) => {
        chip.addEventListener("click", () => {
          const targetSub = chip.getAttribute("data-season-sub");
          const parentCont = chip.getAttribute("data-season-continent");

          if (parentCont) {
            const contBtn = document.querySelector(`#my-trips-continents-grid [data-travel-continent="${parentCont}"]`);
            if (contBtn) {
              contBtn.click();
              setTimeout(() => {
                const subBtn = document.querySelector(`#my-trips-subcontinents-panel [data-travel-sub="${targetSub}"]`);
                if (subBtn) {
                  subBtn.click();
                }
              }, 40);
            }
          }
        });
      });
    };

    seasonMonthsRow.querySelectorAll("[data-month]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderSeasonSubcontinents(btn.getAttribute("data-month"));
      });
    });

    const currentMonth = new Date().getMonth() + 1;
    renderSeasonSubcontinents(currentMonth);
  }

  // --- 9. Notation 5 étoiles & note communautaire dans le résumé de la destination ---
  const COMMUNITY_API_URL = "";

  const initCommunityFiveStarRatings = ({ onLocalUpdate }) => {
    const MAX_STARS = 5;
    const pagePath = window.location.pathname;
    const myVotesKey = ratingsStorageKey;
    const localPoolKey = "community_local_pool_5_" + pagePath;

    let myVotes = {};
    let localPool = {};
    try {
      myVotes = JSON.parse(localStorage.getItem(myVotesKey) || "{}");
      localPool = JSON.parse(localStorage.getItem(localPoolKey) || "{}");
    } catch (_) {
      myVotes = {};
      localPool = {};
    }

    const saveLocalState = () => {
      try {
        localStorage.setItem(myVotesKey, JSON.stringify(myVotes));
        localStorage.setItem(localPoolKey, JSON.stringify(localPool));
      } catch (_) {}
    };

    const computeFallbackStats = () => {
      const values = Object.values(localPool)
        .map((entry) => Number(entry?.avg5) || 0)
        .filter((v) => v > 0);
      const totalVotes = Object.values(localPool).reduce(
        (sum, entry) => sum + (Number(entry?.count) || 0),
        0
      );
      const avg5 =
        values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : 0;

      return {
        avg5: Number(avg5.toFixed(1)),
        count: totalVotes
      };
    };

    const renderDestinationSummaryRating = (stats) => {
      const overviewEl = document.querySelector(".country-overview-box");
      if (!overviewEl) return;

      const avgDisplay = stats.count > 0 ? `${stats.avg5.toFixed(1)} / ${MAX_STARS}` : `— / ${MAX_STARS}`;
      const countDisplay =
        stats.count > 0 ? `${stats.count} vote${stats.count > 1 ? "s" : ""}` : "Aucun vote";

      let commBox = overviewEl.querySelector(".community-five-star-summary");
      if (!commBox) {
        commBox = document.createElement("div");
        commBox.className = "community-five-star-summary";
        commBox.innerHTML = `
          <span class="community-star-icon">★</span>
          <strong class="community-star-avg"></strong>
          <span class="community-star-count"></span>
        `;
        overviewEl.prepend(commBox);
      }

      const avgEl = commBox.querySelector(".community-star-avg");
      const cntEl = commBox.querySelector(".community-star-count");
      if (avgEl) avgEl.textContent = avgDisplay;
      if (cntEl) cntEl.textContent = `· Communauté (${countDisplay})`;
    };

    const sendVoteToServer = async ({ activityKey, rating }) => {
      if (!COMMUNITY_API_URL) return null;
      try {
        const response = await fetch(COMMUNITY_API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            page: pagePath,
            activityKey,
            rating,
            maxStars: MAX_STARS
          })
        });
        if (!response.ok) return null;
        return await response.json();
      } catch (_) {
        return null;
      }
    };

    const fetchDestinationStatsFromServer = async () => {
      if (!COMMUNITY_API_URL) {
        renderDestinationSummaryRating(computeFallbackStats());
        return;
      }
      try {
        const url = `${COMMUNITY_API_URL}?page=${encodeURIComponent(pagePath)}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Network response not ok");
        const data = await response.json();
        if (typeof data.destinationAvg5 === "number") {
          renderDestinationSummaryRating({
            avg5: data.destinationAvg5,
            count: Number(data.destinationVoteCount) || 0
          });
        }
      } catch (_) {
        renderDestinationSummaryRating(computeFallbackStats());
      }
    };

    const attachFiveStars = (item, idx = 0) => {
      const contentEl = item.querySelector(".activity-content");
      if (!contentEl || item.querySelector(".activity-star-rating")) return;

      const actKey = getActivityRatingKey(item, idx);
      let myStar = Math.max(0, Math.min(MAX_STARS, Number(myVotes[actKey]) || 0));

      const box = document.createElement("div");
      box.className = "activity-star-rating";
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", `Note sur ${MAX_STARS} étoiles`);

      box.innerHTML = `
        ${[1, 2, 3, 4, 5]
          .map(
            (starVal) => `
              <button
                type="button"
                class="star-rate-btn"
                data-star="${starVal}"
                aria-label="${starVal} étoile${starVal > 1 ? "s" : ""}"
                title="${starVal} / ${MAX_STARS}"
              >★</button>
            `
          )
          .join("")}
        <span class="star-rate-value">${myStar > 0 ? `${myStar}/${MAX_STARS}` : ""}</span>
      `;

      const paint = (val) => {
        box.querySelectorAll(".star-rate-btn").forEach((btn) => {
          const s = Number(btn.getAttribute("data-star"));
          btn.classList.toggle("is-filled", s <= val);
        });
        const valSpan = box.querySelector(".star-rate-value");
        if (valSpan) {
          valSpan.textContent = val > 0 ? `${val}/${MAX_STARS}` : "";
        }
      };

      paint(myStar);

      box.querySelectorAll(".star-rate-btn").forEach((btn) => {
        btn.addEventListener("mouseenter", () => paint(Number(btn.getAttribute("data-star")) || 0));

        btn.addEventListener("click", async (e) => {
          e.preventDefault();
          e.stopPropagation();

          const clicked = Number(btn.getAttribute("data-star")) || 0;
          myStar = myStar === clicked ? 0 : clicked;

          if (myStar === 0) {
            delete myVotes[actKey];
            delete localPool[actKey];
          } else {
            myVotes[actKey] = myStar;
            localPool[actKey] = { avg5: myStar, count: 1 };
          }

          saveLocalState();
          paint(myStar);
          renderDestinationSummaryRating(computeFallbackStats());
          if (typeof onLocalUpdate === "function") onLocalUpdate();

          const serverRes = await sendVoteToServer({
            activityKey: actKey,
            rating: myStar
          });

          if (serverRes && typeof serverRes.destinationAvg5 === "number") {
            renderDestinationSummaryRating({
              avg5: serverRes.destinationAvg5,
              count: Number(serverRes.destinationVoteCount) || 0
            });
          }
        });
      });

      box.addEventListener("mouseleave", () => paint(myStar));

      const metaEl = contentEl.querySelector(".activity-meta");
      if (metaEl) {
        contentEl.insertBefore(box, metaEl);
      } else {
        contentEl.appendChild(box);
      }
    };

    document.querySelectorAll(".activity-item").forEach((item, idx) => {
      attachFiveStars(item, idx);
    });

    fetchDestinationStatsFromServer();

    return {
      attachFiveStars,
      refreshStats: fetchDestinationStatsFromServer
    };
  };

  const communityRatings = initCommunityFiveStarRatings({
    onLocalUpdate: () => {
      updateCountrySummaryPercentage();
    }
  });

  // --- 10. Pop-up commentaires par activité ---
  const COMMENTS_API_URL = "";
  const commentsStorageKey = "activity_comments_v1_" + window.location.pathname;
  const commentAuthorStorageKey = "activity_comment_author_v1";

  let commentsByActivity = {};
  try {
    commentsByActivity = JSON.parse(localStorage.getItem(commentsStorageKey) || "{}");
    if (!commentsByActivity || typeof commentsByActivity !== "object" || Array.isArray(commentsByActivity)) {
      commentsByActivity = {};
    }
  } catch (_) {
    commentsByActivity = {};
  }

  let savedAuthorName = "";
  try {
    savedAuthorName = localStorage.getItem(commentAuthorStorageKey) || "";
  } catch (_) {}

  const persistComments = () => {
    try {
      localStorage.setItem(commentsStorageKey, JSON.stringify(commentsByActivity));
    } catch (_) {}
  };

  const formatCommentDate = (isoString) => {
    const d = isoString ? new Date(isoString) : new Date();
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const sendCommentToServer = async ({ activityKey, comment }) => {
    if (!COMMENTS_API_URL) return null;
    try {
      const res = await fetch(COMMENTS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page: window.location.pathname,
          activityKey,
          comment
        })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    }
  };

  let commentModalBackdrop = document.getElementById("activity-comment-modal-backdrop");
  if (!commentModalBackdrop) {
    commentModalBackdrop = document.createElement("div");
    commentModalBackdrop.id = "activity-comment-modal-backdrop";
    commentModalBackdrop.className = "region-modal-backdrop";
    commentModalBackdrop.hidden = true;
    commentModalBackdrop.innerHTML = `
      <div class="region-modal-card comment-modal-card" role="dialog" aria-modal="true" aria-labelledby="comment-modal-title">
        <div class="region-modal-header">
          <div>
            <h3 id="comment-modal-title">💬 Commentaires</h3>
            <p class="region-panel-sub" id="comment-modal-activity-title">—</p>
          </div>
          <button type="button" class="region-close-btn" id="comment-modal-close" aria-label="Fermer">✕</button>
        </div>

        <div id="comment-modal-list-view" class="comment-list-view">
          <div id="comment-modal-list" class="comment-list-container"></div>
          <div class="comment-list-footer">
            <button type="button" class="poi-submit-btn comment-add-trigger-btn" id="comment-open-form-btn">
              + Ajouter un commentaire
            </button>
          </div>
        </div>

        <form id="comment-modal-form-view" class="poi-form comment-form-view" hidden>
          <button type="button" class="back-continents-btn comment-back-list-btn" id="comment-back-to-list-btn">
            ← Retour aux commentaires
          </button>
          <label class="poi-field">
            <span>Ton prénom / pseudo (optionnel)</span>
            <input
              type="text"
              id="comment-modal-author"
              maxlength="40"
              placeholder="Voyageur"
            >
          </label>
          <label class="poi-field">
            <span>Ton commentaire *</span>
            <textarea
              id="comment-modal-text"
              rows="3"
              maxlength="600"
              required
              placeholder="Partage un conseil, une heure d'arrivée, un bon plan..."
            ></textarea>
          </label>
          <p class="comment-modal-feedback" id="comment-modal-feedback" hidden></p>
          <div class="poi-actions">
            <button type="submit" class="poi-submit-btn" id="comment-modal-submit">Publier</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(commentModalBackdrop);
  }

  const commentModalActivityEl = document.getElementById("comment-modal-activity-title");
  const commentModalListView = document.getElementById("comment-modal-list-view");
  const commentModalListEl = document.getElementById("comment-modal-list");
  const commentOpenFormBtn = document.getElementById("comment-open-form-btn");
  const commentFormView = document.getElementById("comment-modal-form-view");
  const commentBackToListBtn = document.getElementById("comment-back-to-list-btn");
  const commentAuthorInput = document.getElementById("comment-modal-author");
  const commentTextInput = document.getElementById("comment-modal-text");
  const commentFeedbackEl = document.getElementById("comment-modal-feedback");

  let activeCommentContext = null;
  const commentButtonUpdaters = new Map();

  const switchCommentModalView = (viewName) => {
    const showForm = viewName === "form";
    if (commentModalListView) commentModalListView.hidden = showForm;
    if (commentFormView) commentFormView.hidden = !showForm;
    if (commentFeedbackEl) {
      commentFeedbackEl.hidden = true;
      commentFeedbackEl.textContent = "";
    }
    if (showForm) {
      if (commentAuthorInput) commentAuthorInput.value = savedAuthorName || "";
      if (commentTextInput) commentTextInput.value = "";
      setTimeout(() => commentTextInput?.focus(), 40);
    }
  };

  const renderCommentModalList = () => {
    if (!activeCommentContext || !commentModalListEl) return;
    const { actKey } = activeCommentContext;
    const list = commentsByActivity[actKey] || [];

    const updater = commentButtonUpdaters.get(actKey);
    if (typeof updater === "function") updater();

    if (list.length === 0) {
      commentModalListEl.innerHTML = `<p class="comment-empty-text">Aucun commentaire présent</p>`;
      return;
    }

    commentModalListEl.innerHTML = list
      .map(
        (c) => `
          <div class="comment-entry-card" data-comment-id="${escapeAttr(c.id)}">
            <div class="comment-entry-header">
              <strong>${escapeAttr(c.author || "Voyageur")}</strong>
              <span>${escapeAttr(formatCommentDate(c.createdAt))}</span>
              <button
                type="button"
                class="activity-comment-delete-btn"
                data-delete-comment="${escapeAttr(c.id)}"
                title="Supprimer ce commentaire"
                aria-label="Supprimer ce commentaire"
              >✕</button>
            </div>
            <p class="comment-entry-text">${escapeAttr(c.text)}</p>
          </div>
        `
      )
      .join("");

    commentModalListEl.querySelectorAll("[data-delete-comment]").forEach((delBtn) => {
      delBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const cid = delBtn.getAttribute("data-delete-comment");
        commentsByActivity[actKey] = (commentsByActivity[actKey] || []).filter((c) => c.id !== cid);
        persistComments();
        renderCommentModalList();
      });
    });
  };

  const openCommentModal = (actKey, activityTitle) => {
    activeCommentContext = { actKey, activityTitle };
    if (commentModalActivityEl) {
      commentModalActivityEl.textContent = activityTitle || "Activité";
    }
    switchCommentModalView("list");
    renderCommentModalList();

    commentModalBackdrop.hidden = false;
    commentModalBackdrop.classList.add("is-open");
    document.body.classList.add("modal-open");
  };

  const closeCommentModal = () => {
    commentModalBackdrop.hidden = true;
    commentModalBackdrop.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    activeCommentContext = null;
  };

  document.getElementById("comment-modal-close")?.addEventListener("click", closeCommentModal);
  commentModalBackdrop.addEventListener("click", (e) => {
    if (e.target === commentModalBackdrop) closeCommentModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && commentModalBackdrop && !commentModalBackdrop.hidden) {
      closeCommentModal();
    }
  });

  commentOpenFormBtn?.addEventListener("click", () => {
    switchCommentModalView("form");
  });

  commentBackToListBtn?.addEventListener("click", () => {
    switchCommentModalView("list");
  });

  commentFormView?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!activeCommentContext) return;

    const cleanText = commentTextInput?.value?.trim() || "";
    if (!cleanText) return;

    const cleanAuthor = (commentAuthorInput?.value?.trim() || "Voyageur").slice(0, 40);
    if (commentAuthorInput?.value?.trim()) {
      savedAuthorName = commentAuthorInput.value.trim();
      try {
        localStorage.setItem(commentAuthorStorageKey, savedAuthorName);
      } catch (_) {}
    }

    const newComment = {
      id: "cmt_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      author: cleanAuthor,
      text: cleanText,
      createdAt: new Date().toISOString()
    };

    const { actKey } = activeCommentContext;
    commentsByActivity[actKey] = [...(commentsByActivity[actKey] || []), newComment];
    persistComments();

    switchCommentModalView("list");
    renderCommentModalList();

    await sendCommentToServer({ activityKey: actKey, comment: newComment });
  });

  attachActivityComments = (item, fallbackIdx = 0) => {
    const titleEl = item.querySelector(".activity-title");
    if (!titleEl) return;

    const actKey = getActivityRatingKey(item, fallbackIdx);
    if (!Array.isArray(commentsByActivity[actKey])) {
      commentsByActivity[actKey] = [];
    }

    let titleRow = item.querySelector(".activity-title-row");
    if (!titleRow) {
      titleRow = document.createElement("div");
      titleRow.className = "activity-title-row";
      titleEl.parentNode.insertBefore(titleRow, titleEl);
      titleRow.appendChild(titleEl);
    }

    let actionsBox = titleRow.querySelector(".poi-item-actions");
    if (!actionsBox) {
      actionsBox = document.createElement("div");
      actionsBox.className = "poi-item-actions";
      titleRow.appendChild(actionsBox);
    }

    let commentBtn = actionsBox.querySelector(".comment-activity-btn");
    if (!commentBtn) {
      commentBtn = document.createElement("button");
      commentBtn.type = "button";
      commentBtn.className = "comment-activity-btn";
      commentBtn.title = "Voir ou ajouter des commentaires";
      actionsBox.appendChild(commentBtn);
    }

    const syncButtonLabel = () => {
      const count = (commentsByActivity[actKey] || []).length;
      commentBtn.textContent = `💬 Commenter (${count})`;
      commentBtn.classList.toggle("has-comments", count > 0);
    };

    commentButtonUpdaters.set(actKey, syncButtonLabel);
    syncButtonLabel();

    commentBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCommentModal(actKey, titleEl.textContent.trim());
    });
  };

  document.querySelectorAll(".activity-item").forEach((item, idx) => {
    attachActivityComments(item, idx);
  });

  if (map && typeof L !== "undefined" && destinationSections.length > 0) {
    const customActivitiesKey = "custom_activities_" + window.location.pathname;
    const confirmationsKey = "poi_confirmed_ids_" + window.location.pathname;
    const REQUIRED_CONFIRMATIONS = 3;

    let isAddPinMode = false;
    let pendingCoords = null;

    let customActivities = [];
    try {
      customActivities = JSON.parse(localStorage.getItem(customActivitiesKey) || "[]");
    } catch (_) {
      customActivities = [];
    }

    let confirmedByMe = [];
    try {
      confirmedByMe = JSON.parse(localStorage.getItem(confirmationsKey) || "[]");
    } catch (_) {
      confirmedByMe = [];
    }

    const persistCustomActivities = () => {
      try {
        localStorage.setItem(customActivitiesKey, JSON.stringify(customActivities));
      } catch (_) {}
    };

    const persistConfirmedByMe = () => {
      try {
        localStorage.setItem(confirmationsKey, JSON.stringify(confirmedByMe));
      } catch (_) {}
    };

    const getVerificationMeta = (act) => {
      const count = Math.max(0, Number(act.confirmations) || 0);
      const isVerified = count >= REQUIRED_CONFIRMATIONS;
      return {
        count,
        isVerified,
        label: isVerified
          ? `✓ Vérifié (${count}/${REQUIRED_CONFIRMATIONS})`
          : `🔍 À vérifier (${count}/${REQUIRED_CONFIRMATIONS})`
      };
    };

    const syncDeleteButtonVisibility = (labelEl, isVerified) => {
      const delBtn = labelEl.querySelector(".delete-custom-poi-btn");
      if (delBtn) {
        delBtn.hidden = Boolean(isVerified);
      }
    };

    let addModalBackdrop = document.getElementById("add-poi-modal-backdrop");
    if (!addModalBackdrop) {
      addModalBackdrop = document.createElement("div");
      addModalBackdrop.id = "add-poi-modal-backdrop";
      addModalBackdrop.className = "region-modal-backdrop";
      addModalBackdrop.hidden = true;
      addModalBackdrop.innerHTML = `
        <div class="region-modal-card poi-modal-card" role="dialog" aria-modal="true" aria-labelledby="add-poi-title">
          <div class="region-modal-header">
            <div>
              <h3 id="add-poi-title">➕ Ajouter un lieu sur la carte</h3>
              <p class="region-panel-sub" id="add-poi-coords">Coordonnées : —</p>
            </div>
            <button type="button" class="region-close-btn" id="add-poi-close" aria-label="Fermer">✕</button>
          </div>
          <form id="add-poi-form" class="poi-form">
            <label class="poi-field">
              <span>Titre de l'activité / du lieu *</span>
              <input type="text" id="poi-title-input" required placeholder="Ex. Crique cachée, Marché local...">
            </label>
            <div class="poi-row-2">
              <label class="poi-field">
                <span>Région / Zone</span>
                <select id="poi-state-select"></select>
              </label>
              <label class="poi-field">
                <span>Sous-lieu (optionnel)</span>
                <select id="poi-subplace-select"></select>
              </label>
            </div>
            <div class="poi-row-2">
              <label class="poi-field">
                <span>Thème principal</span>
                <select id="poi-theme-select">
                  ${Object.entries(TAXONOMY)
                    .map(
                      ([tKey, tCfg]) =>
                        `<option value="${escapeAttr(tKey)}">${escapeAttr(tCfg.label)}</option>`
                    )
                    .join("")}
                </select>
              </label>
              <label class="poi-field">
                <span>Sous-thème</span>
                <select id="poi-subtheme-select"></select>
              </label>
            </div>
            <div class="poi-row-2">
              <label class="poi-field">
                <span>Budget estimé (€ / pers)</span>
                <input type="number" id="poi-price-input" min="0" step="1" value="0" placeholder="0 = Gratuit">
              </label>
              <label class="poi-field">
                <span>Durée</span>
                <input type="text" id="poi-duration-input" placeholder="Ex. 2h, Demi-journée">
              </label>
            </div>
            <div class="poi-row-2">
              <label class="poi-field">
                <span>Accès / Départ</span>
                <input type="text" id="poi-transport-input" placeholder="Ex. À pied, Bateau, Voiture">
              </label>
              <label class="poi-field">
                <span>Tags supplémentaires</span>
                <input type="text" id="poi-tags-input" placeholder="Ex. coucher-de-soleil, famille, baleines">
              </label>
            </div>
            <label class="poi-field">
              <span>Notes / Résumé</span>
              <textarea id="poi-summary-input" rows="2" placeholder="Ce qu'il ne faut pas rater, bon plan..."></textarea>
            </label>
            <div class="poi-actions">
              <button type="button" class="modal-bulk-btn" id="add-poi-cancel">Annuler</button>
              <button type="submit" class="poi-submit-btn">Enregistrer le lieu</button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(addModalBackdrop);
    }

    const poiCoordsEl = document.getElementById("add-poi-coords");
    const poiForm = document.getElementById("add-poi-form");
    const poiTitleInput = document.getElementById("poi-title-input");
    const poiStateSelect = document.getElementById("poi-state-select");
    const poiSubplaceSelect = document.getElementById("poi-subplace-select");
    const poiThemeSelect = document.getElementById("poi-theme-select");
    const poiSubthemeSelect = document.getElementById("poi-subtheme-select");
    const poiPriceInput = document.getElementById("poi-price-input");
    const poiDurationInput = document.getElementById("poi-duration-input");
    const poiTransportInput = document.getElementById("poi-transport-input");
    const poiTagsInput = document.getElementById("poi-tags-input");
    const poiSummaryInput = document.getElementById("poi-summary-input");

    const populateSubthemeOptions = (themeKey, selectedSubKey = "") => {
      if (!poiSubthemeSelect) return;
      const subs = TAXONOMY[themeKey]?.subthemes || {};
      const entries = Object.entries(subs);
      poiSubthemeSelect.innerHTML = entries
        .map(([sKey, sCfg]) => `<option value="${escapeAttr(sKey)}">${escapeAttr(sCfg.label)}</option>`)
        .join("");
      if (selectedSubKey && subs[selectedSubKey]) {
        poiSubthemeSelect.value = selectedSubKey;
      }
    };

    poiThemeSelect?.addEventListener("change", () => {
      populateSubthemeOptions(poiThemeSelect.value);
    });

    const shortcutsGroup = document.querySelector(".panel-shortcuts-group");
    let addModeBtn = document.getElementById("toggle-add-poi-mode");
    if (shortcutsGroup && !addModeBtn) {
      addModeBtn = document.createElement("button");
      addModeBtn.type = "button";
      addModeBtn.id = "toggle-add-poi-mode";
      addModeBtn.className = "panel-shortcut-btn";
      addModeBtn.textContent = "➕ Ajouter";
      shortcutsGroup.appendChild(addModeBtn);
    }

    const setAddPinMode = (enabled) => {
      isAddPinMode = Boolean(enabled);
      if (addModeBtn) {
        addModeBtn.classList.toggle("is-active", isAddPinMode);
        addModeBtn.textContent = isAddPinMode ? "📍 Clique sur la carte..." : "➕ Ajouter";
      }
      if (realMapEl) {
        realMapEl.classList.toggle("is-picking-location", isAddPinMode);
      }
      if (isAddPinMode && mapLabelEl) {
        mapLabelEl.textContent = "Mode ajout : clique sur la carte à l'endroit souhaité";
      } else if (!isAddPinMode && typeof syncMapWithFilters === "function") {
        syncMapWithFilters();
      }
    };

    addModeBtn?.addEventListener("click", () => {
      isPanelMinimized = false;
      showMapInPanel = true;
      syncPanelShortcutsUI();
      setAddPinMode(!isAddPinMode);
    });

    const populateSubplaceOptions = (sectionId, selectedSubId = "") => {
      if (!poiSubplaceSelect) return;
      const sec = document.getElementById(sectionId);
      const subs = sec
        ? Array.from(sec.querySelectorAll(".subplace-group[data-subplace], .island-subgroup[data-island]"))
        : [];

      const options = [`<option value="">— Zone générale —</option>`];
      subs.forEach((sub) => {
        const id = sub.getAttribute("data-subplace") || sub.getAttribute("data-island") || "";
        const label =
          sub.getAttribute("data-subplace-label") ||
          sub.querySelector(".subplace-heading, .island-heading")?.textContent?.trim() ||
          id;
        if (id) {
          options.push(`<option value="${escapeAttr(id)}">${escapeAttr(label)}</option>`);
        }
      });

      poiSubplaceSelect.innerHTML = options.join("");
      if (selectedSubId) poiSubplaceSelect.value = selectedSubId;
    };

    const openAddPoiModal = (lat, lng) => {
      pendingCoords = {
        lat: Number(lat.toFixed(5)),
        lng: Number(lng.toFixed(5))
      };

      if (poiCoordsEl) {
        poiCoordsEl.textContent = `Coordonnées : ${pendingCoords.lat}, ${pendingCoords.lng}`;
      }
      if (poiTitleInput) poiTitleInput.value = "";
      if (poiPriceInput) poiPriceInput.value = "0";
      if (poiDurationInput) poiDurationInput.value = "";
      if (poiTransportInput) poiTransportInput.value = "";
      if (poiTagsInput) poiTagsInput.value = "";
      if (poiSummaryInput) poiSummaryInput.value = "";

      const firstSelectedTheme = Array.from(selectedThemes)[0];
      const defaultTheme = firstSelectedTheme && TAXONOMY[firstSelectedTheme] ? firstSelectedTheme : "aventure";
      if (poiThemeSelect) poiThemeSelect.value = defaultTheme;
      populateSubthemeOptions(
        defaultTheme,
        Array.from(selectedSubthemes)[0] || ""
      );

      if (poiStateSelect) {
        poiStateSelect.innerHTML = destinationSections
          .map((sec) => {
            const label =
              sec.getAttribute("data-map-label") ||
              sec.querySelector("h3")?.textContent?.trim() ||
              sec.id;
            return `<option value="${escapeAttr(sec.id)}">${escapeAttr(label)}</option>`;
          })
          .join("");

        const defaultSec =
          activeState !== "all" ? activeState : destinationSections[0]?.id || "";
        poiStateSelect.value = defaultSec;
        populateSubplaceOptions(
          defaultSec,
          activeSubplace !== "all" ? activeSubplace : ""
        );
      }

      addModalBackdrop.hidden = false;
      addModalBackdrop.classList.add("is-open");
      document.body.classList.add("modal-open");
      setTimeout(() => poiTitleInput?.focus(), 50);
    };

    const closeAddPoiModal = () => {
      addModalBackdrop.hidden = true;
      addModalBackdrop.classList.remove("is-open");
      document.body.classList.remove("modal-open");
      pendingCoords = null;
      setAddPinMode(false);
    };

    poiStateSelect?.addEventListener("change", () => {
      populateSubplaceOptions(poiStateSelect.value);
    });

    document.getElementById("add-poi-close")?.addEventListener("click", closeAddPoiModal);
    document.getElementById("add-poi-cancel")?.addEventListener("click", closeAddPoiModal);
    addModalBackdrop.addEventListener("click", (e) => {
      if (e.target === addModalBackdrop) closeAddPoiModal();
    });

    const renderCustomActivityItem = (act) => {
      const targetSection = document.getElementById(act.stateId) || destinationSections[0];
      if (!targetSection) return;

      if (targetSection.querySelector(`.activity-item[data-custom-id="${act.id}"]`)) return;

      const tax = resolveActivityTaxonomy(act);

      let container = targetSection;
      if (act.subplaceId) {
        const subEl = targetSection.querySelector(
          `.subplace-group[data-subplace="${act.subplaceId}"], .island-subgroup[data-island="${act.subplaceId}"]`
        );
        if (subEl) container = subEl;
      }

      let themeGroup = container.querySelector(`.theme-group[data-theme="${tax.theme}"]`);
      if (!themeGroup) {
        themeGroup = document.createElement("div");
        themeGroup.className = "theme-group is-expanded";
        themeGroup.setAttribute("data-theme", tax.theme);
        themeGroup.innerHTML = `
          <button type="button" class="theme-group-toggle" data-theme-toggle="${escapeAttr(tax.theme)}" aria-expanded="true">
            <span class="theme-title">${escapeAttr(themeLabels[tax.theme] || tax.theme)}</span>
            <span class="theme-group-meta">
              <span class="theme-count-badge">0</span>
              <span class="theme-chevron" aria-hidden="true">▾</span>
            </span>
          </button>
          <div class="theme-group-body"></div>
        `;
        themeGroup.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
          const expanded = !themeGroup.classList.contains("is-expanded");
          themeGroup.classList.toggle("is-expanded", expanded);
          themeGroup.querySelector("[data-theme-toggle]")?.setAttribute("aria-expanded", String(expanded));
        });
        container.appendChild(themeGroup);
      }

      const themeBody = themeGroup.querySelector(".theme-group-body") || themeGroup;
      let subthemeGroup = themeBody.querySelector(
        `.subtheme-group[data-theme="${tax.theme}"][data-subtheme="${tax.subtheme}"]`
      );
      if (!subthemeGroup) {
        subthemeGroup = document.createElement("div");
        subthemeGroup.className = "subtheme-group";
        subthemeGroup.setAttribute("data-theme", tax.theme);
        subthemeGroup.setAttribute("data-subtheme", tax.subtheme);
        subthemeGroup.innerHTML = `
          <div class="subtheme-header">
            <span class="subtheme-title">${escapeAttr(tax.subthemeLabel)}</span>
            <span class="subtheme-count">0</span>
          </div>
          <div class="subtheme-items"></div>
        `;
        themeBody.appendChild(subthemeGroup);
      }

      const subthemeItemsBox = subthemeGroup.querySelector(".subtheme-items") || subthemeGroup;
      const meta = getVerificationMeta(act);
      const alreadyConfirmed = confirmedByMe.includes(act.id);
      const priceText = act.price === 0 ? "Gratuit" : `~${act.price} €/p`;

      const targetSubLabel = act.subplaceId
        ? targetSection.querySelector(
            `.subplace-group[data-subplace="${act.subplaceId}"], .island-subgroup[data-island="${act.subplaceId}"]`
          )?.getAttribute("data-subplace-label") || ""
        : "";
      const targetRegionLabel =
        targetSection.getAttribute("data-map-label") ||
        targetSection.querySelector("h3")?.textContent?.trim() ||
        "";
      const targetCountryLabel = document.body.getAttribute("data-place-name") || "";
      const customMapsUrl = buildGoogleMapsUrl(
        act.title,
        targetSubLabel,
        targetRegionLabel,
        targetCountryLabel
      );

      const extraTags = tax.tags.filter((t) => t !== tax.theme && t !== tax.subtheme);

      const labelEl = document.createElement("label");
      labelEl.className = `check-item activity-item is-user-added ${meta.isVerified ? "is-verified-poi" : "is-unverified-poi"}`;
      labelEl.setAttribute("data-custom-id", act.id);
      labelEl.setAttribute("data-subplace", act.subplaceId || "");
      labelEl.setAttribute("data-theme", tax.theme);
      labelEl.setAttribute("data-subtheme", tax.subtheme);
      labelEl.setAttribute("data-tags", tax.tags.join(","));
      labelEl.setAttribute("data-importance", String(act.importance || 2));
      labelEl.setAttribute("data-lat", String(act.lat));
      labelEl.setAttribute("data-lng", String(act.lng));
      labelEl.setAttribute("data-price", String(act.price));

      labelEl.innerHTML = `
        <input type="checkbox">
        <div class="activity-content">
          <div class="activity-title-row">
            <span class="activity-title">${escapeAttr(act.title)}</span>
            <div class="poi-item-actions">
              <button
                type="button"
                class="verify-poi-btn ${meta.isVerified ? "is-verified" : ""} ${alreadyConfirmed ? "is-confirmed-by-me" : ""}"
                title="${alreadyConfirmed ? "Déjà confirmé sur cet appareil" : "Confirmer ce lieu"}"
              >
                ${alreadyConfirmed ? `✓ Confirmé (${meta.count}/${REQUIRED_CONFIRMATIONS})` : `👍 Valider (${meta.count}/${REQUIRED_CONFIRMATIONS})`}
              </button>
              <a
                class="google-maps-link-btn"
                href="${escapeAttr(customMapsUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                title="Ouvrir cet endroit dans Google Maps"
              >
                📍 Google Maps
              </a>
              <button
                type="button"
                class="report-activity-btn"
                title="Envoyer un message sur ce lieu"
              >
                🚩 Signaler
              </button>
              <button
                type="button"
                class="delete-custom-poi-btn"
                title="Supprimer ce lieu ajouté"
                ${meta.isVerified ? "hidden" : ""}
              >
                ✕
              </button>
            </div>
          </div>
          <div class="activity-details">
            <p class="activity-summary">${escapeAttr(act.summary || "Lieu ajouté depuis la carte.")}</p>
            <div class="activity-specs">
              ${act.duration ? `<span class="activity-spec">⏱️ <strong>Temps :</strong> ${escapeAttr(act.duration)}</span>` : ""}
              ${act.transport ? `<span class="activity-spec">🧭 <strong>Accès :</strong> ${escapeAttr(act.transport)}</span>` : ""}
              <span class="activity-spec">💶 <strong>Budget :</strong> ${escapeAttr(priceText)}</span>
              <span class="activity-spec">🛡️ <strong>Statut :</strong> ${escapeAttr(meta.label)}</span>
            </div>
          </div>
          <div class="activity-meta">
            <span class="activity-tag price-tag">${escapeAttr(priceText)}</span>
            <span class="activity-tag subtheme-tag">${escapeAttr(tax.subthemeLabel)}</span>
            ${extraTags.slice(0, 3).map((tg) => `<span class="activity-tag extra-tag">#${escapeAttr(tg)}</span>`).join("")}
            <span class="activity-tag verify-status-tag ${meta.isVerified ? "is-verified" : "is-unverified"}">${escapeAttr(meta.label)}</span>
            ${act.duration ? `<span class="activity-tag duration-tag">⏱️ ${escapeAttr(act.duration)}</span>` : ""}
            ${act.transport ? `<span class="activity-tag transport-tag">${escapeAttr(act.transport)}</span>` : ""}
          </div>
        </div>
      `;

      syncDeleteButtonVisibility(labelEl, meta.isVerified);

      const verifyBtn = labelEl.querySelector(".verify-poi-btn");
      verifyBtn?.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (confirmedByMe.includes(act.id)) {
          return;
        }

        const targetAct = customActivities.find((item) => item.id === act.id);
        if (!targetAct) return;

        targetAct.confirmations = (Number(targetAct.confirmations) || 0) + 1;
        confirmedByMe.push(act.id);

        persistCustomActivities();
        persistConfirmedByMe();

        const nextMeta = getVerificationMeta(targetAct);
        labelEl.classList.toggle("is-verified-poi", nextMeta.isVerified);
        labelEl.classList.toggle("is-unverified-poi", !nextMeta.isVerified);
        syncDeleteButtonVisibility(labelEl, nextMeta.isVerified);

        verifyBtn.classList.add("is-confirmed-by-me");
        verifyBtn.classList.toggle("is-verified", nextMeta.isVerified);
        verifyBtn.textContent = `✓ Confirmé (${nextMeta.count}/${REQUIRED_CONFIRMATIONS})`;
        verifyBtn.title = "Déjà confirmé sur cet appareil";

        const statusTag = labelEl.querySelector(".verify-status-tag");
        if (statusTag) {
          statusTag.textContent = nextMeta.label;
          statusTag.classList.toggle("is-verified", nextMeta.isVerified);
          statusTag.classList.toggle("is-unverified", !nextMeta.isVerified);
        }

        const statusSpec = Array.from(labelEl.querySelectorAll(".activity-spec")).find((el) =>
          el.textContent.includes("Statut :")
        );
        if (statusSpec) {
          statusSpec.innerHTML = `🛡️ <strong>Statut :</strong> ${escapeAttr(nextMeta.label)}`;
        }
      });

      labelEl.querySelector(".report-activity-btn")?.addEventListener("click", (e) => {
        const currentAct = customActivities.find((item) => item.id === act.id) || act;
        handleReportButtonClick(e, {
          customId: act.id,
          title: currentAct.title,
          lat: currentAct.lat,
          lng: currentAct.lng,
          confirmations: currentAct.confirmations || 0
        });
      });

      labelEl.querySelector(".delete-custom-poi-btn")?.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const currentAct = customActivities.find((item) => item.id === act.id);
        if (currentAct && getVerificationMeta(currentAct).isVerified) {
          return;
        }
        customActivities = customActivities.filter((item) => item.id !== act.id);
        confirmedByMe = confirmedByMe.filter((id) => id !== act.id);
        persistCustomActivities();
        persistConfirmedByMe();
        labelEl.remove();
        if (typeof applyDestinationFilters === "function") applyDestinationFilters();
        updateCountrySummaryPercentage();
      });

      const box = labelEl.querySelector("input[type='checkbox']");
      labelEl.addEventListener("click", (e) => {
        if (e.target.closest(INTERACTIVE_ITEM_SELECTOR)) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();

        if (box.checked) {
          box.checked = false;
          labelEl.classList.remove("is-done", "is-preview");
          syncMapWithFilters();
          updateFilterStatus();
          updateCountrySummaryPercentage();
          return;
        }

        if (!labelEl.classList.contains("is-preview")) {
          document.querySelectorAll(".activity-item.is-preview").forEach((el) => el.classList.remove("is-preview"));
          labelEl.classList.add("is-preview");
          focusActivityOnMap(labelEl);
          scrollItemIntoMobileComfort(labelEl);
        } else {
          labelEl.classList.remove("is-preview");
          box.checked = true;
          labelEl.classList.add("is-done");
          syncMapWithFilters();
          updateFilterStatus();
          updateCountrySummaryPercentage();
        }
      });

      if (communityRatings?.attachFiveStars) {
        communityRatings.attachFiveStars(labelEl, customActivities.length);
      }
      attachActivityComments(labelEl, customActivities.length);
      subthemeItemsBox.appendChild(labelEl);
    };

    customActivities.forEach(renderCustomActivityItem);
    updateCountrySummaryPercentage();

    poiForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!pendingCoords) return;
      const title = poiTitleInput?.value?.trim();
      if (!title) return;

      const parsedTags = (poiTagsInput?.value || "")
        .split(",")
        .map((t) => normalizeText(t).replace(/\s+/g, "-"))
        .filter(Boolean);

      const newAct = {
        id: "poi_" + Date.now(),
        title,
        stateId: poiStateSelect?.value || destinationSections[0]?.id || "",
        subplaceId: poiSubplaceSelect?.value || "",
        theme: poiThemeSelect?.value || "aventure",
        subtheme: poiSubthemeSelect?.value || "",
        tags: parsedTags,
        importance: 2,
        price: Math.max(0, Number(poiPriceInput?.value) || 0),
        duration: poiDurationInput?.value?.trim() || "",
        transport: poiTransportInput?.value?.trim() || "",
        summary: poiSummaryInput?.value?.trim() || "",
        lat: pendingCoords.lat,
        lng: pendingCoords.lng,
        confirmations: 0
      };

      customActivities.push(newAct);
      persistCustomActivities();
      renderCustomActivityItem(newAct);
      closeAddPoiModal();

      if (typeof applyDestinationFilters === "function") {
        applyDestinationFilters();
      }
      updateCountrySummaryPercentage();
    });

    map.on("click", (e) => {
      if (!isAddPinMode) return;
      openAddPoiModal(e.latlng.lat, e.latlng.lng);
    });
  }

  hideEmptySubthemes();
  updateCountrySummaryPercentage();
  updateFilterStatus();
});

/* --- MODALE GUIDE TRANSPORTS & CORRESPONDANCES --- */
(function initTransportGuideModal() {
  function ensureTransportModal() {
    let backdrop = document.getElementById("transport-guide-backdrop");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "transport-guide-backdrop";
    backdrop.className = "region-modal-backdrop";
    backdrop.hidden = true;
    backdrop.innerHTML = `
      <div class="region-modal-card" style="max-width: 720px;" role="dialog" aria-modal="true" aria-labelledby="transport-modal-title">
        <div class="region-modal-header">
          <div>
            <h3 id="transport-modal-title">Transports & liaisons</h3>
            <p class="region-panel-sub" id="transport-modal-subtitle"></p>
          </div>
          <button type="button" class="region-close-btn" id="transport-modal-close" aria-label="Fermer">✕</button>
        </div>
        <div class="region-modal-list" id="transport-modal-body" style="gap: 1rem;"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const closeBtn = backdrop.querySelector("#transport-modal-close");
    function closeModal() {
      backdrop.hidden = true;
      document.body.classList.remove("modal-open");
    }

    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !backdrop.hidden) closeModal();
    });

    return backdrop;
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-transport]");
    if (!trigger) return;

    const guideKey = trigger.getAttribute("data-open-transport");
    const guide = window.TRANSPORT_GUIDES && window.TRANSPORT_GUIDES[guideKey];
    if (!guide) return;

    const backdrop = ensureTransportModal();
    const titleEl = backdrop.querySelector("#transport-modal-title");
    const subEl = backdrop.querySelector("#transport-modal-subtitle");
    const bodyEl = backdrop.querySelector("#transport-modal-body");

    titleEl.textContent = guide.countryTitle || "Transports & liaisons";
    subEl.textContent = guide.subtitle || "";

    bodyEl.innerHTML = (guide.archipelagos || [])
      .map((arch) => {
        const islandsHtml = (arch.islands || [])
          .map((isl) => `
            <div class="practical-card" style="margin-bottom: 0.6rem;">
              <h4>${isl.name}</h4>
              <p><strong>Inter-îles / accès :</strong> ${isl.interIsland}</p>
              <p style="margin-top: 4px;"><strong>Sur place :</strong> ${isl.local}</p>
              ${isl.tips ? `<p style="margin-top: 4px;"><strong>Conseil :</strong> ${isl.tips}</p>` : ""}
            </div>
          `)
          .join("");

        return `
          <div>
            <h4 style="color: var(--accent); margin-bottom: 0.5rem; font-size: 1rem;">${arch.name}</h4>
            ${islandsHtml}
          </div>
        `;
      })
      .join("");

    backdrop.hidden = false;
    document.body.classList.add("modal-open");
  });
})();

// --- TÉLÉCHARGEMENT HORS LIGNE (PAGE + TUILES CARTE) ---
function lon2tile(lon, zoom) {
  return Math.floor(((lon + 180) / 360) * Math.pow(2, zoom));
}

function lat2tile(lat, zoom) {
  const rad = (lat * Math.PI) / 180;
  return Math.floor(
    ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) *
      Math.pow(2, zoom)
  );
}

function buildTransportGuideFromData(data) {
  const groups = data && (data.regions || data.archipels || data.states || data.provinces || data.zones);
  if (!data || !Array.isArray(groups)) return null;
  return {
    countryTitle: `Transports — ${data.country || "Destination"}`,
    subtitle: data.currency ? `Devise de référence : ${data.currency} (${data.symbol || ""})` : "",
    archipelagos: [
      {
        name: data.country || "Régions",
        islands: groups.map((reg) => ({
          name: reg.label || reg.id,
          interIsland:
            (reg.routes || [])
              .map((r) => `${r.from} → ${r.to} (${r.mode}, ${r.duration})`)
              .join(" • ") || "—",
          local: reg.summary || "",
          tips: (reg.routes || [])
            .map((r) => {
              const prix = typeof r.priceEur === "number" ? `~${r.priceEur} €` : "";
              return [r.to, prix, r.notes].filter(Boolean).join(" : ");
            })
            .join(" | ")
        }))
      }
    ]
  };
}

function getTileUrlTemplate(mapInstance) {
  let template = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
  if (!mapInstance || typeof mapInstance.eachLayer !== "function") return template;
  mapInstance.eachLayer((layer) => {
    if (layer && typeof layer.getTileUrl === "function" && layer._url) {
      template = layer._url;
    }
  });
  return template;
}

async function downloadDestinationOffline(btn, mapInstance) {
  if (!("caches" in window)) {
    alert("Ton navigateur ne supporte pas le mode hors ligne.");
    return;
  }

  btn.disabled = true;
  btn.textContent = "⏳ Préparation...";

  try {
    const siteCache = await caches.open("carnet-voyage-v1");
    const pageAssets = [window.location.href];

    document.querySelectorAll('link[rel="stylesheet"], script[src]').forEach((el) => {
      const url = el.href || el.src;
      if (url) pageAssets.push(url);
    });

    await Promise.allSettled(
      pageAssets.map(async (url) => {
        const res = await fetch(url);
        if (res.ok) await siteCache.put(url, res);
      })
    );

    if (mapInstance) {
      const bounds = mapInstance.getBounds();
      const north = bounds.getNorth();
      const south = bounds.getSouth();
      const east = bounds.getEast();
      const west = bounds.getWest();

      const minZoom = Math.max(5, Math.floor(mapInstance.getZoom()));
      const maxZoom = Math.min(14, minZoom + 5);
      const urlTemplate = getTileUrlTemplate(mapInstance);
      const subdomains = ["a", "b", "c"];
      const tileUrls = [];

      for (let z = minZoom; z <= maxZoom; z++) {
        const xMin = lon2tile(west, z);
        const xMax = lon2tile(east, z);
        const yMin = lat2tile(north, z);
        const yMax = lat2tile(south, z);

        for (let x = xMin; x <= xMax; x++) {
          for (let y = yMin; y <= yMax; y++) {
            const s = subdomains[(x + y) % subdomains.length];
            const tileUrl = urlTemplate
              .replace("{s}", s)
              .replace("{z}", z)
              .replace("{x}", x)
              .replace("{y}", y)
              .replace("{r}", "");
            tileUrls.push(tileUrl);
          }
        }
      }

      const limitedTiles = tileUrls.slice(0, 800);
      const tileCache = await caches.open("carnet-carte-tuiles-v1");
      let done = 0;

      const batchSize = 10;
      for (let i = 0; i < limitedTiles.length; i += batchSize) {
        const batch = limitedTiles.slice(i, i + batchSize);
        await Promise.allSettled(
          batch.map(async (tileUrl) => {
            const alreadyCached = await tileCache.match(tileUrl);
            if (!alreadyCached) {
              const res = await fetch(tileUrl);
              if (res.ok) await tileCache.put(tileUrl, res);
            }
            done++;
          })
        );
        const pct = Math.round((done / limitedTiles.length) * 100);
        btn.textContent = `📥 Carte : ${pct}%`;
      }
    }

    localStorage.setItem(`offline_ready_${window.location.pathname}`, "true");
    btn.textContent = "✅ Disponible hors ligne";
    btn.classList.add("is-active");
  } catch (err) {
    console.error("Erreur téléchargement hors ligne :", err);
    btn.textContent = "❌ Réessayer";
  } finally {
    btn.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const offlineBtn = document.getElementById("btn-download-offline");
  if (!offlineBtn) return;

  if (localStorage.getItem(`offline_ready_${window.location.pathname}`) === "true") {
    offlineBtn.textContent = "✅ Disponible hors ligne";
    offlineBtn.classList.add("is-active");
  }

  offlineBtn.addEventListener("click", () => {
    const activeMap = window.destinationMap || window.map || null;
    downloadDestinationOffline(offlineBtn, activeMap);
  });
});

async function downloadHomeOffline(btn, worldMapInstance) {
  if (!("caches" in window)) {
    alert("Ton navigateur ne supporte pas le mode hors ligne.");
    return;
  }

  btn.disabled = true;
  btn.textContent = "⏳ Préparation...";

  try {
    const siteCache = await caches.open("carnet-voyage-v1");
    const homeAssets = [
      window.location.href,
      "./",
      "./index.html"
    ];

    document.querySelectorAll('link[rel="stylesheet"], script[src]').forEach((el) => {
      const url = el.href || el.src;
      if (url) homeAssets.push(url);
    });

    await Promise.allSettled(
      homeAssets.map(async (url) => {
        const res = await fetch(url);
        if (res.ok) await siteCache.put(url, res);
      })
    );

    const urlTemplate = worldMapInstance
      ? getTileUrlTemplate(worldMapInstance)
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
    const subdomains = ["a", "b", "c"];
    const tileUrls = [];

    for (let z = 2; z <= 5; z++) {
      const maxIndex = Math.pow(2, z) - 1;
      for (let x = 0; x <= maxIndex; x++) {
        for (let y = 0; y <= maxIndex; y++) {
          const s = subdomains[(x + y) % subdomains.length];
          const tileUrl = urlTemplate
            .replace("{s}", s)
            .replace("{z}", z)
            .replace("{x}", x)
            .replace("{y}", y)
            .replace("{r}", "");
          tileUrls.push(tileUrl);
        }
      }
    }

    const tileCache = await caches.open("carnet-carte-tuiles-v1");
    let done = 0;
    const batchSize = 12;

    for (let i = 0; i < tileUrls.length; i += batchSize) {
      const batch = tileUrls.slice(i, i + batchSize);
      await Promise.allSettled(
        batch.map(async (tileUrl) => {
          const alreadyCached = await tileCache.match(tileUrl);
          if (!alreadyCached) {
            const res = await fetch(tileUrl);
            if (res.ok) await tileCache.put(tileUrl, res);
          }
          done++;
        })
      );
      const pct = Math.round((done / tileUrls.length) * 100);
      btn.textContent = `📥 Carte : ${pct}%`;
    }

    localStorage.setItem("offline_ready_home", "true");
    btn.textContent = "✅ Accueil disponible hors ligne";
    btn.classList.add("is-active");
  } catch (err) {
    console.error("Erreur téléchargement accueil hors ligne :", err);
    btn.textContent = "❌ Réessayer";
  } finally {
    btn.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const homeOfflineBtn = document.getElementById("btn-download-home-offline");
  if (!homeOfflineBtn) return;

  if (localStorage.getItem("offline_ready_home") === "true") {
    homeOfflineBtn.textContent = "✅ Accueil disponible hors ligne";
    homeOfflineBtn.classList.add("is-active");
  }

  homeOfflineBtn.addEventListener("click", () => {
    const worldMap = window.visitorWorldMap || window.worldMap || window.map || null;
    downloadHomeOffline(homeOfflineBtn, worldMap);
  });
});
