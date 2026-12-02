/**
 * Majster Holič — Minimalist Frontend Controller
 * Stack: Craft CMS 5 + Alpine.js + GSAP (ScrollTrigger Parallax & Appear) + WebRTC Mirror Camera + Leaflet
 */

document.addEventListener('alpine:init', () => {
  Alpine.data('majsterApp', () => ({
    // Active language ('sk' | 'en') initialized from Craft's <html lang> or window.MH_CMS_DATA
    lang: (window.MH_CMS_DATA && window.MH_CMS_DATA.siteLang === 'en') || document.documentElement.lang === 'en'
      ? 'en'
      : 'sk',

    // Active service index in #cennik (Default: 1 -> Strih + brada kombo 40 €)
    activeServiceIndex: 1,

    // Live camera mirror state in #top hero
    mirrorLive: false,
    mirrorStream: null,

    // Reviews slider autoplay state
    reviewTimer: null,
    reviewPaused: false,

    // Craft CMS hydrated data
    cmsServices: (window.MH_CMS_DATA && Array.isArray(window.MH_CMS_DATA.services) && window.MH_CMS_DATA.services.length > 0)
      ? window.MH_CMS_DATA.services
      : null,
    cmsGallery: (window.MH_CMS_DATA && Array.isArray(window.MH_CMS_DATA.gallery) && window.MH_CMS_DATA.gallery.length > 0)
      ? window.MH_CMS_DATA.gallery
      : null,

    // Bilingual UI Dictionary (SK default + EN)
    i18n: {
      sk: {
        skipLink: 'Preskočiť na hlavný obsah',
        langAria: 'Výber jazyka',
        heroLead: 'Jakub „Kuco“ Kucek. Viac ako desať rokov remesla, precízny strih a osobný prístup.',
        bookCta: 'REZERVOVAŤ TERMÍN',
        pricingCta: 'CENNÍK',
        mirrorOn: 'Zapnúť zrkadlo',
        mirrorOff: 'Vypnúť zrkadlo',
        aboutLabel: 'O MNE',
        aboutPortraitAlt: 'Jakub Kucek (Kuco) — zakladateľ barbershopu Majster Holič',
        aboutQuote: '„Dobrý strih spoznáš podľa detailov, pri ktorých netreba nič vysvetľovať — a podľa atmosféry, do ktorej sa rád vraciaš.“',
        aboutP1: 'Volám sa Jakub Kucek, no väčšina klientov ma pozná pod prezývkou Kuco.',
        aboutP2: 'Barberingu sa venujem viac ako desať rokov. Začínal som v období, keď sa slovenská barberská scéna ešte len rodila, a patrím k prvej generácii barberov, ktorá ju na Slovensku formovala.',
        aboutP3: 'Zakladám si na presnom detaile, čistej línii a strihu, ktorý drží tvar aj týždne po návšteve. Rovnako dôležitý je pre mňa osobný prístup ku každému, kto si sadne do kresla.',
        aboutP4: 'V Majster Holič máš svoj čas aj pokoj — priateľskú atmosféru, otvorený rozhovor a istotu, že odchádzaš upravený a spokojný.',
        aboutP5: 'Vitaj v Majster Holič. Budem rád, ak budeš súčasťou ďalšej dekády.',
        servicesLabel: 'SLUŽBY',
        pricingHeading: 'Cenník',
        onlineTermsLabel: 'ONLINE TERMÍNY',
        bookingHeading: 'Rezervácia',
        bookingDesc: 'Online rezervácia prostredníctvom systému Bookio.',
        reviewsLabel: 'HODNOTENIA KLIENTOV · 5.0 ★',
        reviewsHeading: 'Recenzie',
        reviewsNavAria: 'Posunúť recenzie',
        reviewsTrackAria: 'Posuvný zoznam recenzií',
        reviewsPrevAria: 'Predchádzajúce recenzie',
        reviewsNextAria: 'Ďalšie recenzie',
        galleryLabel: 'PRIESTOR',
        galleryHeading: 'Galéria',
        galleryDesc: 'Galéria s fotografiami interiéru barbershopu, pracovného priestoru, detailov a celkovej atmosféry Majster Holič.',
        galleryMoreLabel: 'ĎALŠIE FOTO',
        galleryDialogAria: 'Prehliadač fotografií galérie',
        galleryPrevAria: 'Predchádzajúca fotografia',
        galleryNextAria: 'Ďalšia fotografia',
        locationLabel: 'LOKALITA',
        locationHeading: 'Kde nás nájdeš',
        locationP1: 'Barbershop Majster Holič sa nachádza v Bratislave na adrese Palisády 23.',
        locationP2: 'Nájdeš nás hneď oproti škole Milana Hodžu.',
        mapAria: 'Mapa s presnou polohou barbershopu Majster Holič na adrese Palisády 23, Bratislava',
        openMapsCta: 'OTVORIŤ V GOOGLE MAPS',
        contactConnectLabel: 'Spojenie',
        contactBookingLabel: 'Rezervácia',
        dialogClose: 'Zavrieť',
        bookioLoading: 'Načítavam rezerváciu…',
        bookioModalTitle: 'Rezervácia termínu',
        bookioModalDesc: 'Online rezervácia prostredníctvom systému Bookio. Po doplnení odkazu na Bookio sa rezervačný formulár otvorí priamo.',
        cookieBannerAria: 'Súhlas so súbormi cookies',
        cookieBannerText: 'Používame nevyhnutné cookies na chod stránky a voliteľné cookies na externé prvky a anonymnú analytiku. Svoje preferencie môžete kedykoľvek prijať, odmietnuť alebo upraviť.',
        cookieAcceptAll: 'Prijať všetko',
        cookieRejectAll: 'Odmietnuť všetko',
        cookieCustomize: 'Nastavenia preferencií',
        cookieSave: 'Uložiť nastavenia',
        cookieDialogTitle: 'NASTAVENIA COOKIES · GDPR',
        cookieDialogIntro: 'Upravte si preferencie ochrany súkromia nižšie. Nevyhnutné cookies zostávajú aktívne pre správne fungovanie webu.',
        cookieCatNecessaryTitle: 'Nevyhnutné',
        cookieCatNecessaryDesc: 'Výber jazyka, bezpečnosť a uloženie vášho nastavenia cookies.',
        cookieAlwaysActive: 'Vždy aktívne',
        cookieCatFunctionalTitle: 'Funkčné a externé prvky',
        cookieCatFunctionalDesc: 'Interaktívna mapa (OpenStreetMap) a preferencie rezervačného systému Bookio.',
        cookieCatAnalyticsTitle: 'Analytické a marketingové',
        cookieCatAnalyticsDesc: 'Anonymné meranie návštevnosti a signály Google Consent Mode v2 (predvolene vypnuté).',
        cookieFooterBtn: 'Cookies'
      },
      en: {
        skipLink: 'Skip to main content',
        langAria: 'Language selector',
        heroLead: 'Jakub “Kuco” Kucek. Over a decade of barbering craft, precise cuts, and a personal approach.',
        bookCta: 'BOOK APPOINTMENT',
        pricingCta: 'PRICE LIST',
        mirrorOn: 'Turn on mirror',
        mirrorOff: 'Turn off mirror',
        aboutLabel: 'ABOUT ME',
        aboutPortraitAlt: 'Jakub Kucek (Kuco) — founder of Majster Holič barbershop',
        aboutQuote: '“You recognize a great haircut by the details that need no explanation — and by the atmosphere you gladly return to.”',
        aboutP1: 'My name is Jakub Kucek, though most clients know me simply as Kuco.',
        aboutP2: 'I have dedicated over ten years to barbering. I started when the Slovak barber scene was just emerging and belong to the first generation of barbers who shaped it in Slovakia.',
        aboutP3: 'I take pride in sharp detail, clean lines, and a cut that holds its shape weeks after your visit. Just as important to me is a personal approach to everyone who sits in the chair.',
        aboutP4: 'At Majster Holič, you get unhurried time and calm — a welcoming atmosphere, open conversation, and the certainty that you leave looking sharp.',
        aboutP5: 'Welcome to Majster Holič. I’ll be glad to have you as part of the next decade.',
        servicesLabel: 'SERVICES',
        pricingHeading: 'Price List',
        onlineTermsLabel: 'ONLINE BOOKING',
        bookingHeading: 'Booking',
        bookingDesc: 'Online appointment booking powered by Bookio.',
        reviewsLabel: 'CLIENT REVIEWS · 5.0 ★',
        reviewsHeading: 'Reviews',
        reviewsNavAria: 'Scroll reviews',
        reviewsTrackAria: 'Scrollable list of client reviews',
        reviewsPrevAria: 'Previous reviews',
        reviewsNextAria: 'Next reviews',
        galleryLabel: 'THE SPACE',
        galleryHeading: 'Gallery',
        galleryDesc: 'Interior photography of the barbershop, workstation, tools, and atmosphere at Majster Holič.',
        galleryMoreLabel: 'MORE PHOTOS',
        galleryDialogAria: 'Gallery photo viewer',
        galleryPrevAria: 'Previous photo',
        galleryNextAria: 'Next photo',
        locationLabel: 'LOCATION',
        locationHeading: 'Where to Find Us',
        locationP1: 'Majster Holič Barbershop is located at Palisády 23 in Bratislava.',
        locationP2: 'You will find us right across from the Milan Hodža School.',
        mapAria: 'Map showing the exact location of Majster Holič barbershop at Palisády 23, Bratislava',
        openMapsCta: 'OPEN IN GOOGLE MAPS',
        contactConnectLabel: 'Contact',
        contactBookingLabel: 'Booking',
        dialogClose: 'Close',
        bookioLoading: 'Loading booking…',
        bookioModalTitle: 'Book an Appointment',
        bookioModalDesc: 'Online booking via Bookio. Once the Bookio URL is connected, the booking calendar opens directly.',
        cookieBannerAria: 'Cookie consent notice',
        cookieBannerText: 'We use strictly necessary cookies for site operation and optional cookies for external embeds and anonymous analytics. You can accept, reject, or customize your preferences at any time.',
        cookieAcceptAll: 'Accept all',
        cookieRejectAll: 'Reject all',
        cookieCustomize: 'Customize preferences',
        cookieSave: 'Save preferences',
        cookieDialogTitle: 'COOKIE PREFERENCES · GDPR',
        cookieDialogIntro: 'Manage your privacy preferences below. Strictly necessary cookies remain active so the website functions properly.',
        cookieCatNecessaryTitle: 'Strictly Necessary',
        cookieCatNecessaryDesc: 'Language preference, security, and saving your cookie consent choice.',
        cookieAlwaysActive: 'Always on',
        cookieCatFunctionalTitle: 'Functional & External Embeds',
        cookieCatFunctionalDesc: 'Interactive map tiles (OpenStreetMap) and Bookio reservation preferences.',
        cookieCatAnalyticsTitle: 'Analytics & Marketing',
        cookieCatAnalyticsDesc: 'Anonymous traffic measurement and Google Consent Mode v2 signals (off by default).',
        cookieFooterBtn: 'Cookies'
      }
    },

    // Fallback pricing items when Craft priceMatrix is empty
    servicesData: [
      {
        id: 'strih',
        num: '01',
        title: { sk: 'Strih', en: 'Haircut' },
        price: '35 €',
        bookioLink: ''
      },
      {
        id: 'kombo',
        num: '02',
        title: { sk: 'Strih + brada (kombo)', en: 'Haircut + Beard (Combo)' },
        price: '40 €',
        bookioLink: ''
      },
      {
        id: 'brada',
        num: '03',
        title: { sk: 'Úprava brady', en: 'Beard Trim' },
        price: '25 €',
        bookioLink: ''
      }
    ],

    // Client reviews (Automatic sliding track, bilingual)
    reviewsData: [
      {
        id: 1,
        source: 'Bookio',
        author: 'Martin K.',
        service: { sk: 'Strih + brada (kombo)', en: 'Haircut + Beard (Combo)' },
        text: {
          sk: 'Ku Kucovi chodím už niekoľko rokov. Vždy presný strih, žiadne ponáhľanie a výborná atmosféra na Palisádach.',
          en: 'I have been coming to Kuco for several years now. Always a precise cut, never rushed, and a great atmosphere on Palisády.'
        }
      },
      {
        id: 2,
        source: 'Google',
        author: 'Tomáš V.',
        service: { sk: 'Strih', en: 'Haircut' },
        text: {
          sk: 'Profesionálny prístup a zmysel pre detail. Strih drží tvar aj po týždňoch. Najlepší barbershop v Bratislave.',
          en: 'Professional approach and an eye for detail. The haircut holds its shape even weeks later. Best barbershop in Bratislava.'
        }
      },
      {
        id: 3,
        source: 'Bookio',
        author: 'Marek D.',
        service: { sk: 'Úprava brady', en: 'Beard Trim' },
        text: {
          sk: 'Skvelá komunikácia, čistý priestor oproti Hodžovej škole a precízna práca s bradou. Odchádzal som maximálne spokojný.',
          en: 'Great communication, clean studio across from Hodža School, and precise beard work. Left completely satisfied.'
        }
      },
      {
        id: 4,
        source: 'Google',
        author: 'Lukáš H.',
        service: { sk: 'Strih + brada (kombo)', en: 'Haircut + Beard (Combo)' },
        text: {
          sk: 'Konečne miesto, kde má človek svoj pokoj. Kuco vie presne poradiť so strihom aj tvarom brady, top úroveň.',
          en: 'Finally a place where you can relax in peace. Kuco knows exactly what to recommend for both hair and beard shape — top tier.'
        }
      },
      {
        id: 5,
        source: 'Bookio',
        author: 'Peter S.',
        service: { sk: 'Strih', en: 'Haircut' },
        text: {
          sk: 'Rezervácia cez Bookio na presný čas bez čakania. Precízny fade a príjemný rozhovor počas celého strihania.',
          en: 'Bookio appointment right on time with zero waiting. Clean fade and great conversation throughout the cut.'
        }
      },
      {
        id: 6,
        source: 'Google',
        author: 'Michal R.',
        service: { sk: 'Strih + brada (kombo)', en: 'Haircut + Beard (Combo)' },
        text: {
          sk: 'Viac ako desať rokov skúseností je cítiť v každom detaile. Pravidelne sa sem vraciam už od otvorenia.',
          en: 'Over ten years of experience shows in every single detail. I have been coming back regularly since day one.'
        }
      }
    ],

    // Fallback gallery photographs when Craft gallery field is empty
    galleryData: [
      {
        src: '/assets/img/gallery-01.webp',
        alt: {
          sk: 'Interiér barbershopu Majster Holič na Palisádach 23 v Bratislave',
          en: 'Interior of Majster Holič barbershop at Palisády 23 in Bratislava'
        },
        num: '01 / 05'
      },
      {
        src: '/assets/img/gallery-02.webp',
        alt: {
          sk: 'Pracovné kreslo a priestor Majster Holič',
          en: 'Barber chair and studio space at Majster Holič'
        },
        num: '02 / 05'
      },
      {
        src: '/assets/img/gallery-03.webp',
        alt: {
          sk: 'Detail profesionálnych nástrojov v barbershope Majster Holič',
          en: 'Close-up of professional barbering tools at Majster Holič'
        },
        num: '03 / 05'
      },
      {
        src: '/assets/img/gallery-04.webp',
        alt: {
          sk: 'Precízna práca a detail strihu v Majster Holič',
          en: 'Precision haircut and detailing at Majster Holič'
        },
        num: '04 / 05'
      },
      {
        src: '/assets/img/gallery-05.webp',
        alt: {
          sk: 'Celková atmosféra barbershopu Majster Holič v Bratislave',
          en: 'Atmosphere of Majster Holič barbershop in Bratislava'
        },
        num: '05 / 05'
      }
    ],

    activeGalleryIndex: 0,
    bookioUrl: '',
    bookioMounted: false,
    bookioReady: false,
    bookioListenerBound: false,
    cookieBannerVisible: false,
    cookieConsent: {
      necessary: true,
      functional: false,
      analytics: false
    },

    init() {
      document.documentElement.lang = this.lang;

      const configuredUrl = document.body.dataset.bookioUrl;
      if (configuredUrl && configuredUrl.trim() !== '') {
        this.bookioUrl = configuredUrl.trim();
      }

      if (this.services.length > 0 && this.activeServiceIndex >= this.services.length) {
        this.activeServiceIndex = 0;
      }

      installBookioModalBridge();
      this.bindDialogFallbacks();
      this.initCookieConsent();
      this.startReviewAutoplay();
    },

    bindDialogFallbacks() {
      if ('closedBy' in HTMLDialogElement.prototype) return;

      ['bookio-dialog', 'gallery-dialog', 'cookie-dialog'].forEach((id) => {
        const dialog = document.getElementById(id);
        if (!dialog || dialog.dataset.backdropBound === 'true') return;
        dialog.dataset.backdropBound = 'true';

        dialog.addEventListener('click', (event) => {
          if (event.target !== dialog) return;
          const rect = dialog.getBoundingClientRect();
          const isDialogContent = (
            rect.top <= event.clientY &&
            event.clientY <= rect.top + rect.height &&
            rect.left <= event.clientX &&
            event.clientX <= rect.left + rect.width
          );
          if (isDialogContent) return;
          dialog.close();
        });
      });
    },

    initCookieConsent() {
      try {
        const raw = localStorage.getItem('mh_cookie_consent_v1');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.version === 1) {
            this.cookieConsent = {
              necessary: true,
              functional: Boolean(parsed.functional),
              analytics: Boolean(parsed.analytics)
            };
            this.cookieBannerVisible = false;
            this.applyConsentSignals(this.cookieConsent);
            return;
          }
        }
      } catch (_) {
        // Ignore malformed stored value and re-prompt
      }
      this.cookieBannerVisible = true;
    },

    persistCookieConsent(nextConsent) {
      const saved = {
        necessary: true,
        functional: Boolean(nextConsent.functional),
        analytics: Boolean(nextConsent.analytics),
        version: 1,
        updatedAt: new Date().toISOString()
      };
      this.cookieConsent = {
        necessary: true,
        functional: saved.functional,
        analytics: saved.analytics
      };
      try {
        localStorage.setItem('mh_cookie_consent_v1', JSON.stringify(saved));
      } catch (_) {
        // Ignore storage errors in restricted browsing modes
      }
      this.cookieBannerVisible = false;

      const dialog = document.getElementById('cookie-dialog');
      if (dialog && dialog.open) {
        dialog.close();
      }
      this.applyConsentSignals(saved);
    },

    acceptAllCookies() {
      this.persistCookieConsent({ necessary: true, functional: true, analytics: true });
    },

    rejectAllCookies() {
      this.persistCookieConsent({ necessary: true, functional: false, analytics: false });
    },

    saveCookiePreferences() {
      this.persistCookieConsent(this.cookieConsent);
    },

    openCookieSettings() {
      const dialog = document.getElementById('cookie-dialog');
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    },

    applyConsentSignals(consent) {
      if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          ad_storage: consent.analytics ? 'granted' : 'denied',
          ad_user_data: consent.analytics ? 'granted' : 'denied',
          ad_personalization: consent.analytics ? 'granted' : 'denied',
          analytics_storage: consent.analytics ? 'granted' : 'denied',
          functionality_storage: consent.functional ? 'granted' : 'denied',
          personalization_storage: consent.functional ? 'granted' : 'denied',
          security_storage: 'granted'
        });
      }
      window.dispatchEvent(new CustomEvent('mh:consent-updated', { detail: consent }));
    },

    setLang(nextLang) {
      if (nextLang !== 'sk' && nextLang !== 'en') return;
      this.lang = nextLang;
      localStorage.setItem('mh_lang', nextLang);
      document.documentElement.lang = nextLang;
    },

    handleLangSwitch(event, nextLang) {
      localStorage.setItem('mh_lang', nextLang);
      // Allow native <a href> navigation between Craft's SK (/) and EN (/en) sites
    },

    get t() {
      return this.i18n[this.lang] || this.i18n.sk;
    },

    get services() {
      if (this.cmsServices && this.cmsServices.length > 0) {
        return this.cmsServices;
      }
      return this.servicesData.map((s) => ({
        ...s,
        title: s.title[this.lang] || s.title.sk
      }));
    },

    get currentService() {
      return this.services[this.activeServiceIndex] || this.services[0] || {
        title: 'Strih + brada (kombo)',
        price: '40 €',
        bookioLink: ''
      };
    },

    get gallery() {
      if (this.cmsGallery && this.cmsGallery.length > 0) {
        return this.cmsGallery;
      }
      return this.galleryData.map((g) => ({
        ...g,
        alt: g.alt[this.lang] || g.alt.sk
      }));
    },

    get currentPhoto() {
      return this.gallery[this.activeGalleryIndex] || this.gallery[0];
    },

    get reviews() {
      return this.reviewsData.map((r) => ({
        ...r,
        service: r.service[this.lang] || r.service.sk,
        text: r.text[this.lang] || r.text.sk
      }));
    },

    selectService(index) {
      this.activeServiceIndex = index;
    },

    slideReviews(direction = 1) {
      const track = this.$refs.reviewsTrack;
      if (!track) return;
      const card = track.querySelector('.reviews__card');
      const step = card ? card.offsetWidth + 24 : 380;
      const maxScroll = track.scrollWidth - track.clientWidth;

      if (direction > 0 && track.scrollLeft >= maxScroll - 12) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (direction < 0 && track.scrollLeft <= 12) {
        track.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: direction * step, behavior: 'smooth' });
      }
    },

    startReviewAutoplay() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.reviewTimer = setInterval(() => {
        if (!this.reviewPaused) {
          this.slideReviews(1);
        }
      }, 4200);
    },

    pauseReviewAutoplay() {
      this.reviewPaused = true;
    },

    resumeReviewAutoplay() {
      this.reviewPaused = false;
    },

    async startMirrorCamera() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return;
      }
      const videoEl = document.getElementById('mirror-video');
      if (!videoEl) return;

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: false
        });
        this.mirrorStream = stream;
        videoEl.srcObject = stream;
        await videoEl.play();
        this.mirrorLive = true;
      } catch (_) {
        this.mirrorLive = false;
      }
    },

    toggleMirrorCamera() {
      if (this.mirrorLive && this.mirrorStream) {
        this.mirrorStream.getTracks().forEach((track) => track.stop());
        this.mirrorStream = null;
        this.mirrorLive = false;
        const videoEl = document.getElementById('mirror-video');
        if (videoEl) videoEl.srcObject = null;
      } else {
        this.startMirrorCamera();
      }
    },

    updateMirrorMist(event) {
      const hero = event.currentTarget;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty('--mx', `${x.toFixed(1)}%`);
      hero.style.setProperty('--my', `${y.toFixed(1)}%`);
    },

    triggerBooking(serviceTitle = null) {
      if (serviceTitle) {
        const idx = this.services.findIndex((s) => s.title === serviceTitle);
        if (idx !== -1) this.activeServiceIndex = idx;
      }

      const dialog = document.getElementById('bookio-dialog');
      if (!dialog || typeof dialog.showModal !== 'function') return;

      installBookioModalBridge();

      const iframe = this.$refs.bookioIframe || document.getElementById('bookio-iframe');
      if (iframe && !this.bookioListenerBound) {
        this.bookioListenerBound = true;
        iframe.addEventListener('bookio:ready', () => {
          this.bookioReady = true;
        });
      }

      if (iframe && !this.bookioMounted) {
        this.bookioMounted = true;
        if (typeof window.initBookioWidget === 'function') {
          window.initBookioWidget();
        }
        iframe.addEventListener('load', () => {
          if (typeof window.initBookioWidget === 'function') {
            window.initBookioWidget();
          }
          setTimeout(() => {
            this.bookioReady = true;
          }, 350);
        }, { once: true });

        if (iframe.dataset.src && !iframe.getAttribute('src')) {
          iframe.src = iframe.dataset.src;
        }
      }

      dialog.showModal();
    },

    openLightbox(index) {
      this.activeGalleryIndex = index;
      const dialog = document.getElementById('gallery-dialog');
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    },

    nextPhoto() {
      this.activeGalleryIndex = (this.activeGalleryIndex + 1) % this.gallery.length;
    },

    prevPhoto() {
      this.activeGalleryIndex =
        (this.activeGalleryIndex - 1 + this.gallery.length) % this.gallery.length;
    }
  }));
});

/**
 * GSAP + ScrollTrigger Choreographed Moments:
 * - Visible multi-layer parallax across all sections & major components
 * - Crisp appear animations as sections enter the viewport
 */
function initGsapMoments() {
  if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Hero Mirror Depth Parallax on Scroll (Entrance blur-in runs purely in CSS at FCP)
    const heroMirror = document.querySelector('.hero__mirror');
    const heroCenter = document.querySelector('.hero__center');
    if (heroMirror && heroCenter) {
      gsap.to(heroMirror, {
        yPercent: 18,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5
        }
      });

      gsap.to(heroCenter, {
        y: -58,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5
        }
      });
    }

    // 3. Section & Title Blur-to-Sharp Appear Animations
    const titleTargets = gsap.utils.toArray(
      '#o-mne .about__quote, #cennik h2, #recenzie h2, #galeria h2, #kde-nas-najdes h2, #kde-nas-najdes .location__address, #kontakt .closing__brand-wordmark'
    );
    titleTargets.forEach((titleEl) => {
      gsap.from(titleEl, {
        opacity: 0,
        filter: 'blur(20px)',
        y: 20,
        duration: 1,
        ease: 'power2.out',
        clearProps: 'opacity,transform,filter',
        scrollTrigger: {
          trigger: titleEl,
          start: 'top 90%',
          once: true
        }
      });
    });

    const sections = gsap.utils.toArray('#o-mne, #cennik, #recenzie, #galeria, #kde-nas-najdes, #kontakt');
    sections.forEach((sec) => {
      const wrap = sec.querySelector('.wrap');
      if (!wrap) return;
      gsap.from(wrap, {
        y: 20,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: sec,
          start: 'top 90%',
          once: true
        }
      });
    });

    // 4. Visible Multi-Layer Parallax Across Major Components
    // 4a. About Section (#o-mne) — Cutout vs Story Counter-Parallax
    const cutoutImg = document.querySelector('.about__cutout-img');
    const aboutStory = document.querySelector('.about__story-col');
    if (cutoutImg) {
      gsap.fromTo(
        cutoutImg,
        { y: 46 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '#o-mne',
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.6
          }
        }
      );
    }
    if (aboutStory) {
      gsap.fromTo(
        aboutStory,
        { y: 38 },
        {
          y: -34,
          ease: 'none',
          scrollTrigger: {
            trigger: '#o-mne',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        }
      );
    }

    // 4b. Pricing & Reservation (#cennik) — Price List vs Elevated Console Parallax
    const pricingList = document.querySelector('.pricing__list');
    const pricingConsole = document.querySelector('.pricing__console');
    if (pricingList) {
      gsap.fromTo(
        pricingList,
        { y: 24 },
        {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: '#cennik',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        }
      );
    }
    if (pricingConsole) {
      gsap.fromTo(
        pricingConsole,
        { y: 54 },
        {
          y: -46,
          ease: 'none',
          scrollTrigger: {
            trigger: '#cennik',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        }
      );
    }

    // 4c. Reviews Slider (#recenzie) — Viewport Parallax
    const reviewsViewport = document.querySelector('.reviews__viewport');
    if (reviewsViewport) {
      gsap.fromTo(
        reviewsViewport,
        { y: 36 },
        {
          y: -32,
          ease: 'none',
          scrollTrigger: {
            trigger: '#recenzie',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        }
      );
    }

    // 4d. Gallery (#galeria) — Tight MH Line Pattern & Asymmetric Photo Tiles Parallax
    const gallerySection = document.querySelector('#galeria');
    if (gallerySection) {
      gsap.fromTo(
        gallerySection,
        { '--pattern-y': '-64px' },
        {
          '--pattern-y': '64px',
          ease: 'none',
          scrollTrigger: {
            trigger: '#galeria',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5
          }
        }
      );
    }

    const galleryGrid = document.querySelector('.gallery__grid');
    if (galleryGrid) {
      gsap.fromTo(
        galleryGrid,
        { y: 28 },
        {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: '#galeria',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        }
      );
    }

    // 4e. Location (#kde-nas-najdes) — Blurred Text Blocks Parallax Over Fullscreen Map
    const locationInfo = document.querySelector('.location__info');
    if (locationInfo) {
      gsap.fromTo(
        locationInfo,
        { y: 42 },
        {
          y: -38,
          ease: 'none',
          scrollTrigger: {
            trigger: '#kde-nas-najdes',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        }
      );
    }
  });
}

/**
 * Custom Dark Monochrome Leaflet Map for Palisády 23, Bratislava (Lazy-loaded near viewport)
 */
let leafletLoadPromise = null;
function loadLeafletAssets() {
  if (typeof window.L !== 'undefined') return Promise.resolve();
  if (leafletLoadPromise) return leafletLoadPromise;

  leafletLoadPromise = new Promise((resolve, reject) => {
    if (!document.querySelector('link[href*="/assets/vendor/leaflet/leaflet.css"]')) {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = '/assets/vendor/leaflet/leaflet.css';
      document.head.appendChild(css);
    }

    const script = document.createElement('script');
    script.src = '/assets/vendor/leaflet/leaflet.js';
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = (err) => reject(err);
    document.body.appendChild(script);
  });

  return leafletLoadPromise;
}

function initPalisadyMap() {
  const mapEl = document.getElementById('palisady-map');
  if (!mapEl || mapEl.dataset.mapInitialized === 'true' || typeof window.L === 'undefined') return;
  mapEl.dataset.mapInitialized = 'true';

  const palisadyCoords = [48.14865, 17.10185];
  // Offset map center slightly west on desktop so the Palisády 23 pin sits cleanly in the right half of the fullscreen map
  const isDesktop = window.innerWidth >= 1024;
  const viewCenter = isDesktop ? [48.14865, 17.0982] : palisadyCoords;

  const map = L.map(mapEl, {
    center: viewCenter,
    zoom: 17,
    scrollWheelZoom: false,
    zoomControl: true
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
  }).addTo(map);

  const pinIcon = L.divIcon({
    className: 'swiss-pin-wrapper',
    html: `<div class="swiss-pin"><svg class="swiss-pin__mark" viewBox="0 0 420 337" fill="currentColor" aria-hidden="true"><path d="M0 0H246V337H173V62H159V337H86V62H72V337H0V0ZM260 0H333V137H347V0H420V337H347V200H333V337H260V0Z"/></svg><span>MAJSTER HOLIČ · PALISÁDY 23</span></div>`,
    iconSize: [250, 34],
    iconAnchor: [125, 17]
  });

  L.marker(palisadyCoords, { icon: pinIcon }).addTo(map);
}

function observePalisadyMap() {
  const section = document.getElementById('kde-nas-najdes');
  if (!section) return;

  const triggerLoad = () => {
    loadLeafletAssets()
      .then(() => initPalisadyMap())
      .catch(() => {});
  };

  if (!('IntersectionObserver' in window)) {
    triggerLoad();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        triggerLoad();
      }
    },
    { rootMargin: '600px 0px' }
  );

  observer.observe(section);
}

/**
 * Modal-safe bridge for Bookio's widget.bookio.js:
 * - Resizes #bookio-iframe cleanly on WIDGET_HEIGHT
 * - Intercepts REQUEST_IFRAME_SCROLL so steps scroll inside .bookio-modal__body
 *   instead of scrolling the background document behind <dialog>.
 */
let bookioBridgeInstalled = false;
function installBookioModalBridge() {
  if (bookioBridgeInstalled) return;
  bookioBridgeInstalled = true;

  let messageListenerAttached = false;

  window.onBookioWidgetResize = function (event) {
    if (!event || !event.data || typeof event.data !== 'object') return;
    if (event.origin && !event.origin.includes('bookio.com')) return;

    const iframe = document.getElementById('bookio-iframe');
    if (!iframe) return;

    if (event.data.type === 'WIDGET_HEIGHT') {
      const nextHeight = parseInt(event.data.widgetHeight, 10);
      if (!Number.isNaN(nextHeight) && nextHeight > 0) {
        iframe.height = String(Math.max(nextHeight, 480));
        iframe.dispatchEvent(new CustomEvent('bookio:ready', { bubbles: true }));
      }
    } else if (event.data.type === 'REQUEST_IFRAME_SCROLL') {
      const modalBody = document.querySelector('#bookio-dialog .bookio-modal__body');
      if (modalBody) {
        const targetTop = Math.max(0, Number(event.data.scrollTo) || 0);
        modalBody.scrollTo({
          top: targetTop,
          behavior: event.data.animated ? 'smooth' : 'auto'
        });
      }
    }
  };

  window.initBookioWidget = function () {
    if (messageListenerAttached) return;
    messageListenerAttached = true;
    window.addEventListener('message', window.onBookioWidgetResize, false);
  };
}

document.addEventListener('DOMContentLoaded', () => {
  installBookioModalBridge();
  initGsapMoments();
  observePalisadyMap();
});
