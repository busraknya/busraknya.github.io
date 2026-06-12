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
    hero_title:   'Software Engineer',
    hero_sub_1:   'Building software products from idea to implementation.',
    hero_sub_2:   'Experienced across different stages of product development, from user-facing applications to intelligent systems.',
    cta_email:    'Email',
    cta_github:   'GitHub',
    cta_linkedin: 'LinkedIn',

    about_title:  'Computer Engineer & Software Developer',
    about_p1:     'I am a Computer Engineering graduate working as a Software Engineer, with a strong foundation across mobile, web, and data-driven systems.',
    about_p2:     'My experience includes building production-ready Android apps using Kotlin and Jetpack Compose, crafting scalable full-stack web platforms, and implementing on-device Machine Learning models. I focus on clean system architecture, code maintainability, and testing.',
    about_p3:     'I enjoy turning complex engineering problems into practical, user-centric software products, with a keen interest in the intersection of mobile platforms and smart backend systems.',

    domain_mobile:      'Mobile Engineering',
    domain_mobile_desc: 'Jetpack Compose · Clean Architecture · Hilt · Coroutines · TFLite',
    domain_web:         'Full-Stack Web',
    domain_web_desc:    'React · Next.js · Firebase · Node.js · REST APIs',
    domain_ml:          'AI & Data Integration',
    domain_ml_desc:     'Python · Scikit-learn · On-device ML · Data Processing',

    projects_title: 'Featured Projects',
    filter_all:     'All',
    filter_mobile:  'Mobile',
    filter_web:     'Web',
    filter_ml:      'ML',

    proj1_name: 'Moodverse (AI Mood Journal)',
    proj1_desc: 'A production Android app utilizing on-device TensorFlow Lite for offline sentiment analysis on journal entries. Built following MVVM, Room, and Hilt architecture guidelines.',
    
    proj2_name: 'NovaNote (Notes App)',
    proj2_desc: 'A fully offline notes app implementing Clean Architecture, MVVM, and Room. Built with swipe-to-delete flows and robust unit testing using JUnit and MockK.',
    
    proj3_name: 'Device Tracking System',
    proj3_desc: 'An Android asset tracking application designed during my internship at Yaşar Bilgi. Implemented role-based workflows, photo confirmation, and reliable Firebase online/offline data sync.',
    
    proj4_name: 'Memory Collection Web App',
    proj4_desc: 'A real-world web application used by actual users to gather multimedia memories. Generates PDF and ZIP exports fully client-side to eliminate backend dependencies.',
    
    proj5_name: 'Post-Operative Risk Predictor',
    proj5_desc: 'A clinical machine learning model compared across algorithms like Decision Trees and Random Forests. Prioritized recall to minimize missed high-risk patient cases.',
    
    proj6_name: 'Food Ordering Platform',
    proj6_desc: 'A restaurant management application featuring a complete administrative CRUD panel, dynamic state management, and optimized rendering using Next.js and TailwindCSS.',

    skills_title:     'Technical Stack',
    skill_languages:  'Languages',
    skill_frameworks: 'Frameworks & Libraries',
    skill_databases:  'Databases',
    skill_tools:      'Tools & Workflow',

    // New keys for combined Contact & Experience Section
    contact_label_exp:    'Background',
    contact_title_exp:    'Professional Journey',
    contact_title:        'Let\'s Connect',
    contact_sub:          'Open to software engineering opportunities, product-focused teams, and innovative technical conversations.',
    contact_email:        'Email',
    contact_email_val:    'Send a direct email',
    contact_github_val:   'Explore repositories & code',
    contact_linkedin_val: 'Connect and chat professionally',

    exp1_role:          'Software Engineer (Independent)',
    exp1_desc:          'Developing independent mobile apps. Applied Clean Architecture with MVVM, Room, and Hilt, and integrated TensorFlow Lite for fully offline sentiment analysis.',
    exp2_role:          'Software Developer Intern',
    exp2_desc:          'Designed and built an Android asset tracking app at Yaşar Bilgi. Implemented role-based workflows, photo verification, and Firebase sync.',

    footer_copy: 'Built with precision. No frameworks harmed.',
  },

  tr: {
    nav_about:    'Hakkımda',
    nav_projects: 'Projeler',
    nav_skills:   'Yetenekler',
    nav_contact:  'İletişim',

    hero_badge:   'Fırsatlara açık',
    hero_title:   'Yazılım Mühendisi',
    hero_sub_1:   'Fikir aşamasından uygulamaya kadar yazılım ürünleri geliştiriyorum.',
    hero_sub_2:   'Kullanıcı odaklı uygulamalardan akıllı sistemlere kadar ürün geliştirme sürecinin farklı aşamalarında deneyim sahibiyim.',
    cta_email:    'E-posta',
    cta_github:   'GitHub',
    cta_linkedin: 'LinkedIn',

    about_title:  'Bilgisayar Mühendisi & Yazılım Geliştirici',
    about_p1:     'Mobil, web ve veri odaklı sistemlerde güçlü bir temele sahip, yazılım mühendisi olarak çalışan bir Bilgisayar Mühendisliği mezunuyum.',
    about_p2:     'Deneyimlerim arasında; Kotlin ve Jetpack Compose kullanarak yayına hazır Android uygulamaları geliştirmek, ölçeklenebilir tam yığın web platformları tasarlamak ve cihaz üzerinde çalışan Yapay Zeka modelleri entegre etmek yer alıyor. Temiz sistem mimarisine, kodun sürdürülebilirliğine ve test süreçlerine odaklanıyorum.',
    about_p3:     'Karmaşık mühendislik problemlerini pratik ve kullanıcı odaklı yazılım ürünlerine dönüştürmekten keyif alıyorum. Mobil platformlar ile akıllı servislerin kesişimine özel bir ilgi duyuyorum.',

    domain_mobile:      'Mobil Mühendisliği',
    domain_mobile_desc: 'Jetpack Compose · Clean Architecture · Hilt · Coroutines · TFLite',
    domain_web:         'Full-Stack Web',
    domain_web_desc:    'React · Next.js · Firebase · Node.js · REST API\'lar',
    domain_ml:          'Yapay Zeka ve Veri',
    domain_ml_desc:     'Python · Scikit-learn · Cihaz Üstü ML · Veri İşleme',

    projects_title: 'Öne Çıkan Projeler',
    filter_all:     'Tümü',
    filter_mobile:  'Mobil',
    filter_web:     'Web',
    filter_ml:      'ML',

    proj1_name: 'Moodverse (AI Günlük Uygulaması)',
    proj1_desc: 'Günlük girişlerinin analizi için TensorFlow Lite ile cihaz üzerinde tamamen çevrimdışı çalışan bir yapay zeka entegrasyonuna sahip Android uygulaması. MVVM, Room ve Hilt mimarisiyle geliştirilmiştir.',
    
    proj2_name: 'NovaNote (Not Defteri)',
    proj2_desc: 'Clean Architecture, MVVM ve Room mimarileri takip edilerek geliştirilmiş, internet gerektirmeyen not uygulaması. Kaydırarak silme onayları ve JUnit/MockK ile yazılmış birim testler içerir.',
    
    proj3_name: 'Cihaz Takip Sistemi',
    proj3_desc: 'Yaşar Bilgi stajım sırasında geliştirilmiş, kurumsal donanım cihazlarının takibini kolaylaştıran Android uygulaması. Rol tabanlı kullanıcı akışları, fotoğraf doğrulama ve Firebase çevrimdışı senkronizasyon içerir.',
    
    proj4_name: 'Dijital Anı Defteri (Web)',
    proj4_desc: 'Gerçek kullanıcılar tarafından kullanılan ve özel günler için multimedya anıları bir araya toplayan canlıda bir web uygulaması. Arka plan yükünü sıfırlamak için istemci tarafında PDF ve ZIP derler.',
    
    proj5_name: 'Ameliyat Sonrası Risk Tahmini',
    proj5_desc: 'Karar Ağaçları ve Rastgele Orman (Random Forest) gibi algoritmaların dengesiz bir klinik veri setinde karşılaştırıldığı makine öğrenimi projesi. Yüksek riskli hastaları atlamamak için duyarlılık (recall) metriğine odaklanılmıştır.',
    
    proj6_name: 'Yemek Sipariş ve Yönetim Paneli',
    proj6_desc: 'Restoran yönetim süreçlerini kolaylaştıran dinamik sepet yönetimi ve kapsamlı yönetici CRUD paneline sahip, Next.js ve TailwindCSS ile optimize edilmiş web uygulaması.',

    skills_title:     'Teknik Yetenek Seti',
    skill_languages:  'Diller',
    skill_frameworks: 'Çerçeve & Kütüphaneler',
    skill_databases:  'Veritabanları',
    skill_tools:      'Araçlar ve İş Akışı',

    // New keys for combined Contact & Experience Section
    contact_label_exp:    'Özgeçmiş',
    contact_title_exp:    'Mesleki Yolculuk',
    contact_title:        'İletişime Geçin',
    contact_sub:          'Yazılım mühendisliği fırsatlarına, ürün odaklı ekiplere ve yenilikçi teknik sohbetlere açığım.',
    contact_email:        'E-posta',
    contact_email_val:    'Doğrudan e-posta gönderin',
    contact_github_val:   'Kodları ve projeleri inceleyin',
    contact_linkedin_val: 'Bağlantı kurun ve iletişime geçin',

    exp1_role:          'Yazılım Mühendisi (Bağımsız)',
    exp1_desc:          'Bağımsız mobil uygulamalar geliştiriyorum. Clean Architecture, MVVM, Room ve Hilt kullanarak sürdürülebilir mimariler kurdum ve TensorFlow Lite ile cihaz üzerinde çalışan çevrimdışı duygu analizi modelleri entegre ettim.',
    exp2_role:          'Yazılım Geliştirici Stajyer',
    exp2_desc:          'Yaşar Bilgi stajım kapsamında kurumsal cihaz takip uygulaması geliştirdim. Rol tabanlı kullanıcı akışları, fotoğraf doğrulama adımları ve Firebase entegrasyonu uyguladım.',

    footer_copy: 'Titizlikle inşa edildi. Hiçbir framework\'e zarar verilmedi.',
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
}, { threshold: 0.4 }); 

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