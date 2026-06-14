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

    hero_badge: 'Open to new opportunities',
    hero_title: 'Software Engineer',
    hero_sub_1: 'I design and build software products from idea to release.',
    hero_sub_2: 'I like to understand the problem first — then pick the right tool to solve it.',

    cta_email:    'Email',
    cta_github:   'GitHub',
    cta_linkedin: 'LinkedIn',

    about_title: 'Software Engineer',
    about_p1: 'I am a Computer Engineering graduate who builds software products end to end. I work mostly with Android and mobile, but I also build web apps and integrate data solutions when the project needs it.',
    about_p2: 'I care about the full lifecycle: understanding what users actually need, designing a clear architecture, writing code that is easy to test, and improving things after launch.',
    about_p3: 'For me, good engineering starts with the right question: what problem are we actually solving? The technology follows from that.',

    domain_mobile:      'Mobile Development',
    domain_mobile_desc: 'Kotlin · Jetpack Compose · Clean Architecture · MVVM',
    domain_web:         'Web Development',
    domain_web_desc:    'React · Next.js · Firebase · REST APIs',
    domain_ml:          'AI & Data',
    domain_ml_desc:     'TensorFlow Lite · Scikit-learn · On-device ML',

    projects_title: 'Featured Projects',
    filter_all:     'All',
    filter_mobile:  'Mobile',
    filter_web:     'Web',
    filter_ml:      'ML',

    proj1_name: 'Moodverse — AI Mood Journal',
    proj1_desc: 'The core constraint was privacy: mood data should never leave the device. I integrated a TensorFlow Lite model to run sentiment analysis fully offline, and built a Jetpack Compose dashboard to visualize mood trends over time.',

    proj2_name: 'NovaNote — Notes App',
    proj2_desc: 'Losing notes by accident is one of the most frustrating things in a notes app. I added swipe-to-delete confirmation and unsaved-changes warnings to prevent it. Clean Architecture and JUnit/MockK tests keep the code maintainable as it grows.',

    proj3_name: 'Asset Tracking System',
    proj3_desc: 'The company had no reliable way to track borrowed hardware. I built an Android app with role-based flows for admins and employees, mandatory photo confirmation on each borrowing action, and Firebase sync to keep records consistent even when offline.',

    proj4_name: 'Memory Collection Web App',
    proj4_desc: 'People needed a private space to collect multimedia messages for special occasions, but server costs were a barrier. I built the app so all PDF and ZIP exports are generated on the client side — no backend needed, no hosting costs.',

    proj5_name: 'Post-Operative Risk Predictor',
    proj5_desc: 'On imbalanced clinical datasets, a model can look accurate while still missing the patients who need attention most. I prioritized recall over raw accuracy so high-risk cases are not overlooked.',

    proj6_name: 'Food Ordering Platform',
    proj6_desc: 'Restaurant staff needed to update the menu in real time without asking a developer every time. I built an admin dashboard with Next.js and React so the team could manage items on their own.',

    skills_title:     'Technical Stack',
    skill_languages:  'Languages',
    skill_frameworks: 'Frameworks & Libraries',
    skill_databases:  'Databases',
    skill_tools:      'Tools & Workflow',

    contact_label_exp:    'Experience',
    contact_title_exp:    'Professional Experience',
    contact_title:        'Get in Touch',
    contact_sub:          'Open to software engineering roles, product-focused teams, and remote opportunities.',
    contact_email:        'Email',
    contact_email_val:    'Send me an email',
    contact_github_val:   'Browse my projects',
    contact_linkedin_val: 'Connect with me',

    exp1_role: 'Independent Software Engineer',
    exp1_desc: 'I designed, built, and published two Android apps — Moodverse and NovaNote — on CodeCanyon and Codester. I handled everything myself: system architecture, offline-first design, on-device ML integration, unit testing with JUnit and MockK, and release.',

    exp2_role: 'Software Developer Intern',
    exp2_desc: 'At Yaşar Bilgi, the company had no reliable system for tracking borrowed hardware. I built an Android app with role-based flows, Firebase sync, and photo confirmation — my first experience solving a real business problem end to end.',

    footer_copy: 'Designed and built with care.',
  },

  tr: {
    nav_about:    'Hakkımda',
    nav_projects: 'Projeler',
    nav_skills:   'Yetenekler',
    nav_contact:  'İletişim',

    hero_badge: 'Yeni fırsatlara açık',
    hero_title: 'Yazılım Mühendisi',
    hero_sub_1: 'Fikir aşamasından yayına kadar yazılım ürünleri tasarlıyor ve geliştiriyorum.',
    hero_sub_2: 'Önce problemi anlamayı, sonra ona en uygun çözümü seçmeyi tercih ediyorum.',

    cta_email:    'E-posta',
    cta_github:   'GitHub',
    cta_linkedin: 'LinkedIn',

    about_title: 'Yazılım Mühendisi',
    about_p1: 'Bilgisayar Mühendisliği mezunuyum; yazılım ürünlerini baştan sona kendim geliştiriyorum. Ağırlıklı olarak Android ve mobil üzerine çalışıyorum, ama projenin ihtiyacına göre web uygulamaları da yapıyor, veri çözümleri de entegre ediyorum.',
    about_p2: 'Sürecin her aşamasını önemsiyorum: kullanıcının gerçekte neye ihtiyacı olduğunu anlamak, temiz bir mimari kurmak, test edilebilir kod yazmak ve yayından sonra iyileştirmeye devam etmek.',
    about_p3: 'Benim için iyi mühendislik doğru soruyla başlar: aslında hangi problemi çözüyoruz? Teknoloji bunun ardından gelir.',

    domain_mobile:      'Mobil Geliştirme',
    domain_mobile_desc: 'Kotlin · Jetpack Compose · Clean Architecture · MVVM',
    domain_web:         'Web Geliştirme',
    domain_web_desc:    'React · Next.js · Firebase · REST API\'lar',
    domain_ml:          'Yapay Zeka & Veri',
    domain_ml_desc:     'TensorFlow Lite · Scikit-learn · Cihaz Üstü YZ',

    projects_title: 'Öne Çıkan Projeler',
    filter_all:     'Tümü',
    filter_mobile:  'Mobil',
    filter_web:     'Web',
    filter_ml:      'ML',

    proj1_name: 'Moodverse — AI Günlük Uygulaması',
    proj1_desc: 'Asıl kısıt gizlilikteydi: ruh hali verilerinin cihazı terk etmemesi gerekiyordu. TensorFlow Lite modelini tamamen çevrimdışı çalışacak şekilde entegre ettim; Jetpack Compose ile de zaman içindeki duygu değişimlerini gösteren bir analiz paneli yaptım.',

    proj2_name: 'NovaNote — Not Uygulaması',
    proj2_desc: 'Bir not uygulamasında en can sıkıcı şeylerden biri notları kazara kaybetmek. Bunu önlemek için silme onayı ve kaydedilmemiş değişiklik uyarısı ekledim. Clean Architecture ve JUnit/MockK testleri de kod büyüdükçe yönetilebilir kalmasını sağlıyor.',

    proj3_name: 'Varlık Takip Sistemi',
    proj3_desc: 'Şirketin ödünç alınan donanımları takip etmek için güvenilir bir sistemi yoktu. Yönetici ve çalışan akışlarını, her ödünç alma işleminde zorunlu fotoğraf doğrulamasını ve çevrimdışıyken bile kayıtların tutarlı kalmasını sağlayan Firebase senkronizasyonunu içeren bir Android uygulaması geliştirdim.',

    proj4_name: 'Dijital Anı Defteri',
    proj4_desc: 'İnsanlar özel günler için anı ve mesaj toplayabilecekleri özel bir alana ihtiyaç duyuyordu, ama sunucu maliyetleri engel oluyordu. Tüm PDF ve ZIP çıktılarını tamamen istemci tarafında üretecek şekilde tasarladım — ne backend gerekti ne de hosting maliyeti.',

    proj5_name: 'Ameliyat Sonrası Risk Tahmini',
    proj5_desc: 'Dengesiz klinik veri setlerinde bir model, genel doğruluğu yüksek görünürken en kritik hastaları atlayabilir. Yüksek riskli vakaların gözden kaçmaması için ham doğruluk yerine recall metriğini optimize ettim.',

    proj6_name: 'Yemek Sipariş Platformu',
    proj6_desc: 'Restoran çalışanlarının her güncelleme için yazılımcıya ihtiyaç duymadan menüyü anlık yönetebilmesi gerekiyordu. Next.js ve React ile ekibin kendi başına yönetebileceği bir admin paneli geliştirdim.',

    skills_title:     'Teknik Yetenek Seti',
    skill_languages:  'Diller',
    skill_frameworks: 'Çerçeve & Kütüphaneler',
    skill_databases:  'Veritabanları',
    skill_tools:      'Araçlar & İş Akışı',

    contact_label_exp:    'Deneyim',
    contact_title_exp:    'Mesleki Deneyim',
    contact_title:        'İletişime Geçin',
    contact_sub:          'Yazılım mühendisliği rollerine, ürün odaklı ekiplere ve uzaktan çalışma fırsatlarına açığım.',
    contact_email:        'E-posta',
    contact_email_val:    'Bana e-posta gönderin',
    contact_github_val:   'Projelerimi inceleyin',
    contact_linkedin_val: 'Bağlantı kurun',

    exp1_role: 'Bağımsız Yazılım Mühendisi',
    exp1_desc: 'Moodverse ve NovaNote adlı iki Android uygulamasını bağımsız olarak tasarlayıp geliştirdim ve CodeCanyon ile Codester\'da yayınladım. Mimari tasarımdan çevrimdışı-öncelikli yapıya, cihaz üstü YZ entegrasyonundan JUnit/MockK testlerine kadar her şeyi kendim yönettim.',

    exp2_role: 'Yazılım Geliştirici Stajyer',
    exp2_desc: 'Yaşar Bilgi\'de, şirketin ödünç alınan donanımları takip etmek için güvenilir bir sisteme ihtiyacı vardı. Rol tabanlı kullanıcı akışları, Firebase senkronizasyonu ve fotoğraf doğrulaması içeren bir Android uygulaması geliştirdim. Gerçek bir kurumsal problemi baştan sona kodla çözdüğüm ilk deneyimim oldu.',

    footer_copy: 'Özenle tasarlandı ve geliştirildi.',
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
      if (el.tagName === 'H2' || el.tagName === 'P') {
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
  '.skill-group', '.contact-item', '.contact-sub', '.timeline-item'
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
      
      // 1. Menüdeki aktif linkin rengini günceller
      navLinkEls.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}`
          ? 'var(--text)'
          : '';
      });

      if (history.replaceState) {
        history.replaceState(null, null, `#${id}`);
      }
    }
  });
}, { threshold: 0.4 }); // Görünürlük oranı tetikleme hassasiyeti

sections.forEach(s => sectionObserver.observe(s));

// ─── INIT ─────────────────────────────────────────────────────
(function init() {
  applyTheme(currentTheme);
  applyLang(currentLang);
  addRevealClasses();
  requestAnimationFrame(() => {
    requestAnimationFrame(observeAll);
  });
})();