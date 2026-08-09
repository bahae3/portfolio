/* ============================================================
   translations.js — i18n dictionary (FR primary, AR, EN)
   Updated: August 2026 — Post-graduation & Freelance experience
   ============================================================ */

const i18n = {

  /* ──────────── FRENCH (default) ──────────── */
  fr: {
    // Navigation
    nav_about: "À propos",
    nav_skills: "Compétences",
    nav_experience: "Expérience",
    nav_projects: "Projets",
    nav_contact: "Contact",

    // Hero
    hero_name: "El Assaoui<br><em>Bahae Ddine</em>",
    hero_badge: "Disponible — CDI & Freelance",
    hero_title: "<strong>Ingénieur Logiciel</strong> · Développeur Full-Stack",
    hero_desc: "Ingénieur logiciel diplômé de l'UIR, spécialisé en conception d'applications web sécurisées, architectures REST, intégration d'IA (Llama 3.2) et solutions mises en production.",
    hero_cta_contact: "Me contacter",
    hero_cta_projects: "Voir mes projets",
    hero_cta_cv: "Télécharger CV",

    // Stats
    stat_experiences: "Expériences",
    stat_repos: "Repos GitHub",
    stat_techs: "Technologies",

    // About
    about_label: "À propos de moi",
    about_title: "Ingénieur Software & Full-Stack<br>diplômé & passionné",
    about_p1: "Je suis <strong>El Assaoui Bahae Ddine</strong>, ingénieur en informatique diplômé de l'Université Internationale de Rabat (UIR), spécialité Génie Logiciel. Au fil de mon parcours, j'ai conçu et déployé des solutions logicielles complètes pour des administrations publiques (Douanes, DGI), des entreprises internationales (DXC Technology) et en mission Freelance.",
    about_p2: "Ma spécialisation couvre le développement <strong>Full-Stack</strong> moderne (Java/Spring Boot, Python/Flask, Angular, React), la sécurité applicative (JWT, RBAC, Spring Security), les bases de données relationnelles (PostgreSQL, MySQL), ainsi que l'intégration d'assistants IA (Llama 3.2) et la conformité d'accessibilité (WCAG / RTL).",
    about_highlight: "Passionné par l'architecture logicielle propre, les moteurs d'ordonnancement (Quartz), la performance applicative et l'intégration de modèles IA génératifs.",
    about_btn_cv: "Télécharger mon CV (PDF)",

    // Info cards
    info_edu_label: "Formation",
    info_edu_val: "Diplôme d'Ingénieur — UIR Rabat (Génie Logiciel)",
    info_loc_label: "Localisation",
    info_loc_val: "Rabat, Maroc",
    info_email_label: "Email",
    info_phone_label: "Téléphone",
    info_lang_label: "Langues",
    info_lang_val: "Arabe · Français · Anglais · Italien",

    // Skills
    skills_label: "Compétences techniques",
    skills_title: "Mon stack technologique",
    skills_subtitle: "Des technologies maîtrisées pour concevoir des applications web et mobiles robustes, sécurisées et performantes.",
    sk_lang: "Langages de programmation",
    sk_fw: "Frameworks Backend & Frontend",
    sk_db: "Bases de données",
    sk_tools: "DevOps & Outils",
    sk_arch: "Architecture, Sécurité & IA",
    sk_lang_human: "Langues humaines",
    lang_ar: "Arabe",
    lang_fr: "Français",
    lang_en: "Anglais",
    lang_it: "Italien",

    // Experience
    exp_label: "Parcours professionnel",
    exp_title: "Expériences & Réalisations",
    exp_subtitle: "Des projets concrets menés en entreprise et en freelance, de la conception à la mise en production.",

    exp0_period: "Juin 2026 — Août 2026",
    exp0_company: "Freelance — Rabat, Maroc",
    exp0_role: "Développeur Web Full-Stack",
    exp0_d1: "Conception et développement d'une application web full-stack pour un cabinet d'avocats (Spring Boot, Angular, PostgreSQL) centralisant la gestion des dossiers, audiences, finances et documents.",
    exp0_d2: "Mise en place d'une architecture REST sécurisée (Spring Security, JWT, RBAC) et intégration d'un assistant IA basé sur Llama 3.2 permettant l'analyse intelligente des dossiers et recherches en langage naturel.",
    exp0_d3: "Développement d'une interface responsive Français/Arabe (support RTL), avec génération de rapports PDF, respect des standards WCAG et optimisation HTML5 sémantique.",

    exp1_period: "Fév 2026 — Juin 2026",
    exp1_company: "Administration des Douanes et Impôts Indirects — Rabat, Maroc",
    exp1_role: "Stagiaire PFE — Développeur Full-Stack",
    exp1_d1: "Conception et développement d'une plateforme Full-Stack (Spring Boot, React 19, MySQL) dédiée à la planification et à la surveillance en temps réel des flux de données (Jobs Talend) — déployée et utilisée en production par l'équipe.",
    exp1_d2: "Mise en œuvre d'un moteur d'ordonnancement dynamique basé sur Quartz Scheduler, gérant les expressions CRON complexes et l'archivage automatique de l'historique d'exécution.",
    exp1_d3: "Développement d'un tableau de bord de supervision temps réel via WebSockets (STOMP) et Chart.js, assurant le suivi instantané des indicateurs de performance et logs de diagnostic.",

    exp2_period: "Juin 2025 — Juil 2025",
    exp2_company: "DXC Technology Morocco — Rabat, Maroc",
    exp2_role: "Stagiaire — Développeur Java / Spring Boot",
    exp2_d1: "Création et d'une application web interne de gestion des stagiaires chez DXC Technology Maroc, centralisant le suivi de l'intégralité du programme de stage.",
    exp2_d2: "Conception de l'interface utilisateur en HTML, CSS, JavaScript et Thymeleaf, assurant une expérience fluide.",
    exp2_d3: "Développement d'API REST sécurisées en Java avec Spring Boot et gestion de la base de données MySQL via JDBC / JPA.",

    exp3_period: "Juin 2024 — Juil 2024",
    exp3_company: "Direction Générale des Impôts — Rabat, Maroc",
    exp3_role: "Stagiaire — Développeur Python / Flask",
    exp3_d1: "Création d'une application web sécurisée pour la gestion et l'analyse des données fiscales, intégrant un module d'authentification des utilisateurs.",
    exp3_d2: "Développement de l'application en utilisant Python (Flask), Jinja, HTML, CSS et JavaScript.",
    exp3_d3: "Gestion et optimisation des requêtes SQL MySQL pour améliorer les performances de consultation des données fiscales.",

    exp4_period: "Juin 2023 — Juil 2023",
    exp4_company: "WEBAXUS — Témara, Maroc",
    exp4_role: "Stagiaire — Automation & Web Scraping",
    exp4_d1: "Développement de scripts Python (Selenium, BeautifulSoup) pour l'automatisation de la collecte de données sur le web.",
    exp4_d2: "Nettoyage et restructuration de jeux de données, augmentant la qualité et l'exploitabilité des livrables.",
    exp4_d3: "Automatisation de processus répétitifs pour optimiser l'efficacité opérationnelle des équipes.",

    // Projects
    proj_label: "Mes réalisations",
    proj_title: "Projets à la une",
    proj_subtitle: "Sélection de projets réels et personnels illustrant mes compétences en architecture logicielle, IA et développement Full-Stack.",

    filter_all: "Tous les projets",
    filter_fullstack: "Full-Stack & IA",
    filter_backend: "Backend & Sécurité",
    filter_mobile: "Mobile",

    p0_name: "Cabinet d'Avocats & Assistant IA Llama 3.2",
    p0_desc: "Application web full-stack pour cabinet d'avocats avec assistant IA Llama 3.2 pour l'analyse intelligente des dossiers en langage naturel, architecture Spring Security (JWT/RBAC) et support FR/AR (RTL/WCAG).",

    p0_2_name: "Supervision & Ordonnancement Talend (ADII)",
    p0_2_desc: "Plateforme Full-Stack mise en production pour l'ordonnancement dynamique (Quartz Scheduler) et le suivi temps réel via WebSockets/STOMP des flux de données Talend de la douane.",

    p1_name: "Vroom Application",
    p1_desc: "Plateforme de location et gestion de véhicules offrant une interface utilisateur fluide et une architecture backend robuste.",

    p2_name: "Covoiturage Mobile",
    p2_desc: "Application mobile de covoiturage conçue pour faciliter les trajets partagés de manière sécurisée et intuitive.",

    p3_name: "ServicePro",
    p3_desc: "Plateforme de mise en relation permettant aux utilisateurs de trouver et réserver des services professionnels (Spring Boot, Docker).",

    p4_name: "BankApp — Banking Platform",
    p4_desc: "Plateforme bancaire sécurisée en architecture 3 tiers (React, Flask, PostgreSQL) avec authentification JWT (HttpOnly Cookies) et chiffrement symétrique AES-256.",

    p5_name: "Resto-Universitaire",
    p5_desc: "Application de gestion centralisée pour la restauration universitaire, incluant le suivi des repas et la facturation.",

    proj_more: "Voir tous les projets sur GitHub",

    // Contact
    contact_label: "Restons en contact",
    contact_title: "Discutons de votre projet",
    contact_desc: "Ingénieur logiciel diplômé, je suis disponible pour un poste en CDI ou pour des missions en Freelance. N'hésitez pas à me contacter — je réponds en moins de 24h !",
    contact_email: "Email",
    contact_phone: "Téléphone",
    cta_title: "Travailler ensemble ? <i class=\"fa-regular fa-comment-dots inline-icon\"></i>",
    cta_sub: "Toujours enthousiaste à l'idée de relever de nouveaux défis techniques et de créer de la valeur.",
    cta_btn: "Envoyer un email",
    cta_time: "<i class=\"fa-solid fa-bolt inline-icon\"></i> Temps de réponse moyen : < 24h",
    footer_copy: "Conçu & développé avec <i class=\"fa-solid fa-heart inline-icon\"></i> par <span>Bahae Ddine El Assaoui</span> · 2026"
  },

  /* ──────────── ARABIC ──────────── */
  ar: {
    nav_about: "من أنا",
    nav_skills: "المهارات",
    nav_experience: "الخبرة",
    nav_projects: "المشاريع",
    nav_contact: "التواصل",

    hero_name: "العساوي<br><em>بهاء الدين</em>",
    hero_badge: "متاح للعمل — CDI وعمل حر",
    hero_title: "<strong>مهندس برمجيات</strong> · مطوّر Full-Stack",
    hero_desc: "مهندس برمجيات متخرج من الجامعة الدولية بالرباط، متخصص في تصميم تطبيقات الويب الآمنة، وواجهات REST، وإدماج الذكاء الاصطناعي (Llama 3.2)، والنظم البرمجية المستعملة في الإنتاج.",
    hero_cta_contact: "تواصل معي",
    hero_cta_projects: "استعرض مشاريعي",
    hero_cta_cv: "تحميل السيرة الذاتية",

    stat_experiences: "خبرات مهنية",
    stat_repos: "مستودعات",
    stat_techs: "تقنيات",

    about_label: "نبذة عني",
    about_title: "مهندس برمجيات و Full-Stack<br>خريج و شغوف",
    about_p1: "أنا <strong>بهاء الدين العساوي</strong>، مهندس في المعلوميات متخرج من الجامعة الدولية بالرباط (UIR)، تخصص هندسة البرمجيات. قمت بتصميم ونشر حلول برمجية متكاملة لصالح مؤسسات عمومية (الجمارك، المديرية العامة للضرائب)، وشركات دولية (DXC Technology)، بالإضافة إلى مشاريع في إطار العمل الحر (Freelance).",
    about_p2: "يغطي تخصصي تطوير <strong>Full-Stack</strong> الحديث (Java/Spring Boot, Python/Flask, Angular, React)، والأمان البرمجي (JWT, RBAC, Spring Security)، وقواعد البيانات (PostgreSQL, MySQL)، فضلاً عن إدماج مساعدي الذكاء الاصطناعي (Llama 3.2) ومعايير إمكانية الوصول (WCAG / RTL).",
    about_highlight: "شغوف بالهندسة البرمجية النظيفة، ومحركات الجدولة (Quartz)، والأداء العالي للتطبيقات، وإدماج نماذج الذكاء الاصطناعي التوليدي.",
    about_btn_cv: "تحميل السيرة الذاتية (PDF)",

    info_edu_label: "التعليم",
    info_edu_val: "دبلوم مهندس — UIR الرباط (هندسة البرمجيات)",
    info_loc_label: "الموقع",
    info_loc_val: "الرباط، المغرب",
    info_email_label: "البريد الإلكتروني",
    info_phone_label: "الهاتف",
    info_lang_label: "اللغات",
    info_lang_val: "العربية · الفرنسية · الإنجليزية · الإيطالية",

    skills_label: "المهارات التقنية",
    skills_title: "مجموعة تقنياتي",
    skills_subtitle: "تقنيات متمكن منها لبناء تطبيقات ويب وجوال قوية، آمنة وعالية الأداء.",
    sk_lang: "لغات البرمجة",
    sk_fw: "أطر العمل Backend & Frontend",
    sk_db: "قواعد البيانات",
    sk_tools: "DevOps والأدوات",
    sk_arch: "الهندسة، الأمان والذكاء الاصطناعي",
    sk_lang_human: "اللغات البشرية",
    lang_ar: "العربية",
    lang_fr: "الفرنسية",
    lang_en: "الإنجليزية",
    lang_it: "الإيطالية",

    exp_label: "المسار المهني",
    exp_title: "الخبرات والإنجازات",
    exp_subtitle: "مشاريع عملية في بيئة مهنية وفي إطار العمل الحر، من التصميم إلى النشر في الإنتاج.",

    exp0_period: "يونيو 2026 — غشت 2026",
    exp0_company: "عمل حر (Freelance) — الرباط، المغرب",
    exp0_role: "مطوّر ويب Full-Stack",
    exp0_d1: "تصميم وتطوير تطبيق ويب متكامل لمكتب محاماة (Spring Boot, Angular, PostgreSQL) يركز إدارة القضايا، الجلسات، الشؤون المالية وإدارة المستندات.",
    exp0_d2: "إنشاء بنية REST آمنة (Spring Security, JWT, RBAC) وإدماج مساعد ذكاء اصطناعي (Llama 3.2) للتحليل الذكي للملفات باللغة الطبيعية.",
    exp0_d3: "تطوير واجهة تجاوبية فرنسية/عربية (دعم RTL) مع توليد تقارير PDF، واحترام معايير WCAG والتحسين الدلالي HTML5.",

    exp1_period: "فبراير 2026 — يونيو 2026",
    exp1_company: "إدارة الجمارك والضرائب غير المباشرة — الرباط، المغرب",
    exp1_role: "متدرب PFE — مطوّر Full-Stack",
    exp1_d1: "تصميم وتطوير منصة Full-Stack (Spring Boot, React 19, MySQL) مخصصة لتخطيط ومراقبة تدفقات البيانات (Jobs Talend) في الوقت الفعلي — تم نشرها واستخدامها في الإنتاج من قبل الفريق.",
    exp1_d2: "تنفيذ محرك جدولة ديناميكي قائم على Quartz Scheduler، مع إدارة تعبيرات CRON المعقدة والأرشفة التلقائية لسجل التنفيذ.",
    exp1_d3: "تطوير لوحة إشراف في الوقت الفعلي عبر WebSockets (STOMP) و Chart.js، لتتبع مؤشرات الأداء وسجلات التشخيص.",

    exp2_period: "يونيو 2025 — يوليو 2025",
    exp2_company: "DXC Technology Morocco — الرباط، المغرب",
    exp2_role: "متدرب — مطوّر Java / Spring Boot",
    exp2_d1: "إنشاء تطبيق ويب داخلي لإدارة المتدربين في DXC Technology المغرب، لمركزة متابعة برنامج التدريب بالكامل.",
    exp2_d2: "تصميم واجهة المستخدم بـ HTML وCSS وJavaScript وThymeleaf، مع ضمان تصفح سلس ومريح.",
    exp2_d3: "تطوير واجهات برمجة تطبيقات REST آمنة بـ Java وSpring Boot، وإدارة قاعدة بيانات MySQL عبر JDBC / JPA.",

    exp3_period: "يونيو 2024 — يوليو 2024",
    exp3_company: "المديرية العامة للضرائب — الرباط، المغرب",
    exp3_role: "متدرب — مطوّر Python / Flask",
    exp3_d1: "إنشاء تطبيق ويب آمن لإدارة وتحليل البيانات الضريبية مع صفحة مصادقة وحماية المستخدمين.",
    exp3_d2: "تطوير التطبيق باستخدام Python (Flask) و Jinja و HTML و CSS و JavaScript.",
    exp3_d3: "إدارة وتحسين استعلامات SQL بـ MySQL لرفع كفاءة وسرعة استرجاع البيانات الضريبية.",

    exp4_period: "يونيو 2023 — يوليو 2023",
    exp4_company: "WEBAXUS — تمارة، المغرب",
    exp4_role: "متدرب — أتمتة وجمع البيانات",
    exp4_d1: "تطوير نصوص برمجية بـ Python (Selenium, BeautifulSoup) لأتمتة جمع البيانات من الويب.",
    exp4_d2: "تنظيف وهيكلة البيانات المجمعة لزيادة جودتها وقابليتها للاستغلال الفعال.",
    exp4_d3: "أتمتة المهام المتكررة لرفع الكفاءة التشغيلية لفريق العمل.",

    proj_label: "إنجازاتي",
    proj_title: "المشاريع الرئيسية",
    proj_subtitle: "مجموعة مختارة من المشاريع التي تعكس خبرتي في هندسة البرمجيات، الذكاء الاصطناعي وتطوير Full-Stack.",

    filter_all: "جميع المشاريع",
    filter_fullstack: "Full-Stack وذكاء اصطناعي",
    filter_backend: "الخلفية والأمان",
    filter_mobile: "تطبيقات الجوال",

    p0_name: "منصة مكتب المحاماة ومساعد Llama 3.2",
    p0_desc: "تطبيق ويب متكامل لمكتب محاماة يضم مساعد ذكاء اصطناعي Llama 3.2 لتحليل القضايا باللغة الطبيعية، بنية آمنة (JWT/RBAC)، ودعم كامل للغة العربية (RTL/WCAG).",

    p0_2_name: "منصة جدولة ومراقبة تدفقات Talend (الجمارك)",
    p0_2_desc: "منصة Full-Stack مُستعملة في الإنتاج لجدولة تدفقات البيانات (Quartz Scheduler) والمراقبة الفورية (WebSockets / Chart.js) لإدارة الجمارك.",

    p1_name: "Vroom Application",
    p1_desc: "منصة مبتكرة لتأجير وإدارة السيارات توفر واجهة مستخدم سلسة ونظام خلفي قوي.",

    p2_name: "Covoiturage Mobile",
    p2_desc: "تطبيق جوال لمشاركة السيارات مصمم لتسهيل الرحلات المشتركة بطريقة آمنة وبديهية.",

    p3_name: "ServicePro",
    p3_desc: "منصة تواصل تتيح للمستخدمين العثور على الخدمات المهنية وحجزها بسهولة (Spring Boot, Docker).",

    p4_name: "BankApp — Banking Platform",
    p4_desc: "منصة مصرفية آمنة تعتمد بنية ثلاثية الطبقات (React، Flask، PostgreSQL) مع مصادقة JWT وتشفير متماثل AES-256 للبيانات الحساسة.",

    p5_name: "Resto-Universitaire",
    p5_desc: "تطبيق إدارة مركزي للمطاعم الجامعية، يشمل تتبع الوجبات وإدارة الفواتير.",

    proj_more: "استعرض جميع المشاريع على GitHub",

    contact_label: "ابقَ على تواصل",
    contact_title: "لنتحدث عن مشروعك",
    contact_desc: "مهندس برمجيات متخرج، متاح حالياً لفرص العمل (CDI) أو للعمل الحر (Freelance). لا تتردد في التواصل معي — أرد في أقل من 24 ساعة!",
    contact_email: "البريد الإلكتروني",
    contact_phone: "الهاتف",
    cta_title: "نعمل معاً؟ <i class=\"fa-regular fa-comment-dots inline-icon\"></i>",
    cta_sub: "دائماً مستعد لتحديات تقنية جديدة ولإضافة قيمة للمشاريع.",
    cta_btn: "إرسال بريد إلكتروني",
    cta_time: "<i class=\"fa-solid fa-bolt inline-icon\"></i> متوسط وقت الرد: أقل من 24 ساعة",
    footer_copy: "صُمّم وطُوِّر بـ <i class=\"fa-solid fa-heart inline-icon\"></i> بواسطة <span>بهاء الدين العساوي</span> · 2026"
  },

  /* ──────────── ENGLISH ──────────── */
  en: {
    nav_about: "About",
    nav_skills: "Skills",
    nav_experience: "Experience",
    nav_projects: "Projects",
    nav_contact: "Contact",

    hero_name: "El Assaoui<br><em>Bahae Ddine</em>",
    hero_badge: "Available — Full-Time & Freelance",
    hero_title: "<strong>Software Engineer</strong> · Full-Stack Developer",
    hero_desc: "Software Engineering graduate from UIR, specializing in secure web applications, RESTful architectures, AI integration (Llama 3.2), and production-grade deployments.",
    hero_cta_contact: "Get in touch",
    hero_cta_projects: "View my projects",
    hero_cta_cv: "Download CV",

    stat_experiences: "Experiences",
    stat_repos: "GitHub Repos",
    stat_techs: "Technologies",

    about_label: "About me",
    about_title: "Full-Stack Software Engineer<br>graduate & passionate",
    about_p1: "I'm <strong>El Assaoui Bahae Ddine</strong>, a Computer Science Engineering graduate from the International University of Rabat (UIR), specializing in Software Engineering. Throughout my career, I've designed and deployed complete software solutions for public administrations (Customs, Tax Authority), global firms (DXC Technology), and freelance projects.",
    about_p2: "My expertise covers modern <strong>Full-Stack development</strong> (Java/Spring Boot, Python/Flask, Angular, React), application security (JWT, RBAC, Spring Security), relational databases (PostgreSQL, MySQL), as well as AI assistant integration (Llama 3.2) and WCAG/RTL accessibility compliance.",
    about_highlight: "Passionate about clean software architecture, dynamic job schedulers (Quartz), application performance, and generative AI integration.",
    about_btn_cv: "Download CV (PDF)",

    info_edu_label: "Education",
    info_edu_val: "Engineering Degree — UIR Rabat (Software Engineering)",
    info_loc_label: "Location",
    info_loc_val: "Rabat, Morocco",
    info_email_label: "Email",
    info_phone_label: "Phone",
    info_lang_label: "Languages",
    info_lang_val: "Arabic · French · English · Italian",

    skills_label: "Technical Skills",
    skills_title: "My technology stack",
    skills_subtitle: "Core technologies used to build robust, secure, and high-performance web and mobile applications.",
    sk_lang: "Programming Languages",
    sk_fw: "Backend & Frontend Frameworks",
    sk_db: "Databases",
    sk_tools: "DevOps & Tooling",
    sk_arch: "Architecture, Security & AI",
    sk_lang_human: "Human languages",
    lang_ar: "Arabic",
    lang_fr: "French",
    lang_en: "English",
    lang_it: "Italian",

    exp_label: "Professional journey",
    exp_title: "Experience & Key Achievements",
    exp_subtitle: "Real-world projects delivered in corporate environments and freelance contracts, from design to production.",

    exp0_period: "Jun 2026 — Aug 2026",
    exp0_company: "Freelance — Rabat, Morocco",
    exp0_role: "Full-Stack Web Developer",
    exp0_d1: "Design and development of a full-stack law firm management platform (Spring Boot, Angular, PostgreSQL) centralizing case files, hearings, financials, and document management.",
    exp0_d2: "Implementation of a secure REST architecture (Spring Security, JWT, RBAC) and integration of a Llama 3.2 AI Assistant for natural language case analysis and intelligent search.",
    exp0_d3: "Development of a responsive French/Arabic interface (RTL support), PDF report generation, WCAG accessibility compliance, and semantic HTML5 optimization.",

    exp1_period: "Feb 2026 — Jun 2026",
    exp1_company: "Moroccan Customs & Indirect Taxes Administration (ADII) — Rabat, Morocco",
    exp1_role: "PFE Intern — Full-Stack Developer",
    exp1_d1: "Design and development of a Full-Stack platform (Spring Boot, React 19, MySQL) dedicated to real-time scheduling and supervision of data flows (Talend Jobs) — deployed and used in production by the team.",
    exp1_d2: "Implementation of a dynamic scheduling engine based on Quartz Scheduler, handling complex CRON expressions and automatic execution history archiving.",
    exp1_d3: "Development of a real-time supervision dashboard via WebSockets (STOMP) and Chart.js, enabling instant tracking of KPIs and diagnostic logs.",

    exp2_period: "Jun 2025 — Jul 2025",
    exp2_company: "DXC Technology Morocco — Rabat, Morocco",
    exp2_role: "Intern — Java / Spring Boot Developer",
    exp2_d1: "Creation of an internal web application for intern management at DXC Technology Morocco, centralizing internship tracking.",
    exp2_d2: "User interface design in HTML, CSS, JavaScript, and Thymeleaf, ensuring smooth user navigation.",
    exp2_d3: "Development of secure REST APIs in Java with Spring Boot and MySQL database management via JDBC / JPA.",

    exp3_period: "Jun 2024 — Jul 2024",
    exp3_company: "Direction Générale des Impôts — Rabat, Morocco",
    exp3_role: "Intern — Python / Flask Developer",
    exp3_d1: "Creation of a secure web application for tax data management and analysis, integrating a user authentication module.",
    exp3_d2: "Application development using Python (Flask), Jinja, HTML, CSS, and JavaScript.",
    exp3_d3: "MySQL query optimization to enhance database query performance and data retrieval speed.",

    exp4_period: "Jun 2023 — Jul 2023",
    exp4_company: "WEBAXUS — Témara, Morocco",
    exp4_role: "Intern — Automation & Data Scraping",
    exp4_d1: "Development of Python web scraping scripts (Selenium, BeautifulSoup) for automated web data collection.",
    exp4_d2: "Cleaning and restructuring raw datasets, improving data quality and deliverable usability.",
    exp4_d3: "Automation of repetitive tasks to optimize internal team operational efficiency.",

    proj_label: "My work",
    proj_title: "Featured Projects",
    proj_subtitle: "A curated selection of real-world and personal projects highlighting software architecture, AI integration, and full-stack engineering.",

    filter_all: "All Projects",
    filter_fullstack: "Full-Stack & AI",
    filter_backend: "Backend & Security",
    filter_mobile: "Mobile",

    p0_name: "Legal Management & Llama 3.2 AI Assistant",
    p0_desc: "Full-stack law firm web application featuring a Llama 3.2 AI assistant for natural language case analysis, Spring Security (JWT/RBAC) architecture, and FR/AR responsive support (RTL/WCAG).",

    p0_2_name: "Talend Flow Supervision & Scheduling (ADII)",
    p0_2_desc: "Production-grade Full-Stack platform for dynamic scheduling (Quartz Scheduler) and real-time WebSockets supervision of Moroccan Customs Talend data pipelines.",

    p1_name: "Vroom Application",
    p1_desc: "Innovative vehicle rental and fleet management platform with a fluid UI and robust backend architecture.",

    p2_name: "Covoiturage Mobile",
    p2_desc: "Mobile carpooling application designed to facilitate shared rides in a secure and intuitive manner.",

    p3_name: "ServicePro",
    p3_desc: "Matchmaking platform allowing users to find and book professional services (Spring Boot, Docker).",

    p4_name: "BankApp — Banking Platform",
    p4_desc: "Secure 3-tier banking platform (React, Flask, PostgreSQL) featuring JWT authentication via HttpOnly Cookies and AES-256 symmetric data encryption.",

    p5_name: "Resto-Universitaire",
    p5_desc: "Centralised management application for university dining facilities, including meal tracking and billing.",

    proj_more: "View all projects on GitHub",

    contact_label: "Let's connect",
    contact_title: "Let's work together",
    contact_desc: "Graduated Software Engineer, I am available for full-time employment (CDI) or freelance opportunities. Feel free to reach out — I respond within 24 hours!",
    contact_email: "Email",
    contact_phone: "Phone",
    cta_title: "Have a project in mind? <i class=\"fa-regular fa-comment-dots inline-icon\"></i>",
    cta_sub: "Always eager to take on new technical challenges and build high-value software.",
    cta_btn: "Send an email",
    cta_time: "<i class=\"fa-solid fa-bolt inline-icon\"></i> Average response time: < 24h",
    footer_copy: "Designed & built with <i class=\"fa-solid fa-heart inline-icon\"></i> by <span>Bahae Ddine El Assaoui</span> · 2026"
  }
};
