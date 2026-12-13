/* ==========================================================================
   MyLinks • Linkbio + Bento Híbrido con Editor Visual (#admin) y GitHub API
   HTML + CSS + Vanilla JS puro (sin dependencias)
   ========================================================================== */

(() => {
  'use strict';

  const DEFAULT_AVATAR =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 160'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23FF7A3D'/%3E%3Cstop offset='100%25' stop-color='%23FFB347'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='160' height='160' rx='80' fill='url(%23g)'/%3E%3Cpath d='M38 62 L52 28 L72 52 Z' fill='%2318181B'/%3E%3Cpath d='M122 62 L108 28 L88 52 Z' fill='%2318181B'/%3E%3Ccircle cx='80' cy='88' r='46' fill='%23FFF8EE' stroke='%2318181B' stroke-width='6'/%3E%3Ccircle cx='64' cy='80' r='6' fill='%2318181B'/%3E%3Ccircle cx='96' cy='80' r='6' fill='%2318181B'/%3E%3Cellipse cx='80' cy='95' rx='9' ry='6.5' fill='%2318181B'/%3E%3Cpath d='M71 108 Q80 116 89 108' fill='none' stroke='%2318181B' stroke-width='5' stroke-linecap='round'/%3E%3Ccircle cx='52' cy='93' r='6' fill='%23FF8FA3' opacity='0.65'/%3E%3Ccircle cx='108' cy='93' r='6' fill='%23FF8FA3' opacity='0.65'/%3E%3C/svg%3E";

  const DEFAULT_DATA = {
    profile: {
      name: 'SrPerril',
      bio: 'Mis tiendas, hallazgos seleccionados y enlaces personales en un solo lugar ⚡',
      avatar: DEFAULT_AVATAR,
      bannerMode: 'gradient',
      bannerColor: '#FF6B35',
      bannerGradient: 'linear-gradient(135deg, #13C1AC 0%, #FF7A3D 52%, #FFD166 100%)',
      bannerImage: ''
    },
    appearance: {
      style: 'neobrutalism',
      bgMode: 'animated',
      bgColor: '#FBF7F0',
      bgGrad1: '#FFE8D6',
      bgGrad2: '#D8F3DC',
      bgGrad3: '#E0E7FF',
      buttonColor: '#FFFFFF',
      accentColor: '#FF6B35'
    },
    links: [
      {
        id: 'link-wallapop',
        title: 'Mi perfil en Wallapop',
        subtitle: 'Tecnología, coleccionismo y oportunidades verificadas',
        url: 'https://es.wallapop.com/',
        format: 'button',
        active: true,
        featured: true,
        featuredTag: '🔥 Destacado',
        iconType: 'auto',
        customIcon: '',
        image: ''
      },
      {
        id: 'link-vinted',
        title: 'Mi armario en Vinted',
        subtitle: 'Moda, accesorios seleccionados y envío rápido',
        url: 'https://www.vinted.es/',
        format: 'bento-wide',
        active: true,
        featured: false,
        featuredTag: '✨ Destacado',
        iconType: 'auto',
        customIcon: '',
        image:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 260'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%2309B1BA'/%3E%3Cstop offset='100%25' stop-color='%2370E1D7'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='600' height='260' fill='url(%23bg)'/%3E%3Ccircle cx='510' cy='50' r='95' fill='%23FFFFFF' opacity='0.16'/%3E%3Ccircle cx='80' cy='220' r='110' fill='%23FFFFFF' opacity='0.12'/%3E%3Cg transform='translate(245,38)' stroke='%2318181B' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M55 24 C55 12 72 12 72 24 C72 32 62 36 55 42 L115 78 C122 82 119 94 110 94 L0 94 C-9 94 -12 82 -5 78 L55 42' fill='none'/%3E%3Cpath d='M16 94 L94 94 L104 176 L6 176 Z' fill='%23FFF8EE'/%3E%3Cpath d='M36 122 L74 122' stroke='%2309B1BA' stroke-width='7'/%3E%3Cpath d='M44 144 L66 144' stroke='%23FF6B35' stroke-width='7'/%3E%3C/g%3E%3C/svg%3E"
      }
    ]
  };

  const GH_STORAGE_KEY = 'mylinks_github_settings_v1';
  const DEFAULT_GH_CONFIG = {
    owner: 'SrPerril',
    repo: 'mylinks',
    branch: 'main',
    path: 'data.json',
    token: ''
  };

  /* ========================================================================
     CATÁLOGO DE ICONOS INTELIGENTES POR DOMINIO (SVG PURO)
     ======================================================================== */
  const BRAND_CATALOG = [
    {
      name: 'Wallapop',
      match: /wallapop\./i,
      bg: '#13C1AC',
      fg: '#0B2B26',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7l3.5 10L12 9.5 16.5 17 20 7"/></svg>'
    },
    {
      name: 'Vinted',
      match: /vinted\./i,
      bg: '#09B1BA',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5l6 14 6-14"/></svg>'
    },
    {
      name: 'Instagram',
      match: /(instagram\.com|instagr\.am)/i,
      bg: '#E1306C',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>'
    },
    {
      name: 'YouTube',
      match: /(youtube\.com|youtu\.be)/i,
      bg: '#FF0000',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z"/></svg>'
    },
    {
      name: 'TikTok',
      match: /tiktok\.com/i,
      bg: '#111827',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>'
    },
    {
      name: 'X (Twitter)',
      match: /(^|\.)(x\.com|twitter\.com)/i,
      bg: '#0F172A',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
    },
    {
      name: 'Spotify',
      match: /spotify\.com/i,
      bg: '#1DB954',
      fg: '#0B1F11',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M8 10.2c2.8-.9 5.8-.7 8.4.7"/><path d="M8.7 13.2c2.2-.6 4.5-.5 6.6.6"/><path d="M9.5 16c1.6-.4 3.3-.3 4.8.4"/></svg>'
    },
    {
      name: 'Twitch',
      match: /twitch\.tv/i,
      bg: '#9146FF',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2H3v16h5v4l4-4h5l4-4V2zm-10 9V7m5 4V7"/></svg>'
    },
    {
      name: 'GitHub',
      match: /github\.(com|io)/i,
      bg: '#18181B',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.12 3.06.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>'
    },
    {
      name: 'LinkedIn',
      match: /linkedin\.com/i,
      bg: '#0A66C2',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3.05a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.44 13.02c0-3.47-1.85-5.08-4.33-5.08-1.99 0-2.89 1.1-3.39 1.87V8.5H9.35c.04.95 0 11.5 0 11.5h3.37v-6.42c0-.34.03-.69.13-.93.27-.69.89-1.4 1.94-1.4 1.37 0 1.92 1.05 1.92 2.58V20h3.38v-6.98h.35z"/></svg>'
    },
    {
      name: 'Telegram',
      match: /(t\.me|telegram\.(me|org))/i,
      bg: '#229ED9',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>'
    },
    {
      name: 'WhatsApp',
      match: /(wa\.me|whatsapp\.com)/i,
      bg: '#25D366',
      fg: '#072713',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>'
    },
    {
      name: 'Discord',
      match: /discord\.(gg|com)/i,
      bg: '#5865F2',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.01.06.02.09.01 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z"/></svg>'
    },
    {
      name: 'Pinterest',
      match: /(pinterest\.|pin\.it)/i,
      bg: '#E60023',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.5 19.5l2-8.2"/><path d="M9.2 10.6c0-2.1 1.6-3.6 3.7-3.6 2 0 3.3 1.3 3.3 3.2 0 2.1-1.1 3.8-2.7 3.8-.8 0-1.4-.5-1.5-1.1"/></svg>'
    },
    {
      name: 'Threads',
      match: /threads\.net/i,
      bg: '#111827',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>'
    },
    {
      name: 'Facebook',
      match: /(facebook\.com|fb\.com)/i,
      bg: '#1877F2',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>'
    },
    {
      name: 'Amazon',
      match: /(amazon\.|amzn\.to)/i,
      bg: '#FF9900',
      fg: '#111827',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16c4.5 3.2 11.5 3.2 16 0"/><path d="M18 14.5l2.5 1.5-1.2 2.6"/><path d="M8 11V8a4 4 0 0 1 8 0v4H11a3 3 0 0 0 0 6"/></svg>'
    },
    {
      name: 'Etsy',
      match: /etsy\.com/i,
      bg: '#F1641E',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-6 9 6v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z"/><polyline points="9 21 9 12 15 12 15 21"/></svg>'
    },
    {
      name: 'Ko-fi / Café',
      match: /(ko-fi\.com|buymeacoffee\.com)/i,
      bg: '#FF5E5B',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/></svg>'
    },
    {
      name: 'PayPal',
      match: /(paypal\.com|paypal\.me)/i,
      bg: '#003087',
      fg: '#FFFFFF',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20l2-15h6a4 4 0 0 1 0 8h-4.5"/></svg>'
    }
  ];

  const EMAIL_BRAND = {
    name: 'Email',
    bg: '#4F46E5',
    fg: '#FFFFFF',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/></svg>'
  };

  const WEB_BRAND = {
    name: 'Enlace web',
    bg: '#F3F4F6',
    fg: '#18181B',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/><path d="M12 2.5a14.5 14.5 0 0 1 4 9.5 14.5 14.5 0 0 1-4 9.5 14.5 14.5 0 0 1-4-9.5 14.5 14.5 0 0 1 4-9.5z"/></svg>'
  };

  const ARROW_SVG =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';

  const SHARE_SVG =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>';

  /* ========================================================================
     ESTADO DE LA APLICACIÓN
     ======================================================================== */
  let state = structuredCloneData(DEFAULT_DATA);
  let hasUnsavedChanges = false;
  let pendingPublishAfterModal = false;

  /* ========================================================================
     UTILIDADES GENERALES
     ======================================================================== */
  function structuredCloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeData(raw) {
    const base = structuredCloneData(DEFAULT_DATA);
    if (!raw || typeof raw !== 'object') return base;

    if (raw.profile && typeof raw.profile === 'object') {
      Object.assign(base.profile, raw.profile);
    }
    if (raw.appearance && typeof raw.appearance === 'object') {
      Object.assign(base.appearance, raw.appearance);
    }
    if (Array.isArray(raw.links)) {
      base.links = raw.links.map((lnk, i) => ({
        id: lnk.id || `lnk-${Date.now()}-${i}`,
        title: lnk.title ?? 'Sin título',
        subtitle: lnk.subtitle ?? '',
        url: lnk.url ?? 'https://',
        format: ['button', 'bento', 'bento-wide'].includes(lnk.format) ? lnk.format : 'button',
        active: lnk.active !== false,
        featured: Boolean(lnk.featured),
        featuredTag: lnk.featuredTag || '✨ Destacado',
        iconType: ['auto', 'emoji', 'image'].includes(lnk.iconType) ? lnk.iconType : 'auto',
        customIcon: lnk.customIcon ?? '',
        image: lnk.image ?? ''
      }));
    }
    return base;
  }

  function sanitizeHref(rawUrl) {
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed) return '#';
    if (/^(mailto:|tel:)/i.test(trimmed)) return trimmed;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^javascript:/i.test(trimmed)) return '#';
    return `https://${trimmed}`;
  }

  function detectBrandFromUrl(rawUrl) {
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed) return WEB_BRAND;
    if (/^mailto:/i.test(trimmed)) return EMAIL_BRAND;

    let host = trimmed;
    try {
      const parsed = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
      host = parsed.hostname.toLowerCase();
    } catch {
      host = trimmed.toLowerCase();
    }

    for (const brand of BRAND_CATALOG) {
      if (brand.match.test(host)) {
        return brand;
      }
    }
    return WEB_BRAND;
  }

  function renderIconBadgeHtml(link, extraClass = 'smart-icon-badge') {
    if (link.iconType === 'emoji' && link.customIcon.trim()) {
      return `<span class="${extraClass}" style="--brand-bg:#FFF7ED; --brand-fg:#18181B;">${escapeHtml(
        link.customIcon.trim().slice(0, 4)
      )}</span>`;
    }
    if (link.iconType === 'image' && link.customIcon.trim()) {
      return `<span class="${extraClass}" style="--brand-bg:#FFFFFF;"><img src="${escapeHtml(
        link.customIcon.trim()
      )}" alt="" loading="lazy" /></span>`;
    }
    const brand = detectBrandFromUrl(link.url);
    return `<span class="${extraClass}" style="--brand-bg:${brand.bg}; --brand-fg:${brand.fg};" title="${escapeHtml(
      brand.name
    )}">${brand.svg}</span>`;
  }

  /* Luminancia relativa para ajustar contraste de texto automáticamente */
  function hexLuminance(hex) {
    const clean = String(hex || '#FFFFFF').replace('#', '');
    if (clean.length !== 6) return 1;
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    const toLin = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
    return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
  }

  /* Compresión local de imágenes subidas (Canvas -> Data URL ligera para GitHub) */
  function compressImageFile(file, maxW, maxH, quality = 0.84) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Selecciona un archivo de imagen válido.'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Formato de imagen no compatible.'));
        img.onload = () => {
          let { width, height } = img;
          const ratio = Math.min(maxW / width, maxH / height, 1);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          let out = canvas.toDataURL('image/webp', quality);
          if (!out.startsWith('data:image/webp')) {
            out = canvas.toDataURL('image/jpeg', quality);
          }
          resolve(out);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* Conversión segura UTF-8 -> Base64 para API GitHub (soporta tildes y emojis) */
  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    const chunkSize = 0x8000;
    let binary = '';
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type === 'success' ? 'toast-success' : type === 'error' ? 'toast-error' : ''}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.22s ease';
      setTimeout(() => el.remove(), 240);
    }, 3800);
  }

  function markUnsaved(flag = true) {
    hasUnsavedChanges = flag;
    const pill = document.getElementById('unsaved-indicator');
    if (pill) pill.hidden = !flag;
  }

  /* ========================================================================
     RENDERIZADO DE LA VISTA PÚBLICA Y VISTA PREVIA EN TIEMPO REAL
     ======================================================================== */
  function applyThemeVariables() {
    const app = state.appearance;
    const root = document.documentElement;

    root.style.setProperty('--bg-solid', app.bgColor || '#FBF7F0');
    root.style.setProperty('--bg-g1', app.bgGrad1 || '#FFE8D6');
    root.style.setProperty('--bg-g2', app.bgGrad2 || '#D8F3DC');
    root.style.setProperty('--bg-g3', app.bgGrad3 || '#E0E7FF');
    root.style.setProperty('--card-bg', app.buttonColor || '#FFFFFF');
    root.style.setProperty('--accent', app.accentColor || '#FF6B35');

    const cardLum = hexLuminance(app.buttonColor);
    root.style.setProperty('--card-text', cardLum < 0.36 ? '#FAFAFA' : '#18181B');
    root.style.setProperty('--card-muted', cardLum < 0.36 ? '#D4D4D8' : '#52525B');

    const accentLum = hexLuminance(app.accentColor);
    root.style.setProperty('--accent-text', accentLum < 0.42 ? '#FFFFFF' : '#18181B');

    let bgLum = hexLuminance(app.bgColor);
    if (app.bgMode === 'animated') {
      bgLum = (hexLuminance(app.bgGrad1) + hexLuminance(app.bgGrad2) + hexLuminance(app.bgGrad3)) / 3;
    }
    const isDarkBg = bgLum < 0.32;
    root.style.setProperty('--page-text', isDarkBg ? '#F8FAFC' : '#18181B');
    root.style.setProperty('--page-muted', isDarkBg ? '#CBD5E1' : '#52525B');

    const pageBg = document.getElementById('page-bg');
    const previewBg = document.getElementById('preview-bg');
    [pageBg, previewBg].forEach((el) => {
      if (!el) return;
      el.classList.toggle('is-animated', app.bgMode === 'animated');
    });

    return isDarkBg;
  }

  function getBannerStyle() {
    const p = state.profile;
    if (p.bannerMode === 'image' && p.bannerImage.trim()) {
      const safeUrl = p.bannerImage.trim().replace(/"/g, '%22');
      return `background-image: url("${safeUrl}"); background-color: ${p.bannerColor || '#FF6B35'};`;
    }
    if (p.bannerMode === 'solid') {
      return `background: ${escapeHtml(p.bannerColor || '#FF6B35')};`;
    }
    return `background: ${escapeHtml(
      p.bannerGradient || 'linear-gradient(135deg, #13C1AC 0%, #FF7A3D 52%, #FFD166 100%)'
    )};`;
  }

  function buildLinkCardHtml(link, idx) {
    const href = escapeHtml(sanitizeHref(link.url));
    const title = escapeHtml(link.title || 'Enlace');
    const subtitle = escapeHtml(link.subtitle || '');
    const formatClass = `format-${link.format}`;
    const featuredClass = link.featured ? 'is-featured' : '';
    const delayStyle = `animation-delay: ${Math.min(idx * 45, 360)}ms;`;

    const featuredBadge = link.featured
      ? `<span class="featured-floating-tag">${escapeHtml(link.featuredTag || '✨ Destacado')}</span>`
      : '';

    const iconHtml = renderIconBadgeHtml(link);

    // Formato 1: Botón ancho (1 columna completa)
    if (link.format === 'button') {
      return `
        <a class="link-card ${formatClass} ${featuredClass}" href="${href}" target="_blank" rel="noopener noreferrer" style="${delayStyle}">
          ${featuredBadge}
          ${iconHtml}
          <span class="link-text-wrap">
            <span class="link-title">${title}</span>
            ${subtitle ? `<span class="link-subtitle">${subtitle}</span>` : ''}
          </span>
          <span class="link-arrow" aria-hidden="true">${ARROW_SVG}</span>
        </a>
      `;
    }

    // Formato 2: Tarjeta Bento Destacada (Ancha con imagen/miniatura)
    if (link.format === 'bento-wide') {
      const thumbHtml = link.image.trim()
        ? `<div class="bento-thumb-box"><img class="bento-thumb-img" src="${escapeHtml(
            link.image.trim()
          )}" alt="${title}" loading="lazy" /></div>`
        : '';

      return `
        <a class="link-card ${formatClass} ${featuredClass}" href="${href}" target="_blank" rel="noopener noreferrer" style="${delayStyle}">
          ${featuredBadge}
          <div class="bento-inner">
            ${thumbHtml}
            <div class="bento-wide-footer">
              ${iconHtml}
              <span class="link-text-wrap">
                <span class="link-title">${title}</span>
                ${subtitle ? `<span class="link-subtitle">${subtitle}</span>` : ''}
              </span>
              <span class="link-arrow" aria-hidden="true">${ARROW_SVG}</span>
            </div>
          </div>
        </a>
      `;
    }

    // Formato 3: Tarjeta Bento (Media columna)
    const hasThumb = Boolean(link.image.trim());
    return `
      <a class="link-card format-bento ${featuredClass}" href="${href}" target="_blank" rel="noopener noreferrer" style="${delayStyle}">
        ${featuredBadge}
        <div class="bento-inner">
          ${
            hasThumb
              ? `<div class="bento-thumb-box"><img class="bento-thumb-img" src="${escapeHtml(
                  link.image.trim()
                )}" alt="${title}" loading="lazy" /></div>`
              : ''
          }
          <div class="bento-body">
            <div class="bento-top-row">
              ${iconHtml}
              <span class="link-arrow" aria-hidden="true">${ARROW_SVG}</span>
            </div>
            <div>
              <span class="link-title">${title}</span>
              ${subtitle ? `<span class="link-subtitle">${subtitle}</span>` : ''}
            </div>
          </div>
        </div>
      </a>
    `;
  }

  function buildProfileCardHtml(isDarkBg) {
    const p = state.profile;
    const themeClass =
      state.appearance.style === 'glassmorphism' ? 'theme-glassmorphism' : 'theme-neobrutalism';
    const darkClass = isDarkBg ? 'is-dark-bg' : '';
    const avatarSrc = escapeHtml(p.avatar.trim() || DEFAULT_AVATAR);
    const activeLinks = state.links.filter((l) => l.active);

    const linksHtml =
      activeLinks.length > 0
        ? activeLinks.map((lnk, idx) => buildLinkCardHtml(lnk, idx)).join('')
        : `<div class="empty-links-msg">Todavía no hay enlaces activos visibles.</div>`;

    return `
      <article class="profile-card ${themeClass} ${darkClass}">
        <div class="profile-banner" style="${getBannerStyle()}">
          <button type="button" class="banner-share-btn" data-action="share-profile" title="Compartir página" aria-label="Compartir página">
            ${SHARE_SVG}
          </button>
        </div>

        <div class="profile-header-body">
          <div class="profile-avatar-wrap">
            <img class="profile-avatar-img" src="${avatarSrc}" alt="${escapeHtml(p.name)}" />
          </div>
          <h1 class="profile-name">${escapeHtml(p.name || 'Mi Perfil')}</h1>
          ${p.bio ? `<p class="profile-bio">${escapeHtml(p.bio)}</p>` : ''}
        </div>

        <div class="links-bento-grid">
          ${linksHtml}
        </div>
      </article>
      <footer class="profile-footer">
        <span>${escapeHtml(p.name || 'MyLinks')}</span>
      </footer>
    `;
  }

  function renderViews() {
    const isDarkBg = applyThemeVariables();
    const html = buildProfileCardHtml(isDarkBg);

    const publicMount = document.getElementById('public-card-mount');
    const previewMount = document.getElementById('preview-card-mount');
    if (publicMount) publicMount.innerHTML = html;
    if (previewMount) previewMount.innerHTML = html;

    if (state.profile.name) {
      document.title = `${state.profile.name} • Mis Enlaces`;
    }

    const badge = document.getElementById('links-count-badge');
    if (badge) badge.textContent = String(state.links.length);
  }

  /* ========================================================================
     MODO EDITOR VISUAL (#admin) - PESTAÑA ENLACES
     ======================================================================== */
  function buildLinkEditorItemHtml(link, idx, total) {
    const brand = detectBrandFromUrl(link.url);
    const inactiveClass = link.active ? '' : 'is-inactive';

    return `
      <div class="link-edit-item ${inactiveClass}" data-link-id="${escapeHtml(link.id)}">
        <div class="link-edit-header">
          <div class="detected-brand-pill" data-role="brand-pill">
            ${renderIconBadgeHtml(link, 'mini-brand-icon')}
            <span data-role="brand-label">${escapeHtml(
              link.iconType === 'auto' ? brand.name : 'Icono personalizado'
            )}</span>
          </div>

          <div class="link-controls-bar">
            <label class="toggle-wrap" title="Activar o desactivar enlace sin borrarlo">
              <input type="checkbox" data-field="active" ${link.active ? 'checked' : ''} />
              <span class="toggle-track"></span>
              <span data-role="active-text">${link.active ? 'Activo' : 'Oculto'}</span>
            </label>

            <button type="button" class="icon-action-btn" data-cmd="move-up" title="Subir orden" ${
              idx === 0 ? 'disabled' : ''
            }>↑</button>
            <button type="button" class="icon-action-btn" data-cmd="move-down" title="Bajar orden" ${
              idx === total - 1 ? 'disabled' : ''
            }>↓</button>
            <button type="button" class="icon-action-btn btn-delete" data-cmd="delete" title="Eliminar enlace">🗑️</button>
          </div>
        </div>

        <div class="edit-grid-2">
          <div class="field-group">
            <label>Título</label>
            <input type="text" class="text-input" data-field="title" value="${escapeHtml(
              link.title
            )}" placeholder="Ej. Mi tienda en Wallapop" />
          </div>

          <div class="field-group">
            <label>Formato en cuadrícula</label>
            <select class="select-input" data-field="format">
              <option value="button" ${link.format === 'button' ? 'selected' : ''}>Botón ancho (1 columna)</option>
              <option value="bento" ${link.format === 'bento' ? 'selected' : ''}>Tarjeta Bento (1/2 columna)</option>
              <option value="bento-wide" ${
                link.format === 'bento-wide' ? 'selected' : ''
              }>Tarjeta Bento destacada (ancha)</option>
            </select>
          </div>
        </div>

        <div class="field-group">
          <label>URL de destino</label>
          <input type="url" class="text-input" data-field="url" value="${escapeHtml(
            link.url
          )}" placeholder="https://es.wallapop.com/..." />
        </div>

        <div class="link-options-footer">
          <label class="featured-check-label">
            <input type="checkbox" data-field="featured" ${link.featured ? 'checked' : ''} />
            <span>✨ Marcar como Destacado</span>
          </label>

          <input
            type="text"
            class="text-input"
            style="max-width: 185px; padding: 5px 9px; font-size: 0.78rem;"
            data-field="featuredTag"
            value="${escapeHtml(link.featuredTag || '✨ Destacado')}"
            placeholder="Etiqueta flotante..."
            ${link.featured ? '' : 'hidden'}
          />
        </div>

        <details class="extra-details">
          <summary>Personalizar subtítulo, icono o miniatura Bento</summary>
          <div class="extra-details-body">
            <div class="field-group">
              <label>Subtítulo opcional</label>
              <input type="text" class="text-input" data-field="subtitle" value="${escapeHtml(
                link.subtitle
              )}" placeholder="Breve descripción debajo del título..." />
            </div>

            <div class="edit-grid-2">
              <div class="field-group">
                <label>Modo de icono</label>
                <select class="select-input" data-field="iconType">
                  <option value="auto" ${
                    link.iconType === 'auto' ? 'selected' : ''
                  }>Automático (según dominio URL)</option>
                  <option value="emoji" ${link.iconType === 'emoji' ? 'selected' : ''}>Emoji personalizado</option>
                  <option value="image" ${link.iconType === 'image' ? 'selected' : ''}>Imagen / Icono propio</option>
                </select>
              </div>

              <div class="field-group" data-role="custom-icon-group" ${link.iconType === 'auto' ? 'hidden' : ''}>
                <label data-role="custom-icon-label">${
                  link.iconType === 'emoji' ? 'Emoji (ej. 🛍️)' : 'URL o subida de icono'
                }</label>
                <div style="display:flex; gap:6px;">
                  <input type="text" class="text-input" data-field="customIcon" value="${escapeHtml(
                    link.customIcon
                  )}" placeholder="${link.iconType === 'emoji' ? '🛍️' : 'https://...'}" />
                  <label class="mini-btn" data-role="custom-icon-upload" ${
                    link.iconType === 'image' ? '' : 'hidden'
                  } title="Subir icono">
                    <input type="file" data-file="customIcon" accept="image/*" hidden />
                    <span>📁</span>
                  </label>
                </div>
              </div>
            </div>

            <div class="field-group">
              <label>Imagen / Miniatura (para Tarjetas Bento)</label>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <input type="url" class="text-input" style="flex:1; min-width:180px;" data-field="image" value="${escapeHtml(
                  link.image
                )}" placeholder="URL de imagen o sube una miniatura..." />
                <label class="mini-btn">
                  <input type="file" data-file="image" accept="image/*" hidden />
                  <span>📁 Subir</span>
                </label>
                <button type="button" class="mini-btn" data-cmd="clear-thumb">Quitar</button>
              </div>
            </div>
          </div>
        </details>
      </div>
    `;
  }

  function renderLinksEditorList() {
    const listEl = document.getElementById('links-editor-list');
    if (!listEl) return;

    if (state.links.length === 0) {
      listEl.innerHTML = `<div class="empty-links-msg">No tienes enlaces aún. Pulsa "+ Añadir enlace" para empezar.</div>`;
      return;
    }

    listEl.innerHTML = state.links
      .map((lnk, idx) => buildLinkEditorItemHtml(lnk, idx, state.links.length))
      .join('');
  }

  function refreshSingleEditorBrandPill(itemEl, link) {
    const pill = itemEl.querySelector('[data-role="brand-pill"]');
    if (!pill) return;
    const brand = detectBrandFromUrl(link.url);
    pill.innerHTML = `
      ${renderIconBadgeHtml(link, 'mini-brand-icon')}
      <span data-role="brand-label">${escapeHtml(
        link.iconType === 'auto' ? brand.name : 'Icono personalizado'
      )}</span>
    `;
  }

  /* ========================================================================
     MODO EDITOR VISUAL (#admin) - PESTAÑA DISEÑO / APARIENCIA
     ======================================================================== */
  function syncDesignControlsFromState() {
    const p = state.profile;
    const a = state.appearance;

    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val ?? '';
    };

    setVal('inp-profile-name', p.name);
    setVal('inp-profile-bio', p.bio);
    setVal('inp-avatar-url', p.avatar.startsWith('data:') ? '' : p.avatar);

    const avatarThumb = document.getElementById('design-avatar-thumb');
    if (avatarThumb) avatarThumb.src = p.avatar || DEFAULT_AVATAR;

    // Modo de banner
    document.querySelectorAll('#banner-mode-control .seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.bannerMode === p.bannerMode);
    });
    document.getElementById('banner-opt-gradient').hidden = p.bannerMode !== 'gradient';
    document.getElementById('banner-opt-solid').hidden = p.bannerMode !== 'solid';
    document.getElementById('banner-opt-image').hidden = p.bannerMode !== 'image';

    setVal('inp-banner-color', p.bannerColor || '#FF6B35');
    document.getElementById('val-banner-color').textContent = (p.bannerColor || '#FF6B35').toUpperCase();
    setVal('inp-banner-url', p.bannerImage.startsWith('data:') ? '' : p.bannerImage);

    document.querySelectorAll('#banner-gradient-presets .swatch-btn').forEach((sw) => {
      sw.classList.toggle('is-active', sw.dataset.grad === p.bannerGradient);
    });

    // Estilo Visual (Neobrutalism / Glassmorphism)
    document.querySelectorAll('#visual-style-selector .style-choice-card').forEach((card) => {
      card.classList.toggle('is-selected', card.dataset.style === a.style);
    });

    // Modo Fondo
    document.querySelectorAll('#bg-mode-control .seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.bgMode === a.bgMode);
    });
    document.getElementById('bg-opt-animated').hidden = a.bgMode !== 'animated';
    document.getElementById('bg-opt-solid').hidden = a.bgMode !== 'solid';

    setVal('inp-bg-grad1', a.bgGrad1);
    setVal('inp-bg-grad2', a.bgGrad2);
    setVal('inp-bg-grad3', a.bgGrad3);
    setVal('inp-bg-color', a.bgColor);
    document.getElementById('val-bg-color').textContent = (a.bgColor || '#FBF7F0').toUpperCase();

    setVal('inp-btn-color', a.buttonColor);
    document.getElementById('val-btn-color').textContent = (a.buttonColor || '#FFFFFF').toUpperCase();

    setVal('inp-accent-color', a.accentColor);
    document.getElementById('val-accent-color').textContent = (a.accentColor || '#FF6B35').toUpperCase();
  }

  /* ========================================================================
     GUARDADO DIRECTO EN GITHUB (API REST SIN BACKEND)
     ======================================================================== */
  function loadGitHubConfig() {
    try {
      const raw = localStorage.getItem(GH_STORAGE_KEY);
      if (!raw) return { ...DEFAULT_GH_CONFIG };
      const parsed = JSON.parse(raw);
      return {
        owner: parsed.owner || DEFAULT_GH_CONFIG.owner,
        repo: parsed.repo || DEFAULT_GH_CONFIG.repo,
        branch: parsed.branch || DEFAULT_GH_CONFIG.branch,
        path: parsed.path || DEFAULT_GH_CONFIG.path,
        token: parsed.token || ''
      };
    } catch {
      return { ...DEFAULT_GH_CONFIG };
    }
  }

  function saveGitHubConfig(cfg) {
    localStorage.setItem(GH_STORAGE_KEY, JSON.stringify(cfg));
  }

  function openGitHubModal(publishAfterSave = false) {
    pendingPublishAfterModal = publishAfterSave;
    const cfg = loadGitHubConfig();
    document.getElementById('gh-token').value = cfg.token;
    document.getElementById('gh-owner').value = cfg.owner;
    document.getElementById('gh-repo').value = cfg.repo;
    document.getElementById('gh-branch').value = cfg.branch;
    document.getElementById('gh-path').value = cfg.path;
    document.getElementById('btn-save-github').textContent = publishAfterSave
      ? 'Guardar y Publicar'
      : 'Guardar ajustes';
    document.getElementById('github-modal').hidden = false;
    setTimeout(() => document.getElementById('gh-token').focus(), 40);
  }

  function closeGitHubModal() {
    document.getElementById('github-modal').hidden = true;
    pendingPublishAfterModal = false;
  }

  async function publishToGitHub() {
    const cfg = loadGitHubConfig();
    if (!cfg.token.trim()) {
      openGitHubModal(true);
      return;
    }

    const btnPublish = document.getElementById('btn-publish');
    const lblPublish = document.getElementById('publish-label');
    btnPublish.disabled = true;
    lblPublish.textContent = 'Publicando...';

    const encodedPath = cfg.path
      .split('/')
      .filter(Boolean)
      .map(encodeURIComponent)
      .join('/');
    const apiBase = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(
      cfg.repo
    )}/contents/${encodedPath}`;

    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${cfg.token.trim()}`,
      'X-GitHub-Api-Version': '2022-11-28'
    };

    try {
      // 1. Obtener el SHA actual del archivo data.json
      let currentSha = null;
      const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(cfg.branch)}`, {
        method: 'GET',
        headers,
        cache: 'no-store'
      });

      if (getRes.ok) {
        const fileInfo = await getRes.json();
        currentSha = fileInfo.sha;
      } else if (getRes.status === 401 || getRes.status === 403) {
        showToast('Token de GitHub inválido o sin permisos de escritura.', 'error');
        openGitHubModal(true);
        return;
      } else if (getRes.status !== 404) {
        const errData = await getRes.json().catch(() => ({}));
        throw new Error(errData.message || `Error HTTP ${getRes.status} al consultar ${cfg.path}`);
      }

      // 2. Sobrescribir data.json mediante PUT /repos/{owner}/{repo}/contents/{path}
      const jsonString = JSON.stringify(state, null, 2) + '\n';
      const payload = {
        message: `Actualizar ${cfg.path} desde editor visual MyLinks`,
        content: utf8ToBase64(jsonString),
        branch: cfg.branch
      };
      if (currentSha) {
        payload.sha = currentSha;
      }

      const putRes = await fetch(apiBase, {
        method: 'PUT',
        headers: {
          ...headers,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!putRes.ok) {
        if (putRes.status === 401 || putRes.status === 403) {
          showToast('Permiso denegado. Revisa tu Personal Access Token.', 'error');
          openGitHubModal(true);
          return;
        }
        const errBody = await putRes.json().catch(() => ({}));
        throw new Error(errBody.message || `Error HTTP ${putRes.status} al guardar en GitHub.`);
      }

      markUnsaved(false);
      showToast(`✅ ¡Publicado con éxito en ${cfg.owner}/${cfg.repo}!`, 'success');
    } catch (err) {
      showToast(`❌ Error al publicar: ${err.message}`, 'error');
    } finally {
      btnPublish.disabled = false;
      lblPublish.textContent = 'Publicar';
    }
  }

  /* ========================================================================
     ENRUTADOR HASH (#admin vs Vista Pública)
     ======================================================================== */
  function syncRouteMode() {
    const isAdmin = window.location.hash.toLowerCase() === '#admin';
    document.body.classList.toggle('is-admin-mode', isAdmin);
    document.getElementById('public-view').hidden = isAdmin;
    document.getElementById('admin-view').hidden = !isAdmin;

    if (isAdmin) {
      renderLinksEditorList();
      syncDesignControlsFromState();
    }
    renderViews();
  }

  /* ========================================================================
     EVENTOS E INTERACTIVIDAD
     ======================================================================== */
  function bindEvents() {
    window.addEventListener('hashchange', syncRouteMode);

    // Botón compartir en vista pública / preview
    document.addEventListener('click', async (e) => {
      const shareBtn = e.target.closest('[data-action="share-profile"]');
      if (!shareBtn) return;
      e.preventDefault();
      const publicUrl = window.location.href.split('#')[0];
      if (navigator.share) {
        try {
          await navigator.share({ title: state.profile.name, url: publicUrl });
          return;
        } catch {
          /* cancelado por usuario */
        }
      }
      try {
        await navigator.clipboard.writeText(publicUrl);
        showToast('🔗 Enlace copiado al portapapeles', 'success');
      } catch {
        showToast(publicUrl);
      }
    });

    // Cambiar pestañas en #admin (Enlaces / Diseño)
    document.querySelectorAll('.editor-tab').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const target = tabBtn.dataset.tab;
        document.querySelectorAll('.editor-tab').forEach((b) => {
          const active = b.dataset.tab === target;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        document.getElementById('panel-links').hidden = target !== 'links';
        document.getElementById('panel-design').hidden = target !== 'design';
      });
    });

    // Añadir nuevo enlace
    document.getElementById('btn-add-link').addEventListener('click', () => {
      const newLink = {
        id: `link-${Date.now()}`,
        title: 'Nuevo enlace',
        subtitle: '',
        url: 'https://',
        format: 'button',
        active: true,
        featured: false,
        featuredTag: '✨ Destacado',
        iconType: 'auto',
        customIcon: '',
        image: ''
      };
      state.links.unshift(newLink);
      markUnsaved(true);
      renderLinksEditorList();
      renderViews();

      const firstTitle = document.querySelector('#links-editor-list .link-edit-item input[data-field="title"]');
      if (firstTitle) {
        firstTitle.focus();
        firstTitle.select();
      }
    });

    // Edición en vivo dentro de la lista de enlaces (sin perder el foco al escribir)
    const linksListEl = document.getElementById('links-editor-list');

    linksListEl.addEventListener('input', (e) => {
      const itemEl = e.target.closest('.link-edit-item');
      if (!itemEl) return;
      const link = state.links.find((l) => l.id === itemEl.dataset.linkId);
      if (!link) return;

      const field = e.target.dataset.field;
      if (!field) return;

      if (e.target.type === 'checkbox') {
        link[field] = e.target.checked;
        if (field === 'active') {
          itemEl.classList.toggle('is-inactive', !link.active);
          const lbl = itemEl.querySelector('[data-role="active-text"]');
          if (lbl) lbl.textContent = link.active ? 'Activo' : 'Oculto';
        }
        if (field === 'featured') {
          const tagInp = itemEl.querySelector('input[data-field="featuredTag"]');
          if (tagInp) tagInp.hidden = !link.featured;
        }
      } else {
        link[field] = e.target.value;
      }

      if (field === 'iconType') {
        const grp = itemEl.querySelector('[data-role="custom-icon-group"]');
        const lbl = itemEl.querySelector('[data-role="custom-icon-label"]');
        const upBtn = itemEl.querySelector('[data-role="custom-icon-upload"]');
        const inp = itemEl.querySelector('input[data-field="customIcon"]');
        if (grp) grp.hidden = link.iconType === 'auto';
        if (lbl) {
          lbl.textContent =
            link.iconType === 'emoji' ? 'Emoji (ej. 🛍️)' : 'URL o subida de icono';
        }
        if (upBtn) upBtn.hidden = link.iconType !== 'image';
        if (inp) inp.placeholder = link.iconType === 'emoji' ? '🛍️' : 'https://...';
      }

      if (field === 'url' || field === 'iconType' || field === 'customIcon') {
        refreshSingleEditorBrandPill(itemEl, link);
      }

      markUnsaved(true);
      renderViews();
    });

    // Subida de archivos por enlace (icono personalizado o miniatura Bento)
    linksListEl.addEventListener('change', async (e) => {
      const fileType = e.target.dataset.file;
      if (!fileType || !e.target.files?.[0]) return;
      const itemEl = e.target.closest('.link-edit-item');
      const link = state.links.find((l) => l.id === itemEl?.dataset.linkId);
      if (!link) return;

      try {
        const dataUrl =
          fileType === 'customIcon'
            ? await compressImageFile(e.target.files[0], 128, 128, 0.86)
            : await compressImageFile(e.target.files[0], 720, 420, 0.82);

        link[fileType] = dataUrl;
        const textInp = itemEl.querySelector(`input[data-field="${fileType}"]`);
        if (textInp) textInp.value = dataUrl;
        refreshSingleEditorBrandPill(itemEl, link);
        markUnsaved(true);
        renderViews();
        showToast('🖼️ Imagen optimizada lista', 'success');
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        e.target.value = '';
      }
    });

    // Comandos de cada enlace: Subir, Bajar, Eliminar, Quitar miniatura
    linksListEl.addEventListener('click', (e) => {
      const cmdBtn = e.target.closest('[data-cmd]');
      if (!cmdBtn) return;
      const itemEl = cmdBtn.closest('.link-edit-item');
      if (!itemEl) return;

      const idx = state.links.findIndex((l) => l.id === itemEl.dataset.linkId);
      if (idx === -1) return;

      const cmd = cmdBtn.dataset.cmd;
      if (cmd === 'move-up' && idx > 0) {
        [state.links[idx - 1], state.links[idx]] = [state.links[idx], state.links[idx - 1]];
        markUnsaved(true);
        renderLinksEditorList();
        renderViews();
      } else if (cmd === 'move-down' && idx < state.links.length - 1) {
        [state.links[idx + 1], state.links[idx]] = [state.links[idx], state.links[idx + 1]];
        markUnsaved(true);
        renderLinksEditorList();
        renderViews();
      } else if (cmd === 'delete') {
        state.links.splice(idx, 1);
        markUnsaved(true);
        renderLinksEditorList();
        renderViews();
        showToast('Enlace eliminado');
      } else if (cmd === 'clear-thumb') {
        state.links[idx].image = '';
        const inp = itemEl.querySelector('input[data-field="image"]');
        if (inp) inp.value = '';
        markUnsaved(true);
        renderViews();
      }
    });

    /* --- Eventos Pestaña Diseño / Apariencia --- */
    document.getElementById('inp-profile-name').addEventListener('input', (e) => {
      state.profile.name = e.target.value;
      markUnsaved(true);
      renderViews();
    });

    document.getElementById('inp-profile-bio').addEventListener('input', (e) => {
      state.profile.bio = e.target.value;
      markUnsaved(true);
      renderViews();
    });

    document.getElementById('inp-avatar-url').addEventListener('input', (e) => {
      state.profile.avatar = e.target.value.trim() || DEFAULT_AVATAR;
      document.getElementById('design-avatar-thumb').src = state.profile.avatar;
      markUnsaved(true);
      renderViews();
    });

    document.getElementById('inp-avatar-file').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFile(file, 260, 260, 0.86);
        state.profile.avatar = dataUrl;
        document.getElementById('inp-avatar-url').value = '';
        document.getElementById('design-avatar-thumb').src = dataUrl;
        markUnsaved(true);
        renderViews();
        showToast('Avatar actualizado', 'success');
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        e.target.value = '';
      }
    });

    document.getElementById('btn-reset-avatar').addEventListener('click', () => {
      state.profile.avatar = DEFAULT_AVATAR;
      document.getElementById('inp-avatar-url').value = '';
      document.getElementById('design-avatar-thumb').src = DEFAULT_AVATAR;
      markUnsaved(true);
      renderViews();
    });

    // Banner Mode
    document.getElementById('banner-mode-control').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-banner-mode]');
      if (!btn) return;
      state.profile.bannerMode = btn.dataset.bannerMode;
      markUnsaved(true);
      syncDesignControlsFromState();
      renderViews();
    });

    document.getElementById('banner-gradient-presets').addEventListener('click', (e) => {
      const sw = e.target.closest('[data-grad]');
      if (!sw) return;
      state.profile.bannerGradient = sw.dataset.grad;
      state.profile.bannerMode = 'gradient';
      markUnsaved(true);
      syncDesignControlsFromState();
      renderViews();
    });

    document.getElementById('inp-banner-color').addEventListener('input', (e) => {
      state.profile.bannerColor = e.target.value;
      document.getElementById('val-banner-color').textContent = e.target.value.toUpperCase();
      markUnsaved(true);
      renderViews();
    });

    document.getElementById('inp-banner-url').addEventListener('input', (e) => {
      state.profile.bannerImage = e.target.value.trim();
      state.profile.bannerMode = 'image';
      markUnsaved(true);
      renderViews();
    });

    document.getElementById('inp-banner-file').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFile(file, 920, 360, 0.84);
        state.profile.bannerImage = dataUrl;
        state.profile.bannerMode = 'image';
        document.getElementById('inp-banner-url').value = '';
        markUnsaved(true);
        syncDesignControlsFromState();
        renderViews();
        showToast('Banner actualizado', 'success');
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        e.target.value = '';
      }
    });

    document.getElementById('btn-clear-banner-img').addEventListener('click', () => {
      state.profile.bannerImage = '';
      state.profile.bannerMode = 'gradient';
      document.getElementById('inp-banner-url').value = '';
      markUnsaved(true);
      syncDesignControlsFromState();
      renderViews();
    });

    // Estilo Visual: Neobrutalism vs Glassmorphism
    document.getElementById('visual-style-selector').addEventListener('click', (e) => {
      const card = e.target.closest('[data-style]');
      if (!card) return;
      state.appearance.style = card.dataset.style;
      markUnsaved(true);
      syncDesignControlsFromState();
      renderViews();
    });

    // Fondo y Colores
    document.getElementById('bg-mode-control').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bg-mode]');
      if (!btn) return;
      state.appearance.bgMode = btn.dataset.bgMode;
      markUnsaved(true);
      syncDesignControlsFromState();
      renderViews();
    });

    document.getElementById('bg-gradient-presets').addEventListener('click', (e) => {
      const sw = e.target.closest('.swatch-btn');
      if (!sw) return;
      state.appearance.bgGrad1 = sw.dataset.g1;
      state.appearance.bgGrad2 = sw.dataset.g2;
      state.appearance.bgGrad3 = sw.dataset.g3;
      state.appearance.bgMode = 'animated';
      markUnsaved(true);
      syncDesignControlsFromState();
      renderViews();
    });

    ['1', '2', '3'].forEach((n) => {
      document.getElementById(`inp-bg-grad${n}`).addEventListener('input', (e) => {
        state.appearance[`bgGrad${n}`] = e.target.value;
        markUnsaved(true);
        renderViews();
      });
    });

    document.getElementById('inp-bg-color').addEventListener('input', (e) => {
      state.appearance.bgColor = e.target.value;
      document.getElementById('val-bg-color').textContent = e.target.value.toUpperCase();
      markUnsaved(true);
      renderViews();
    });

    document.getElementById('inp-btn-color').addEventListener('input', (e) => {
      state.appearance.buttonColor = e.target.value;
      document.getElementById('val-btn-color').textContent = e.target.value.toUpperCase();
      markUnsaved(true);
      renderViews();
    });

    document.getElementById('inp-accent-color').addEventListener('input', (e) => {
      state.appearance.accentColor = e.target.value;
      document.getElementById('val-accent-color').textContent = e.target.value.toUpperCase();
      markUnsaved(true);
      renderViews();
    });

    // Exportar / Importar data.json local
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2) + '\n'], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'data.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('⬇️ Archivo data.json descargado');
    });

    document.getElementById('inp-import-json').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = normalizeData(parsed);
          markUnsaved(true);
          renderLinksEditorList();
          syncDesignControlsFromState();
          renderViews();
          showToast('✅ data.json importado en el editor', 'success');
        } catch {
          showToast('El archivo seleccionado no es un JSON válido.', 'error');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    /* --- Botón Publicar y Modal de GitHub --- */
    document.getElementById('btn-publish').addEventListener('click', () => {
      publishToGitHub();
    });

    document.getElementById('btn-github-settings').addEventListener('click', () => {
      openGitHubModal(false);
    });

    document.getElementById('btn-close-modal').addEventListener('click', closeGitHubModal);
    document.getElementById('btn-cancel-modal').addEventListener('click', closeGitHubModal);

    document.getElementById('github-modal').addEventListener('click', (e) => {
      if (e.target.id === 'github-modal') closeGitHubModal();
    });

    document.getElementById('btn-toggle-token').addEventListener('click', () => {
      const inp = document.getElementById('gh-token');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });

    document.getElementById('btn-clear-token').addEventListener('click', () => {
      const cfg = loadGitHubConfig();
      cfg.token = '';
      saveGitHubConfig(cfg);
      document.getElementById('gh-token').value = '';
      showToast('Token borrado del navegador');
    });

    document.getElementById('github-config-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const shouldPublish = pendingPublishAfterModal;
      const cfg = {
        owner: document.getElementById('gh-owner').value.trim() || 'SrPerril',
        repo: document.getElementById('gh-repo').value.trim() || 'mylinks',
        branch: document.getElementById('gh-branch').value.trim() || 'main',
        path: document.getElementById('gh-path').value.trim() || 'data.json',
        token: document.getElementById('gh-token').value.trim()
      };
      saveGitHubConfig(cfg);
      closeGitHubModal();
      showToast('🔑 Configuración de GitHub guardada localmente', 'success');

      if (shouldPublish) {
        publishToGitHub();
      }
    });
  }

  /* ========================================================================
     ARRANQUE INICIAL (Carga de data.json)
     ======================================================================== */
  async function init() {
    bindEvents();

    try {
      const res = await fetch(`./data.json?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        state = normalizeData(json);
      }
    } catch {
      // Si se abre localmente mediante file:// sin servidor HTTP, usa DEFAULT_DATA idéntico a data.json
      state = normalizeData(DEFAULT_DATA);
    }

    syncRouteMode();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
