/* ============================================================
   BUSRA KONYA — PORTFOLIO JS
   Features: Theme toggle, i18n (EN/TR), project filter, scroll FX
   ============================================================ */

'use strict';

// ─── TRANSLATIONS ────────────────────────────────────────────
const i18n = {
  en: {
    nav_about:    'About',
    nav_projects: 'Projects',
    nav_skills:   'Skills',
    nav_contact:  'Contact',

    hero_badge:   'Available for opportunities',
    hero_sub:     'Mobile, Web & Machine Learning developer focused on building scalable and clean systems.',
    hero_cv:      '↓ Download CV',
    scroll_hint:  'scroll',

    about_title:  'Multi-domain engineer.\nOne clean codebase at a time.',
    about_p1:     "I'm a software developer with a strong foundation across mobile, web, and machine learning disciplines. I care deeply about system design, code quality, and the kind of architecture decisions that scale.",
    about_p2:     'My work spans native Android development with Kotlin and Jetpack Compose, frontend and backend web systems, and data-driven ML pipelines. I approach every project as an engineering problem — not just a feature list.',

    domain_mobile:      'Mobile Development',
    domain_mobile_desc: 'Android · Kotlin · Jetpack Compose · MVVM · Room · Maps',
    domain_web:         'Web Development',
    domain_web_desc:    'HTML · CSS · JavaScript · REST APIs · Admin Systems',
    domain_ml:          'Machine Learning',
    domain_ml_desc:     'Python · Scikit-learn · Data Pipelines · Model Evaluation',

    projects_title: 'Selected Work',
    filter_all:     'All',
    filter_mobile:  'Mobile',
    filter_web:     'Web',
    filter_ml:      'ML',

    proj1_name: 'Travel Journal App',
    proj1_desc: 'A native Android travel journal with location-based entries, interactive maps, and offline-first Room database storage. Designed with MVVM architecture for clean separation of concerns.',
    proj2_name: 'Device Tracking System',
    proj2_desc: 'A full-stack device management and tracking system with an admin dashboard, real-time data updates, SQLite persistence, and a companion Android client application.',
    proj3_name: 'Predictive Analytics Pipeline',
    proj3_desc: 'An end-to-end ML pipeline for classification tasks — including data preprocessing, feature engineering, model training, cross-validation, and performance evaluation with Scikit-learn.',
    proj4_name: 'Portfolio Website',
    proj4_desc: 'This portfolio — built from scratch with pure HTML, CSS, and vanilla JavaScript. Dark/light modes, bilingual support, and full responsiveness without any framework dependencies.',
    proj5_name: 'Task Manager (Compose)',
    proj5_desc: 'A Jetpack Compose task management app with local persistence, priority levels, category filtering, and clean material design following modern Android architecture guidelines.',
    proj6_name: 'Text Classification Model',
    proj6_desc: 'Natural language processing pipeline for multi-class text classification. Covers tokenization, TF-IDF vectorization, ensemble model comparison, and deployment-ready serialization.',

    skills_title:  'Technical Stack',
    skill_mobile:  'Mobile',
    skill_web:     'Web',
    skill_ml:      'Machine Learning',
    skill_tools:   'Tools & Workflow',

    contact_title: "Let's Connect",
    contact_sub:   'Open to roles, collaborations, and interesting technical conversations.',
    contact_email: 'Email',

    footer_copy: 'Built with precision. No frameworks harmed.',
  },

  tr: {
    nav_about:    'Hakkımda',
    nav_projects: 'Projeler',
    nav_skills:   'Yetenekler',
    nav_contact:  'İletişim',

    hero_badge:   'Fırsatlara açığım',
    hero_sub:     'Ölçeklenebilir ve temiz sistemler geliştirmeye odaklanmış Mobil, Web ve Makine Öğrenmesi geliştirici.',
    hero_cv:      '↓ CV İndir',
    scroll_hint:  'kaydır',

    about_title:  'Çok alanlı mühendis.\nBir temiz kod tabanı bir seferde.',
    about_p1:     'Mobil, web ve makine öğrenmesi alanlarında güçlü bir temele sahip yazılım geliştiricisiyim. Sistem tasarımı, kod kalitesi ve ölçeklenebilen mimari kararlar üzerinde titizlikle çalışıyorum.',
    about_p2:     'Çalışmalarım; Kotlin ve Jetpack Compose ile yerel Android geliştirmeyi, frontend ve backend web sistemlerini ve veri odaklı ML pipeline\'larını kapsamaktadır. Her projeye yalnızca bir özellik listesi olarak değil, bir mühendislik problemi olarak yaklaşıyorum.',

    domain_mobile:      'Mobil Geliştirme',
    domain_mobile_desc: 'Android · Kotlin · Jetpack Compose · MVVM · Room · Haritalar',
    domain_web:         'Web Geliştirme',
    domain_web_desc:    'HTML · CSS · JavaScript · REST API\'lar · Yönetim Sistemleri',
    domain_ml:          'Makine Öğrenmesi',
    domain_ml_desc:     'Python · Scikit-learn · Veri Pipeline\'ları · Model Değerlendirme',

    projects_title: 'Seçili Çalışmalar',
    filter_all:     'Tümü',
    filter_mobile:  'Mobil',
    filter_web:     'Web',
    filter_ml:      'ML',

    proj1_name: 'Seyahat Günlüğü Uygulaması',
    proj1_desc: 'Konum tabanlı girişler, etkileşimli haritalar ve çevrimdışı öncelikli Room veritabanı depolama ile yerel bir Android seyahat günlüğü. Endişelerin temiz ayrımı için MVVM mimarisiyle tasarlandı.',
    proj2_name: 'Cihaz Takip Sistemi',
    proj2_desc: 'Yönetici panosu, gerçek zamanlı veri güncellemeleri, SQLite kalıcılığı ve bir Android istemci uygulamasıyla eksiksiz bir cihaz yönetim ve takip sistemi.',
    proj3_name: 'Tahmine Dayalı Analitik Pipeline',
    proj3_desc: 'Sınıflandırma görevleri için uçtan uca bir ML pipeline\'ı — veri ön işleme, özellik mühendisliği, model eğitimi, çapraz doğrulama ve Scikit-learn ile performans değerlendirmesi dahil.',
    proj4_name: 'Portfolyo Web Sitesi',
    proj4_desc: 'Bu portfolyo — saf HTML, CSS ve vanilla JavaScript ile sıfırdan inşa edildi. Herhangi bir framework bağımlılığı olmadan karanlık/aydınlık modlar, iki dil desteği ve tam duyarlılık.',
    proj5_name: 'Görev Yöneticisi (Compose)',
    proj5_desc: 'Modern Android mimari yönergelerini izleyerek yerel kalıcılık, öncelik seviyeleri, kategori filtreleme ve temiz materyal tasarım ile Jetpack Compose görev yönetimi uygulaması.',
    proj6_name: 'Metin Sınıflandırma Modeli',
    proj6_desc: 'Çok sınıflı metin sınıflandırma için doğal dil işleme pipeline\'ı. Tokenizasyon, TF-IDF vektörleştirme, topluluk modeli karşılaştırması ve dağıtıma hazır serileştirmeyi kapsar.',

    skills_title:  'Teknik Yetenek Seti',
    skill_mobile:  'Mobil',
    skill_web:     'Web',
    skill_ml:      'Makine Öğrenmesi',
    skill_tools:   'Araçlar ve İş Akışı',

    contact_title: 'İletişime Geç',
    contact_sub:   'Pozisyonlara, iş birliklerine ve ilginç teknik sohbetlere açığım.',
    contact_email: 'E-posta',

    footer_copy: 'Titizlikle inşa edildi. Framework kullanılmadı.',
  },
};

// ─── STATE ───────────────────────────────────────────────────
const html = document.documentElement;
let currentLang  = localStorage.getItem('bk-lang')  || 'en';
let currentTheme = localStorage.getItem('bk-theme') || 'dark';

// ─── THEME ───────────────────────────────────────────────────
function applyTheme(t) {
  currentTheme = t;
  html.setAttribute('data-theme', t);
  localStorage.setItem('bk-theme', t);
}

document.getElementById('themeToggle').addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

// ─── LANGUAGE ────────────────────────────────────────────────
function applyLang(lang) {
  currentLang = lang;
  html.setAttribute('data-lang', lang);
  html.setAttribute('lang', lang);
  localStorage.setItem('bk-lang', lang);
  document.getElementById('langLabel').textContent = lang === 'en' ? 'TR' : 'EN';

  const dict = i18n[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      // Handle newlines in section titles
      if (el.tagName === 'H2') {
        el.innerHTML = dict[key].replace(/\n/g, '<br>');
      } else {
        el.textContent = dict[key];
      }
    }
  });
}

document.getElementById('langToggle').addEventListener('click', () => {
  applyLang(currentLang === 'en' ? 'tr' : 'en');
});

// ─── NAV SCROLL ──────────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });

// ─── MOBILE MENU ─────────────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const navMobile  = document.getElementById('navMobile');

hamburger.addEventListener('click', () => {
  const open = navMobile.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
});

navMobile.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navMobile.classList.remove('open'));
});

// ─── PROJECT FILTER ──────────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      const match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.classList.toggle('hidden', !match);
      // Staggered re-reveal
      if (match) {
        card.style.animation = 'none';
        requestAnimationFrame(() => {
          card.style.animation = '';
        });
      }
    });
  });
});

// ─── SCROLL REVEAL ───────────────────────────────────────────
const revealTargets = [
  '.hero-badge', '.hero-name', '.hero-title', '.hero-sub', '.hero-cta',
  '.section-header', '.about-text', '.domain-card', '.project-card',
  '.skill-group', '.contact-item', '.contact-sub',
];

function addRevealClasses() {
  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      if (i === 1) el.classList.add('reveal-delay-1');
      if (i === 2) el.classList.add('reveal-delay-2');
      if (i === 3) el.classList.add('reveal-delay-3');
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

function observeAll() {
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ─── ACTIVE NAV LINK ─────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinkEls.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}`
          ? 'var(--text)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ─── INIT ─────────────────────────────────────────────────────
(function init() {
  applyTheme(currentTheme);
  applyLang(currentLang);
  addRevealClasses();
  // Slight delay so initial paint is complete before observing
  requestAnimationFrame(() => {
    requestAnimationFrame(observeAll);
  });
})();
