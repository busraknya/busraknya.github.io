import type { Locale } from "@/lib/i18n";

export type Localized = Record<Locale, string>;

// Plain strings read the same in every language; use Localized only where the wording differs.
export function loc(value: string | Localized, lang: Locale): string {
  return typeof value === "string" ? value : value[lang];
}

// Source of truth: the CV and the public GitHub repositories. Keep the three in sync.
// "problem" = what had to be solved, "approach" = the engineering decisions.
// "hardPart", "result", "links" and "images" only show when filled in.
export type Project = {
  id: string;
  category: "mobile" | "web" | "ml";
  kind: string | Localized;
  name: Localized;
  problem: Localized;
  approach: Localized;
  hardPart?: Localized;
  result?: Localized;
  tags: string[];
  links?: { label: string | Localized; href: string }[]; // GitHub, demo, store: only real addresses
  // Screenshots: put the files in public/images/projects/<id>/ and list them here, for example
  // { src: "/images/projects/moodverse/home.webp", alt: { en: "Home screen", tr: "Ana ekran" } }
  images?: { src: string; alt: Localized }[];
};

const GH = "https://github.com/busraknya";

export const projects: Project[] = [
  {
    id: "taskflow-ai",
    category: "web",
    kind: { en: "Full-stack · Web & Android · In development", tr: "Full-stack · Web & Android · Geliştiriliyor" },
    name: { en: "TaskFlow — Team Task Management", tr: "TaskFlow — Ekip Görev Yönetimi" },
    problem: {
      en: "Once tasks are spread across chats, notes and different tools, small teams lose track of who's doing what and whether it'll be done on time.",
      tr: "Görevler mesajlara, notlara, farklı araçlara dağılınca küçük ekipler kimin neyle uğraştığını, işin zamanında bitip bitmeyeceğini takip edemiyor.",
    },
    approach: {
      en: "There's a Next.js web app, a NestJS backend with Prisma and PostgreSQL, a Kotlin/Compose Android app and a small FastAPI service. JWT login, roles and workspace checks keep each team inside its own data. Every Kanban update carries a version number, so if two people edit the same task, the older change gets rejected instead of quietly overwriting the newer one. Invite emails go through a Redis/BullMQ queue. On Android, status changes made offline are saved in Room, and WorkManager sends them once the connection is back.",
      tr: "Bir Next.js web uygulaması, Prisma ve PostgreSQL kullanan bir NestJS backend, Kotlin/Compose ile yazılmış bir Android uygulaması ve küçük bir FastAPI servisi var. JWT girişi, roller ve workspace kontrolleri sayesinde her ekip sadece kendi verisini görüyor. Kanban'daki her güncelleme bir sürüm numarası taşıyor; iki kişi aynı görevi değiştirirse eski değişiklik reddediliyor, yenisinin üstüne sessizce yazılmıyor. Davet e-postaları Redis/BullMQ kuyruğundan gidiyor. Android'de internet yokken yapılan durum değişiklikleri Room'a kaydediliyor, bağlantı gelince WorkManager gönderiyor.",
    },
    hardPart: {
      en: "The first delay-risk model was trained on six made-up examples, and it rated a task that was 30 days overdue as LOW risk. So I took it out. Right now no model ships with the app; it just says a prediction isn't available yet. That stays until a model trained on the team's own task history passes evaluation.",
      tr: "İlk gecikme riski modeli elle yazılmış altı örnekle eğitilmişti ve 30 gün gecikmiş bir görevi DÜŞÜK risk olarak gösterdi. Ben de modeli çıkardım. Şu an uygulamada hiç model yok, sadece tahminin henüz hazır olmadığını söylüyor. Ekibin kendi görev geçmişiyle eğitilen bir model testleri geçene kadar da böyle kalacak.",
    },
    result: {
      en: "Still in progress, and the code is private. I tested the model setup on 9,202 public Jira issues: in 5 projects the model beat the baselines, but the gain was not statistically confirmed, so the quality gate rejected every model. The blueprint repo shows the requirements, architecture, ML work and test results.",
      tr: "Hâlâ üzerinde çalışıyorum, kod gizli. Model yapısını 9.202 herkese açık Jira kaydıyla test ettim: 5 projede model baseline'ları geçti, ama fark istatistiksel olarak doğrulanmadı, bu yüzden kalite kapısı bütün modelleri reddetti. Blueprint reposunda gereksinimler, mimari, ML çalışması ve test sonuçları var.",
    },
    tags: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Redis", "Kotlin", "FastAPI", "Docker"],
    links: [{ label: { en: "Blueprint (GitHub)", tr: "Blueprint (GitHub)" }, href: `${GH}/taskflow-blueprint` }],
  },
  {
    id: "moodverse",
    category: "mobile",
    kind: { en: "Mobile & ML", tr: "Mobil & ML" },
    name: { en: "Moodverse — AI Mood Journal", tr: "Moodverse — AI Günlük Uygulaması" },
    problem: {
      en: "Privacy was the main constraint. Mood data should never leave the phone.",
      tr: "Asıl mesele gizlilikti. Ruh hali verisi telefondan hiç çıkmamalıydı.",
    },
    approach: {
      en: "I used a pretrained TensorFlow Lite sentiment model that runs completely offline, kept entries on the device with Room, and built a Jetpack Compose dashboard that shows how your mood changes over time.",
      tr: "Tamamen çevrimdışı çalışan, önceden eğitilmiş bir TensorFlow Lite duygu analizi modeli kullandım. Kayıtları Room ile telefonda tuttum, Jetpack Compose ile de ruh halinin zaman içinde nasıl değiştiğini gösteren bir ekran yaptım.",
    },
    tags: ["Kotlin", "Compose", "TFLite", "Room", "Hilt"],
    images: [
      { src: "/images/projects/moodverse/journal.jpg", alt: { en: "New entry screen with a photo attached", tr: "Fotoğraf eklenmiş yeni kayıt ekranı" } },
      { src: "/images/projects/moodverse/weekly.jpg", alt: { en: "Weekly mood dashboard in dark and light themes", tr: "Koyu ve açık temada haftalık duygu paneli" } },
      { src: "/images/projects/moodverse/monthly.jpg", alt: { en: "Monthly mood overview chart", tr: "Aylık duygu özeti grafiği" } },
    ],
    links: [
      { label: "CodeCanyon", href: "https://codecanyon.net/item/moodverse-ai-mood-journal-full-android-app-jetpack-compose/61348983" },
      { label: "GitHub", href: `${GH}/Compose-MoodVerse-Architecture` },
    ],
  },
  {
    id: "ai-screenshot-organizer",
    category: "ml",
    kind: { en: "Web & ML · AI internship, TNC Group", tr: "Web & ML · Yapay zekâ stajı, TNC Group" },
    name: { en: "AI Screenshot Organizer", tr: "AI Screenshot Organizer" },
    problem: {
      en: "Screenshots and saved images pile up, and finding one again is a pain.",
      tr: "Ekran görüntüleri ve kaydedilen resimler birikip duruyor, sonra aradığını bulmak tam bir dert.",
    },
    approach: {
      en: "I trained an image classifier in PyTorch (MobileNetV2, transfer learning) on a balanced set of 4,500 images from a Kaggle product dataset. It runs behind a FastAPI backend, and the React + TypeScript front end lets you upload a batch, filter by category and download everything as a ZIP.",
      tr: "PyTorch ile bir görüntü sınıflandırıcı eğittim (MobileNetV2, transfer learning). Kaggle'daki bir ürün veri setinden 4.500 görsellik dengeli bir alt küme kullandım. Model FastAPI arkasında çalışıyor; React + TypeScript arayüzünden toplu yükleme yapıp kategoriye göre filtreleyebiliyor, hepsini ZIP olarak indirebiliyorsun.",
    },
    result: {
      en: "It's a baseline: around 57% validation accuracy, around 66% once the classes are grouped into broader folders. It was trained on product photos, so real screenshots trip it up more. OCR is what I want to try next.",
      tr: "Şimdilik bir başlangıç sürümü. Doğrulamada yaklaşık %57, sınıflar daha geniş klasörlerde toplanınca yaklaşık %66. Ürün fotoğraflarıyla eğitildiği için gerçek ekran görüntülerinde daha çok yanılıyor. Sırada OCR denemek var.",
    },
    tags: ["React", "TypeScript", "FastAPI", "PyTorch", "MobileNetV2"],
    images: [
      { src: "/images/projects/ai-screenshot-organizer/result.jpg", alt: { en: "A classified screenshot sorted into Tech & Electronics, with ZIP export", tr: "Tech & Electronics klasörüne ayrılmış bir ekran görüntüsü ve ZIP indirme" } },
      { src: "/images/projects/ai-screenshot-organizer/upload.jpg", alt: { en: "Upload area and category filters", tr: "Yükleme alanı ve kategori filtreleri" } },
    ],
    links: [
      { label: { en: "Live demo", tr: "Canlı demo" }, href: "https://ai-screenshot-organizer-gamma.vercel.app/" },
      { label: "GitHub", href: `${GH}/ai-screenshot-organizer` },
      { label: { en: "ML notebook", tr: "ML not defteri" }, href: `${GH}/ai-screenshot-organizer-ml` },
    ],
  },
  {
    id: "novanote",
    category: "mobile",
    kind: { en: "Mobile", tr: "Mobil" },
    name: { en: "NovaNote — Notes App", tr: "NovaNote — Not Uygulaması" },
    problem: {
      en: "Accidentally losing a note is about the most annoying thing a notes app can do to you.",
      tr: "Bir not uygulamasının yapabileceği en sinir bozucu şey, notunu yanlışlıkla kaybettirmek.",
    },
    approach: {
      en: "So swipe-to-delete asks for confirmation, and you get a warning if you try to leave with unsaved changes. Clean Architecture and JUnit/MockK tests keep the code manageable as it grows.",
      tr: "Bu yüzden kaydırarak silerken onay soruluyor, kaydedilmemiş değişiklikle çıkmaya çalışınca da uyarı çıkıyor. Clean Architecture ve JUnit/MockK testleri sayesinde kod büyüse de dağılmıyor.",
    },
    tags: ["Kotlin", "Clean Architecture", "MVVM", "JUnit", "MockK"],
    links: [{ label: "Codester", href: "https://www.codester.com/items/59527/novanote-android-compose-notepad-app" }],
  },
  {
    id: "asset-tracking",
    category: "mobile",
    kind: { en: "Internship · Yaşar Bilgi", tr: "Staj · Yaşar Bilgi" },
    name: { en: "Asset Tracking System", tr: "Varlık Takip Sistemi" },
    problem: {
      en: "The company didn't have a reliable way to keep track of borrowed devices or who was responsible for them.",
      tr: "Şirkette ödünç verilen cihazları ve onlardan kimin sorumlu olduğunu takip etmenin güvenilir bir yolu yoktu.",
    },
    approach: {
      en: "A teammate and I built an Android app in Kotlin (XML views, MVVM, Room, Coroutines). Admins and employees have separate roles, and anyone borrowing a device has to take a photo first. Once the photos had to be shared between users, we added Firebase to sync the data.",
      tr: "Bir ekip arkadaşımla Kotlin ile bir Android uygulaması yaptık (XML arayüz, MVVM, Room, Coroutines). Yönetici ve çalışan rolleri ayrı; cihaz ödünç alan herkes önce fotoğraf çekmek zorunda. Fotoğraflar kullanıcılar arasında paylaşılmak zorunda kalınca verileri senkronize etmek için Firebase ekledik.",
    },
    tags: ["Kotlin", "XML", "MVVM", "Room", "Coroutines", "Firebase"],
  },
  {
    id: "memory-collection",
    category: "web",
    kind: "Web",
    name: { en: "Memory Collection Web App", tr: "Dijital Anı Defteri" },
    problem: {
      en: "I made this as a gift. Guests at a special day needed an easy way to leave a message, a photo or a voice note, and all of it had to stay private.",
      tr: "Bunu bir hediye olarak yaptım. Özel bir günün misafirleri kolayca mesaj, fotoğraf ya da ses kaydı bırakabilmeliydi, hepsi de gizli kalmalıydı.",
    },
    approach: {
      en: "I built it with React, TypeScript and Vite on top of Firebase (Firestore, Auth) and Cloudinary, and kept the backend small. PDF and ZIP exports are generated right in the browser with jsPDF, html2canvas and JSZip. Getting into the admin panel takes a Firebase login plus an extra secret key.",
      tr: "React, TypeScript ve Vite ile, Firebase (Firestore, Auth) ve Cloudinary üzerine kurdum, backend'i küçük tuttum. PDF ve ZIP çıktıları doğrudan tarayıcıda jsPDF, html2canvas ve JSZip ile oluşuyor. Yönetici paneline girmek için Firebase girişinin yanında ayrıca gizli bir anahtar gerekiyor.",
    },
    result: {
      en: "Real people used it. Part of the code stays private because it deals with personal data, and the screenshots use made-up data.",
      tr: "Gerçek insanlar kullandı. Kişisel veriyle çalıştığı için kodun bir kısmı gizli; ekran görüntülerindeki veriler de uydurma.",
    },
    tags: ["React", "TypeScript", "Vite", "Firebase", "Cloudinary"],
    images: [
      { src: "/images/projects/memory-collection/guest-form.jpg", alt: { en: "Guest form for leaving a message, photo or voice note (mock data)", tr: "Mesaj, fotoğraf veya ses kaydı bırakma formu (örnek veri)" } },
      { src: "/images/projects/memory-collection/admin-board.jpg", alt: { en: "Admin dashboard showing memories as cards (mock data)", tr: "Anıları kartlar halinde gösteren yönetici paneli (örnek veri)" } },
      { src: "/images/projects/memory-collection/export.jpg", alt: { en: "PDF and ZIP export, pagination and message modal (mock data)", tr: "PDF ve ZIP dışa aktarma, sayfalama ve mesaj penceresi (örnek veri)" } },
    ],
    links: [{ label: "GitHub", href: `${GH}/personal-memory-web-app` }],
  },
  {
    id: "resolve",
    category: "ml",
    kind: { en: "Machine Learning · AI internship, TNC Group", tr: "Makine Öğrenmesi · Yapay zekâ stajı, TNC Group" },
    name: { en: "Resolve — Service Request Time Prediction", tr: "Resolve — Talep Çözüm Süresi Tahmini" },
    problem: {
      en: "How many days does it take for a city service request to get closed?",
      tr: "Belediyeye gelen bir hizmet talebi kaç günde kapanıyor?",
    },
    approach: {
      en: "I pulled 1,000 closed requests from the City of Melbourne Open Data API and built a scikit-learn pipeline (imputation, one-hot encoding). Then I compared a baseline, linear regression, random forest and a log-transformed linear regression, and put the best one in a small Streamlit app. I left the completion date out on purpose, since it basically gives away the answer.",
      tr: "City of Melbourne Open Data API'sinden kapanmış 1.000 talep çektim, scikit-learn ile bir pipeline kurdum (eksik değer doldurma, one-hot encoding). Sonra baseline, doğrusal regresyon, random forest ve log dönüşümlü doğrusal regresyonu karşılaştırdım, en iyisini küçük bir Streamlit uygulamasına koydum. Kapanış tarihini bilerek dışarıda bıraktım, çünkü cevabı neredeyse direkt veriyor.",
    },
    result: {
      en: "The log-transformed linear regression got an MAE of 9.62 days, against 14.50 for the baseline. R² is still low, so these features only explain part of the picture.",
      tr: "Log dönüşümlü doğrusal regresyonun MAE'si 9,62 gün çıktı, baseline'da bu 14,50'ydi. R² hâlâ düşük, yani bu özellikler işin sadece bir kısmını açıklıyor.",
    },
    tags: ["Python", "scikit-learn", "pandas", "Streamlit"],
    images: [
      { src: "/images/projects/resolve/app.jpg", alt: { en: "Streamlit app predicting 8.2 days for a graffiti removal request", tr: "Grafiti temizleme talebi için 8,2 gün tahmin eden Streamlit uygulaması" } },
      { src: "/images/projects/resolve/category-median.jpg", alt: { en: "Resolution time summary by category in the notebook", tr: "Notebook'ta kategoriye göre çözüm süresi özeti" } },
    ],
    links: [{ label: "GitHub", href: `${GH}/resolve-ml` }],
  },
  {
    id: "supply-chain",
    category: "ml",
    kind: { en: "Data Analysis", tr: "Veri Analizi" },
    name: { en: "Supply Chain Delivery Analysis", tr: "Tedarik Zinciri Teslimat Analizi" },
    problem: {
      en: "Many orders arrive late. How many, and why: the region, the product category or the shipping mode?",
      tr: "Siparişlerin çoğu geç geliyor. Ne kadarı, ve neden: bölge mi, ürün kategorisi mi, kargo türü mü?",
    },
    approach: {
      en: "I built a reusable KNIME workflow on 180,519 order items from the DataCo dataset (Kaggle). It cleans the data, adds delay columns, compares late rates by shipping mode, region and category, and writes a monthly Excel report with 6 sheets. I removed 7,754 cancelled and suspected fraud orders: they were never delivered but counted as on time, so they made the late rate look lower.",
      tr: "DataCo veri setindeki (Kaggle) 180.519 sipariş kalemi üzerinde tekrar kullanılabilir bir KNIME workflow'u kurdum. Veriyi temizliyor, gecikme sütunları ekliyor, geç teslimat oranını kargo türü, bölge ve kategoriye göre karşılaştırıyor ve 6 sayfalık aylık bir Excel raporu yazıyor. İptal edilen ve şüpheli 7.754 siparişi çıkardım: hiç teslim edilmemişlerdi ama zamanında sayılıyorlardı, bu da geç teslimat oranını düşük gösteriyordu.",
    },
    result: {
      en: "57.3% of orders are late. Shipping mode is the main reason, not region. First Class promises 1 day but always takes 2, so 100% of it looks late: the problem is the promise, not the shipping. The data looks simulated, so this is a practice analysis.",
      tr: "Siparişlerin %57,3'ü geç teslim ediliyor. Asıl sebep bölge değil, kargo türü. First Class 1 gün söz veriyor ama hep 2 gün sürüyor, bu yüzden %100'ü geç görünüyor: sorun kargoda değil, verilen sözde. Veri simüle edilmiş gibi duruyor, yani bu bir alıştırma analizi.",
    },
    tags: ["KNIME", "Data Cleaning", "Excel", "Data Analysis"],
    images: [
      { src: "/images/projects/supply-chain/workflow.jpg", alt: { en: "KNIME workflow in six steps: load, clean, new columns, analysis, monthly report, charts and Excel", tr: "Altı adımlı KNIME workflow'u: yükleme, temizleme, yeni sütunlar, analiz, aylık rapor, grafikler ve Excel" } },
      { src: "/images/projects/supply-chain/late_rate_by_shipping_mode.jpg", alt: { en: "Late delivery rate by shipping mode", tr: "Kargo türüne göre geç teslimat oranı" } },
    ],
    links: [{ label: "GitHub", href: `${GH}/supply-chain-delivery-analysis` }],
  },
  {
    id: "post-operative-risk",
    category: "ml",
    kind: { en: "Machine Learning", tr: "Makine Öğrenmesi" },
    name: { en: "Post-Operative Risk Predictor", tr: "Ameliyat Sonrası Risk Tahmini" },
    problem: {
      en: "With imbalanced clinical data, a model can look accurate and still miss the patients who need attention the most.",
      tr: "Dengesiz klinik verilerde bir model doğru görünüp en çok dikkat gereken hastaları kaçırabiliyor.",
    },
    approach: {
      en: "I compared logistic regression, a depth-limited decision tree and a random forest. I cared more about recall on the risky class than overall accuracy, so high-risk cases wouldn't slip through.",
      tr: "Lojistik regresyon, derinliği sınırlı bir karar ağacı ve random forest'ı karşılaştırdım. Yüksek riskli vakalar gözden kaçmasın diye genel doğruluktan çok riskli sınıftaki recall'a baktım.",
    },
    result: {
      en: "Random forest gave the most consistent recall on risky cases, and I kept the decision tree because it's easier to explain. The dataset is small, so the results are exploratory, not something to diagnose with.",
      tr: "Riskli vakalarda en tutarlı recall'u random forest verdi; karar ağacını da açıklaması kolay olduğu için tuttum. Veri seti küçük, o yüzden sonuçlar keşif amaçlı, teşhis için değil.",
    },
    tags: ["Python", "scikit-learn", "pandas", "Random Forest"],
    links: [{ label: "GitHub", href: `${GH}/postoperative-risk-prediction` }],
  },
];

export type Experience = {
  id: string;
  period: Localized;
  role: Localized;
  org?: string;
  description: Localized;
};

export const experience: Experience[] = [
  {
    id: "independent",
    period: { en: "2025 – Present", tr: "2025 – Günümüz" },
    role: { en: "Independent Software Developer", tr: "Bağımsız Yazılım Geliştirici" },
    description: {
      en: "I work on my own ideas from start to finish: I think them through, analyze, research, learn what I need and build them. I published Moodverse on CodeCanyon and NovaNote on Codester, and I work on web, data and AI projects like TaskFlow and AI Screenshot Organizer.",
      tr: "Kendi fikirlerim üzerinde baştan sona çalışıyorum: düşünüyor, analiz ediyor, araştırıyor, gerekeni öğrenip uyguluyorum. Moodverse'ü CodeCanyon'da, NovaNote'u Codester'da yayınladım. TaskFlow ve AI Screenshot Organizer gibi web, veri ve yapay zekâ projeleri üzerinde çalışıyorum.",
    },
  },
  {
    id: "tnc-ai",
    period: { en: "Sep 2026 – Oct 2026", tr: "Eyl 2026 – Eki 2026" },
    role: { en: "AI Intern", tr: "Yapay Zekâ Stajyeri" },
    org: "TNC Group",
    description: {
      en: "Remote. I built AI Screenshot Organizer from start to finish: I trained the image model, served it with FastAPI and made the React interface. I also built Resolve, a model that predicts how long a city service request takes. Mentors reviewed each project. In the generative AI part, I wrote structured prompts to create a content set for a software product: a brand voice guide, a 7-day content calendar, a blog post, images, a short video and a voiceover. I checked every piece for copyright and made-up facts.",
      tr: "Uzaktan. AI Screenshot Organizer'ı baştan sona yaptım: görüntü modelini eğittim, FastAPI ile servis ettim ve React arayüzünü kurdum. Bir belediye hizmet talebinin kaç günde kapanacağını tahmin eden Resolve modelini de geliştirdim. Her projeyi mentorlar inceledi. Üretken yapay zekâ bölümünde, yapılandırılmış promptlarla bir yazılım ürünü için içerik seti hazırladım: marka sesi rehberi, 7 günlük içerik takvimi, blog yazısı, görseller, kısa video ve seslendirme. Her parçayı telif ve uydurma bilgi açısından kontrol ettim.",
    },
  },
  {
    id: "tnc-it",
    period: { en: "Jul 2026 – Aug 2026", tr: "Tem 2026 – Ağu 2026" },
    role: { en: "IT Intern", tr: "BT Stajyeri" },
    org: "TNC Group",
    description: {
      en: "Remote. I planned the first version of TaskFlow, my own product, as an IT project: 12 weeks in six 2-week Scrum sprints. I picked a matrix organization model, so teams like security, QA and operations can work together on one project, and I wrote down what each of the 9 IT departments does in every SDLC phase. I chose Agile because requirements can change, and microservices so the ML service can grow on its own. I explained all of this in a written report.",
      tr: "Uzaktan. Kendi ürünüm TaskFlow'un ilk versiyonunu bir BT projesi olarak planladım: 12 hafta, 2 haftalık 6 Scrum sprinti. Güvenlik, QA ve operasyon gibi ekipler aynı projede birlikte çalışabilsin diye matris organizasyon modelini seçtim; 9 BT departmanının her SDLC aşamasında ne yaptığını yazdım. Gereksinimler değişebileceği için Agile'ı, ML servisi bağımsız büyüyebilsin diye mikroservis mimarisini seçtim. Hepsini yazılı bir raporda gerekçelendirdim.",
    },
  },
  {
    id: "yasar-bilgi",
    period: { en: "Aug 2024 – Oct 2024", tr: "Ağu 2024 – Eki 2024" },
    role: { en: "Software Engineer Intern", tr: "Yazılım Mühendisi Stajyer" },
    org: "Yaşar Bilgi",
    description: {
      en: "Izmir. A teammate and I built an Android app to track borrowed devices and who's responsible for them, using Kotlin, XML, MVVM, Room and Coroutines. We added user roles and photo confirmation, and when the photos had to be shared between users, we added Firebase to sync the data. We had weekly progress meetings, and I wrote reports to keep track of the work.",
      tr: "İzmir. Bir ekip arkadaşımla ödünç verilen cihazları ve onlardan kimin sorumlu olduğunu takip eden bir Android uygulaması geliştirdik. Kotlin, XML, MVVM, Room ve Coroutines kullandık; kullanıcı rolleri ve fotoğraflı onay ekledik, fotoğraflar kullanıcılar arasında paylaşılmak zorunda kalınca verileri senkronize etmek için Firebase ekledik. Her hafta ilerleme toplantısı yaptık, ben de işin takibi için raporlar hazırladım.",
    },
  },
];

export const domains: { id: string; name: Localized; tech: Localized }[] = [
  {
    id: "mobile",
    name: { en: "Mobile Development", tr: "Mobil Geliştirme" },
    tech: { en: "Kotlin · Jetpack Compose · Room · Hilt · MVVM", tr: "Kotlin · Jetpack Compose · Room · Hilt · MVVM" },
  },
  {
    id: "web",
    name: { en: "Web & Backend", tr: "Web & Backend" },
    tech: { en: "React · Next.js · NestJS · FastAPI · PostgreSQL", tr: "React · Next.js · NestJS · FastAPI · PostgreSQL" },
  },
  {
    id: "ml",
    name: { en: "AI & Data", tr: "Yapay Zeka & Veri" },
    tech: { en: "PyTorch · TensorFlow Lite · scikit-learn · pandas", tr: "PyTorch · TensorFlow Lite · scikit-learn · pandas" },
  },
];

// Same groups and order as the CV.
export type SkillGroup = "languages" | "engineering" | "mobile" | "web" | "databases" | "ml" | "tools" | "spoken";
export const skills: { id: SkillGroup; items: (string | Localized)[] }[] = [
  { id: "languages", items: ["Kotlin", "Java", "Python", "TypeScript", "SQL"] },
  { id: "engineering", items: ["OOP", "Data Structures & Algorithms", "MVVM", "Clean Architecture", "REST APIs", "Unit Testing"] },
  { id: "mobile", items: ["Android SDK", "Jetpack Compose", "Coroutines", "Flow", "Room", "Hilt", "Retrofit", "Firebase"] },
  { id: "web", items: ["React", "Next.js", "Tailwind CSS", "NestJS", "FastAPI", "Node.js"] },
  { id: "databases", items: ["PostgreSQL", "SQLite", "Firestore", "MongoDB"] },
  { id: "ml", items: ["AI-Assisted Development", "PyTorch", "TensorFlow Lite", "scikit-learn", "pandas", "NumPy"] },
  { id: "tools", items: ["Git", "GitHub", "Docker Compose", "KNIME", "Android Studio", "Postman", "Thunder Client", "JUnit", "MockK"] },
  { id: "spoken", items: [{ en: "Turkish (native)", tr: "Türkçe (ana dil)" }, { en: "English (B1)", tr: "İngilizce (B1)" }] },
];

export const education = {
  school: "Süleyman Demirel University",
  place: { en: "Isparta, Turkey", tr: "Isparta" },
  degree: { en: "B.Sc. in Computer Engineering", tr: "Bilgisayar Mühendisliği, Lisans" },
  period: "2020 – 2024",
};

export const certifications: { name: string; issuer: string; date: Localized; href: string }[] = [
  {
    name: "Machine Learning Specialization",
    issuer: "DeepLearning.AI & Stanford Online",
    date: { en: "Dec 2025", tr: "Ara 2025" },
    href: "https://coursera.org/share/2c6de42a8f86eeeb1c334525ac84082d",
  },
  {
    name: "IBM Data Science Professional Certificate",
    issuer: "IBM",
    date: { en: "Mar 2024", tr: "Mar 2024" },
    href: "https://coursera.org/share/4cd5f696cf7fda8906e13236a7d75d21",
  },
];

export const contact = { email: "busrakonya5@gmail.com" };
