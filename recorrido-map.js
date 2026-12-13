(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const isEnglish = document.documentElement.lang.toLowerCase().startsWith('en');
  const pick = (es, en) => isEnglish && en ? en : es;
  const SVG_SIZE = {
    width: 900,
    height: 600
  };
  const MAP_BOUNDS = {
    minLng: -12,
    maxLng: 36,
    minLat: 34,
    maxLat: 72
  };

  const eventLocations = [
    {
      id: "casino-estoril",
      name: "Casino Estoril",
      city: "Estoril / Cascais",
      country: "Portugal",
      countryEn: "Portugal",
      type: "Casino / Evento",
      typeEn: "Casino / Event",
      description: "Experiencia profesional en uno de los casinos más emblemáticos de Portugal.",
      descriptionEn: "Professional experience at one of Portugal's most iconic casinos.",
      markerOffset: { x: -8, y: -4 },
      realCoords: [38.7097, -9.3977],
      image: "/images/casinos/casino-estoril.webp"
    },
    {
      id: "casino-lisboa",
      name: "Casino Lisboa",
      city: "Lisboa",
      country: "Portugal",
      countryEn: "Portugal",
      type: "Casino / Evento",
      typeEn: "Casino / Event",
      description: "Participación en entorno profesional de casino en la capital portuguesa.",
      descriptionEn: "Worked in a professional casino environment in the Portuguese capital.",
      markerOffset: { x: 0, y: 0 },
      realCoords: [38.7676, -9.0940],
      image: "/images/casinos/casino-lisboa.webp"
    },
    {
      id: "casino-troia",
      name: "Casino Tróia",
      city: "Tróia",
      country: "Portugal",
      countryEn: "Portugal",
      type: "Casino / Evento",
      typeEn: "Casino / Event",
      description: "Experiencia en evento premium en la península de Tróia.",
      descriptionEn: "Premium event experience on the Tróia peninsula.",
      markerOffset: { x: 8, y: 8 },
      realCoords: [38.4939, -8.9037],
      image: "/images/casinos/casino-troia.webp"
    },
    {
      id: "casino-torrelodones",
      name: "Casino Gran Madrid Torrelodones",
      city: "Torrelodones / Madrid",
      country: "España",
      countryEn: "Spain",
      type: "Casino / Torneo",
      typeEn: "Casino / Tournament",
      description: "Experiencia profesional en casino y eventos de poker en Madrid.",
      descriptionEn: "Professional casino and poker event experience in Madrid.",
      realCoords: [40.5760, -3.9290],
      image: "/images/casinos/casino-torrelodones.webp"
    },
    {
      id: "casino-sevilla",
      name: "Casino de Sevilla",
      city: "Sevilla",
      cityEn: "Seville",
      country: "España",
      countryEn: "Spain",
      type: "Casino / Evento",
      typeEn: "Casino / Event",
      description: "Servicio profesional en casino y eventos privados en Andalucía.",
      descriptionEn: "Professional service at casino and private events in Andalusia.",
      realCoords: [37.3891, -5.9845],
      image: "/images/casinos/casino-sevilla.webp"
    },
    {
      id: "casino-barcelona",
      name: "Casino Barcelona",
      city: "Barcelona",
      country: "España",
      countryEn: "Spain",
      type: "Casino / Torneo",
      typeEn: "Casino / Tournament",
      description: "Experiencia profesional en eventos de poker y casino en Barcelona.",
      descriptionEn: "Professional experience at poker and casino events in Barcelona.",
      markerOffset: { x: 0, y: 0 },
      realCoords: [41.3870, 2.1967],
      image: "/images/casinos/casino-barcelona.webp"
    },
    {
      id: "casino-lloret",
      name: "Casino Lloret / Gran Casino Costa Brava",
      city: "Lloret de Mar",
      country: "España",
      countryEn: "Spain",
      type: "Casino / Evento",
      typeEn: "Casino / Event",
      description: "Servicio profesional en entorno de casino y eventos en la Costa Brava.",
      descriptionEn: "Professional service in a casino environment and events on the Costa Brava.",
      markerOffset: { x: 8, y: -6 },
      realCoords: [41.6992, 2.8457],
      image: "/images/casinos/casino-lloret.webp"
    },
    {
      id: "casino-peralada",
      name: "Casino Peralada",
      city: "Peralada",
      country: "España",
      countryEn: "Spain",
      type: "Casino / Torneo",
      typeEn: "Casino / Tournament",
      description: "Presencia profesional en casino y eventos de poker en el Empordà.",
      descriptionEn: "Professional presence at casino and poker events in the Empordà region.",
      markerOffset: { x: -6, y: -12 },
      realCoords: [42.3074, 3.0095],
      image: "/images/casinos/casino-peralada.webp"
    },
    {
      id: "kings-rozvadov",
      name: "King’s Resort Rozvadov",
      city: "Rozvadov",
      country: "República Checa",
      countryEn: "Czech Republic",
      type: "Casino / Torneo",
      typeEn: "Casino / Tournament",
      description: "Experiencia en uno de los grandes destinos europeos del poker en vivo.",
      descriptionEn: "Experience at one of Europe's leading live poker destinations.",
      markerOffset: { x: -7, y: 5 },
      realCoords: [49.6680, 12.5510],
      image: "/images/casinos/kings-rozvadov.webp"
    },
    {
      id: "karlovy-vary",
      name: "Karlovy Vary",
      city: "Karlovy Vary",
      country: "República Checa",
      countryEn: "Czech Republic",
      type: "Evento / Poker",
      typeEn: "Event / Poker",
      description: "Experiencia internacional en destino europeo vinculado a eventos premium.",
      descriptionEn: "International experience at a European destination linked to premium events.",
      markerOffset: { x: 7, y: -7 },
      realCoords: [50.2320, 12.8710],
      image: "/images/casinos/karlovy-vary.webp"
    },
    {
      id: "casino-malta",
      name: "Casino Malta / Dragonara Casino",
      city: "St. Julian’s",
      country: "Malta",
      countryEn: "Malta",
      type: "Casino / Torneo",
      typeEn: "Casino / Tournament",
      description: "Experiencia internacional en uno de los destinos clave del circuito mediterráneo.",
      descriptionEn: "International experience at one of the key destinations on the Mediterranean circuit.",
      markerOffset: { x: 0, y: -8 },
      realCoords: [35.9242, 14.4889],
      image: "/images/casinos/casino-malta.webp"
    },
    {
      id: "casino-chipre",
      name: "Merit Casino / Merit Royal Cyprus",
      city: "Kyrenia / Girne",
      country: "Chipre",
      countryEn: "Cyprus",
      type: "Casino / Evento internacional",
      typeEn: "Casino / International event",
      description: "Participación en entorno internacional de casino y eventos en Chipre.",
      descriptionEn: "Experience in an international casino and events environment in Cyprus.",
      markerOffset: { x: -12, y: -10 },
      realCoords: [35.3400, 33.3200],
      image: "/images/casinos/merit-cyprus.webp"
    }
  ];

  const routeConnections = [
    ["casino-barcelona", "casino-lloret"],
    ["casino-lloret", "casino-peralada"],
    ["casino-barcelona", "casino-torrelodones"],
    ["casino-torrelodones", "casino-sevilla"],
    ["casino-torrelodones", "casino-lisboa"],
    ["casino-lisboa", "casino-estoril"],
    ["casino-lisboa", "casino-troia"],
    ["casino-barcelona", "kings-rozvadov"],
    ["kings-rozvadov", "karlovy-vary"],
    ["casino-barcelona", "casino-malta"],
    ["casino-malta", "casino-chipre"]
  ];

  function projectRealCoords(realCoords) {
    const [lat, lng] = realCoords;
    return [
      ((lng - MAP_BOUNDS.minLng) / (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng)) * SVG_SIZE.width,
      ((MAP_BOUNDS.maxLat - lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat)) * SVG_SIZE.height
    ];
  }

  function projectVisualPosition(position) {
    return [
      ((position?.x ?? 50) / 100) * SVG_SIZE.width,
      ((position?.y ?? 50) / 100) * SVG_SIZE.height
    ];
  }

  function getSvgPoint(location) {
    const [x, y] = location.realCoords
      ? projectRealCoords(location.realCoords)
      : projectVisualPosition(location.position);
    const offset = location.markerOffset || { x: 0, y: 0 };

    return [x + offset.x, y + offset.y];
  }

  function createRoutePath(start, end, index) {
    const [x1, y1] = start;
    const [x2, y2] = end;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const distance = Math.hypot(dx, dy) || 1;
    const curveDirection = index % 2 === 0 ? -1 : 1;
    const curveStrength = Math.min(92, Math.max(34, distance * 0.18));
    const cx = (x1 + x2) / 2 - (dy / distance) * curveStrength * curveDirection;
    const cy = (y1 + y2) / 2 + (dx / distance) * curveStrength * curveDirection;
    const path = document.createElementNS(SVG_NS, 'path');

    path.setAttribute('class', 'map-route');
    path.setAttribute('d', `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`);
    path.setAttribute('pathLength', '1');
    path.style.setProperty('--route-delay', `${index * 120}ms`);
    return path;
  }

  function createMapMarker(x, y, location) {
    const marker = document.createElementNS(SVG_NS, 'g');
    marker.setAttribute('class', 'map-marker');
    marker.setAttribute('transform', `translate(${x}, ${y})`);
    marker.setAttribute('data-name', location.name);
    marker.setAttribute('data-city', pick(location.city, location.cityEn));
    marker.setAttribute('data-country', pick(location.country, location.countryEn));
    marker.setAttribute('data-type', pick(location.type, location.typeEn));
    marker.setAttribute('data-description', pick(location.description, location.descriptionEn));
    marker.setAttribute('data-image', location.image || '');
    marker.setAttribute('role', 'button');
    marker.setAttribute('tabindex', '0');
    marker.setAttribute('aria-label', `${location.name}, ${pick(location.city, location.cityEn)}, ${pick(location.country, location.countryEn)}`);

    const pulse = document.createElementNS(SVG_NS, 'circle');
    pulse.setAttribute('class', 'map-marker-pulse');
    pulse.setAttribute('cx', '0');
    pulse.setAttribute('cy', '0');
    pulse.setAttribute('r', '12');

    const ring = document.createElementNS(SVG_NS, 'circle');
    ring.setAttribute('class', 'map-marker-ring');
    ring.setAttribute('cx', '0');
    ring.setAttribute('cy', '0');
    ring.setAttribute('r', '6');

    const dot = document.createElementNS(SVG_NS, 'circle');
    dot.setAttribute('class', 'map-marker-dot');
    dot.setAttribute('cx', '0');
    dot.setAttribute('cy', '0');
    dot.setAttribute('r', '4');

    marker.append(pulse, ring, dot);
    return marker;
  }

  function showMapTooltip(marker) {
    const tooltip = document.getElementById('mapTooltip');
    const card = document.querySelector('.recorrido-map-card');
    if (!tooltip || !card) return;

    const imageMarkup = marker.dataset.image
      ? `<img src="${marker.dataset.image}" alt="${marker.dataset.name}" loading="lazy">`
      : '';

    const needContain = marker.dataset.name === 'Casino Peralada';

    tooltip.innerHTML = `
      <div class="tooltip-image-wrap${needContain ? ' contain' : ''}">
        ${imageMarkup}
        <span>${pick('Casino / Evento', 'Casino / Event')}</span>
      </div>
      <div class="tooltip-content">
        <h4>${marker.dataset.name}</h4>
        <div class="tooltip-meta">
          <span>${marker.dataset.city}</span>
          <span class="sep">·</span>
          <span>${marker.dataset.country}</span>
        </div>
        <span class="tooltip-type">${marker.dataset.type}</span>
        <p class="tooltip-desc">${marker.dataset.description}</p>
      </div>
    `;

    const image = tooltip.querySelector('.tooltip-image-wrap img');
    if (image) {
      image.addEventListener('error', () => {
        const wrapper = image.closest('.tooltip-image-wrap');
        if (wrapper) wrapper.classList.add('image-error');
        image.remove();
      }, { once: true });
    } else {
      const wrapper = tooltip.querySelector('.tooltip-image-wrap');
      if (wrapper) wrapper.classList.add('image-error');
    }

    const cardRect = card.getBoundingClientRect();
    const markerRect = marker.getBoundingClientRect();
    const tooltipWidth = Math.min(280, cardRect.width - 28);
    let left = markerRect.left - cardRect.left + 22;
    let top = markerRect.top - cardRect.top - 10;

    if (left + tooltipWidth > cardRect.width - 12) {
      left = markerRect.left - cardRect.left - tooltipWidth - 12;
    }

    tooltip.style.left = `${Math.max(12, left)}px`;
    tooltip.style.top = `${Math.max(12, Math.min(top, cardRect.height - 300))}px`;
    tooltip.classList.remove('hidden');
    tooltip.classList.add('visible');
  }

  function hideMapTooltip() {
    const tooltip = document.getElementById('mapTooltip');
    if (!tooltip) return;
    tooltip.classList.remove('visible');
    tooltip.classList.add('hidden');
  }

  function bindMarkerEvents(marker) {
    marker.addEventListener('mouseenter', () => showMapTooltip(marker));
    marker.addEventListener('mouseleave', hideMapTooltip);
    marker.addEventListener('focus', () => showMapTooltip(marker));
    marker.addEventListener('blur', hideMapTooltip);
    marker.addEventListener('click', (event) => {
      showMapTooltip(marker);
      event.stopPropagation();
    });
    marker.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        showMapTooltip(marker);
      }

      if (event.key === 'Escape') hideMapTooltip();
    });
  }

  function observeRouteAnimation() {
    const mapSection = document.getElementById('recorrido');
    if (!mapSection) return;

    if (!('IntersectionObserver' in window)) {
      mapSection.classList.add('routes-ready');
      return;
    }

    const routeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          mapSection.classList.add('routes-ready');
          routeObserver.disconnect();
        }
      });
    }, { threshold: 0.35 });

    routeObserver.observe(mapSection);
  }

  function renderMap() {
    const svg = document.getElementById('recorrido-map');
    const markersGroup = document.getElementById('map-markers');
    const routesGroup = document.getElementById('map-routes');
    const fallback = document.getElementById('map-fallback');

    if (!svg || !markersGroup || !routesGroup) {
      if (fallback) fallback.hidden = false;
      return;
    }

    try {
      const locationsById = new Map();

      if (fallback) fallback.hidden = true;
      markersGroup.replaceChildren();
      routesGroup.replaceChildren();

      eventLocations.forEach((location) => {
        if (!location.id || (!location.realCoords && !location.position)) return;
        locationsById.set(location.id, {
          ...location,
          coords: getSvgPoint(location)
        });
      });

      routeConnections.forEach(([fromId, toId], index) => {
        const from = locationsById.get(fromId);
        const to = locationsById.get(toId);
        if (!from || !to) return;
        routesGroup.appendChild(createRoutePath(from.coords, to.coords, index));
      });

      locationsById.forEach((location) => {
        const [x, y] = location.coords;
        const marker = createMapMarker(x, y, location);
        bindMarkerEvents(marker);
        markersGroup.appendChild(marker);
      });

      observeRouteAnimation();

      document.addEventListener('click', (event) => {
        if (!event.target.closest('.map-marker')) hideMapTooltip();
      });
    } catch (error) {
      if (fallback) fallback.hidden = false;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderMap);
  } else {
    renderMap();
  }
})();
