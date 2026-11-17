/* ============================================================
   translations.js — i18n dictionary (FR primary, AR, EN)
   Updated: November 2026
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
    hero_title: "<strong>Étudiant en Master IA</strong> · Stagiaire Automatisation & IA · Ingénieur Full Stack",
    hero_desc: "Étudiant en Master IA à l'École 18.06 (Molsheim), stagiaire en Automatisation & IA chez ASCENSIA, et ingénieur logiciel diplômé de l'UIR. Spécialisé en développement Full Stack, architectures REST et solutions IA en production.",
    hero_cta_contact: "Me contacter",
    hero_cta_projects: "Voir mes projets",
    hero_cta_cv: "Télécharger CV",

    // Stats
    stat_experiences: "Expériences",
    stat_repos: "Repos GitHub",
    stat_techs: "Technologies",

    // About
    about_label: "À propos de moi",
    about_title: "Étudiant Master IA & Ingénieur Full-Stack<br>diplômé & passionné",
    about_p1: "Je suis <strong>El Assaoui Bahae Ddine</strong>, actuellement étudiant en Master Intelligence Artificielle à l'École 18.06 (Molsheim, France) et ingénieur en informatique diplômé de l'Université Internationale de Rabat (UIR), spécialité Génie Logiciel. Au fil de mon parcours, j'ai conçu et déployé des solutions logicielles complètes pour des administrations publiques (Douanes, DGI), des entreprises internationales (DXC Technology) et en mission Freelance.",
    about_p2: "Ma spécialisation couvre le développement <strong>Full-Stack</strong> moderne (Java/Spring Boot, Python/Flask, Angular, React, Node.js), la sécurité applicative (JWT, RBAC, Spring Security), les bases de données relationnelles (PostgreSQL, MySQL), ainsi que le Machine Learning, le Deep Learning et le Traitement du Langage Naturel.",
    about_highlight: "Passionné par l'architecture logicielle propre, les moteurs d'ordonnancement (Quartz), la performance applicative, le Machine Learning et le Big Data.",
    about_btn_cv: "Télécharger mon CV (PDF)",

    // Info cards
    info_edu_label: "Formation",
    info_edu_val: "Master IA — École 18.06 | Ingénieur — UIR Rabat",
    info_loc_label: "Localisation",
    info_loc_val: "Molsheim / Strasbourg, France",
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
    sk_arch: "Architecture & Conception",
    sk_method: "Méthodologies",
    sk_lang_human: "Langues humaines",
    lang_ar: "Arabe",
    lang_fr: "Français",
    lang_en: "Anglais",
    lang_it: "Italien",

    // Experience
    exp_label: "Parcours professionnel",
    exp_title: "Expériences & Réalisations",
    exp_subtitle: "Des projets concrets menés en entreprise et en freelance, de la conception à la mise en production.",

    exp0_period: "Octobre 2026 — Présent",
    exp0_company: "ASCENSIA Communication & Marketing — Télétravail",
    exp0_role: "Stagiaire Développeur Automatisation & IA",
    exp0_d1: "Automatisation de posts réseaux sociaux : centralisation de la charte de marque et blocage des contenus non conformes.",
    exp0_d2: "Stack : Notion, Make, API Gemini.",

    exp1_period: "Juin 2026 — Septembre 2026",
    exp1_company: "Freelance — Rabat, Maroc",
    exp1_role: "Développeur Web Full-Stack",
    exp1_d1: "Développement d'une application web Full Stack pour un cabinet d'avocats avec Spring Boot, Angular et PostgreSQL pour la gestion centralisée des dossiers, audiences, finances et documents.",
    exp1_d2: "Conception d'une API REST sécurisée avec Spring Security, JWT et RBAC, ainsi que d'une interface responsive Français/Arabe (RTL) avec génération de rapports PDF.",

    exp2_period: "Fév 2026 — Juin 2026",
    exp2_company: "Administration des Douanes et Impôts Indirects — Rabat, Maroc",
    exp2_role: "Stagiaire PFE — Ingénieur Logiciel Full Stack",
    exp2_d1: "Développement et mise en production d'une application web Full Stack (React.js, Spring Boot, MySQL) pour la planification des flux de données Talend (Jobs) avec WildFly.",
    exp2_d2: "Conception d'un ordonnanceur dynamique avec Quartz Scheduler, réduisant de 80 % les interventions manuelles.",
    exp2_d3: "Développement d'un dashboard temps réel avec WebSockets/STOMP et Chart.js pour le suivi des KPIs.",

    exp3_period: "Juin 2025 — Juil 2025",
    exp3_company: "DXC Technology Morocco — Rabat, Maroc",
    exp3_role: "Stagiaire Développeur Full Stack",
    exp3_d1: "Développement d'une application web interne de gestion des stagiaires avec HTML, CSS et JavaScript, Thymeleaf et MySQL, centralisant le suivi de l'intégralité du programme de stage de l'entreprise.",
    exp3_d2: "Conception d'API REST sécurisées avec Java/Spring Boot et développement de l'interface utilisateur.",

    exp4_period: "Juin 2024 — Juil 2024",
    exp4_company: "Direction Générale des Impôts — Rabat, Maroc",
    exp4_role: "Stagiaire Développeur Backend Python",
    exp4_d1: "Développement d'une application web sécurisée d'analyse fiscale avec Python/Flask, Jinja et MySQL.",
    exp4_d2: "Optimisation des requêtes SQL améliorant les performances de consultation.",

    exp5_period: "Juin 2023 — Juil 2023",
    exp5_company: "WEBAXUS — Témara, Maroc",
    exp5_role: "Stagiaire Data Scraping",
    exp5_d1: "Développement de scripts Python (Selenium, BeautifulSoup) pour l'automatisation de la collecte de données.",
    exp5_d2: "Nettoyage et restructuration de jeux de données, augmentant la qualité et l'exploitabilité des livrables.",

    // Projects
    proj_label: "Mes réalisations",
    proj_title: "Projets à la une",
    proj_subtitle: "Sélection de projets réels et personnels illustrant mes compétences en architecture logicielle et développement Full-Stack.",

    filter_all: "Tous les projets",
    filter_fullstack: "Full-Stack",
    filter_backend: "Backend & Sécurité",
    filter_mobile: "Mobile",

    p0_name: "Cabinet d'Avocats — Gestion Juridique",
    p0_desc: "Application web Full Stack pour un cabinet d'avocats avec Spring Boot, Angular et PostgreSQL. API REST sécurisée (Spring Security, JWT/RBAC) et interface responsive FR/AR (RTL) avec génération de rapports PDF.",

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
    contact_desc: "Étudiant en Master IA, stagiaire en Automatisation & IA chez ASCENSIA et ingénieur logiciel diplômé, je suis disponible pour un poste en CDI ou pour des missions en Freelance. N'hésitez pas à me contacter — je réponds en moins de 24h !",
    contact_email: "Email (Cliquer pour copier)",
    contact_phone: "Téléphone",
    cta_title: "Travailler ensemble ? <i class=\"fa-regular fa-comment-dots inline-icon\"></i>",
    cta_sub: "Toujours enthousiaste à l'idée de relever de nouveaux défis techniques et de créer de la valeur.",
    cta_btn: "Envoyer un email",
    cta_time: "<i class=\"fa-solid fa-bolt inline-icon\"></i> Temps de réponse moyen : &lt; 24h",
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
    hero_title: "<strong>طالب ماستر ذكاء اصطناعي</strong> · متدرب أتمتة وذكاء اصطناعي · مهندس Full-Stack",
    hero_desc: "طالب ماستر في الذكاء الاصطناعي بمدرسة 18.06 (مولسهايم، فرنسا)، متدرب في أتمتة ووسائل التواصل لدى ASCENSIA، ومهندس برمجيات متخرج من الجامعة الدولية بالرباط. متخصص في تطوير Full-Stack وأتمتة الأعمال وحلول الذكاء الاصطناعي.",
    hero_cta_contact: "تواصل معي",
    hero_cta_projects: "استعرض مشاريعي",
    hero_cta_cv: "تحميل السيرة الذاتية",

    stat_experiences: "خبرات مهنية",
    stat_repos: "مستودعات",
    stat_techs: "تقنيات",

    about_label: "نبذة عني",
    about_title: "طالب ماستر ذكاء اصطناعي و مهندس Full-Stack<br>خريج و شغوف",
    about_p1: "أنا <strong>بهاء الدين العساوي</strong>، حالياً طالب ماستر في الذكاء الاصطناعي بمدرسة 18.06 (مولسهايم، فرنسا) ومهندس في المعلوميات متخرج من الجامعة الدولية بالرباط (UIR)، تخصص هندسة البرمجيات. قمت بتصميم ونشر حلول برمجية متكاملة لصالح مؤسسات عمومية (الجمارك، المديرية العامة للضرائب)، وشركات دولية (DXC Technology)، بالإضافة إلى مشاريع في إطار العمل الحر (Freelance).",
    about_p2: "يغطي تخصصي تطوير <strong>Full-Stack</strong> الحديث (Java/Spring Boot, Python/Flask, Angular, React, Node.js)، والأمان البرمجي (JWT, RBAC, Spring Security)، وقواعد البيانات (PostgreSQL, MySQL)، فضلاً عن التعلم الآلي والتعلم العميق ومعالجة اللغة الطبيعية.",
    about_highlight: "شغوف بالهندسة البرمجية النظيفة، ومحركات الجدولة (Quartz)، والأداء العالي للتطبيقات، والتعلم الآلي والبيانات الضخمة.",
    about_btn_cv: "تحميل السيرة الذاتية (PDF)",

    info_edu_label: "التعليم",
    info_edu_val: "ماستر ذكاء اصطناعي — مدرسة 18.06 | مهندس — UIR الرباط",
    info_loc_label: "الموقع",
    info_loc_val: "مولسهايم / ستراسبورغ، فرنسا",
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
    sk_arch: "الهندسة والتصميم",
    sk_method: "المنهجيات",
    sk_lang_human: "اللغات البشرية",
    lang_ar: "العربية",
    lang_fr: "الفرنسية",
    lang_en: "الإنجليزية",
    lang_it: "الإيطالية",

    exp_label: "المسار المهني",
    exp_title: "الخبرات والإنجازات",
    exp_subtitle: "مشاريع عملية في بيئة مهنية وفي إطار العمل الحر، من التصميم إلى النشر في الإنتاج.",

    exp0_period: "أكتوبر 2026 — حالياً",
    exp0_company: "ASCENSIA Communication & Marketing — عمل عن بُعد",
    exp0_role: "متدرب مطوّر أتمتة وذكاء اصطناعي",
    exp0_d1: "أتمتة منشورات وسائل التواصل الاجتماعي: مركزة هوية العلامة التجارية وحجب المحتوى غير المطابق.",
    exp0_d2: "Stack: Notion, Make, API Gemini.",

    exp1_period: "يونيو 2026 — سبتمبر 2026",
    exp1_company: "عمل حر (Freelance) — الرباط، المغرب",
    exp1_role: "مطوّر ويب Full-Stack",
    exp1_d1: "تطوير تطبيق ويب Full Stack لمكتب محاماة بـ Spring Boot و Angular و PostgreSQL لإدارة القضايا والجلسات والشؤون المالية والوثائق.",
    exp1_d2: "تصميم واجهة REST آمنة بـ Spring Security و JWT و RBAC، مع واجهة تجاوبية فرنسية/عربية (RTL) وتوليد تقارير PDF.",

    exp2_period: "فبراير 2026 — يونيو 2026",
    exp2_company: "إدارة الجمارك والضرائب غير المباشرة — الرباط، المغرب",
    exp2_role: "متدرب PFE — مهندس برمجيات Full Stack",
    exp2_d1: "تطوير ونشر تطبيق ويب Full Stack (React.js, Spring Boot, MySQL) لتخطيط تدفقات بيانات Talend (Jobs) مع WildFly.",
    exp2_d2: "تصميم مُجدوِل ديناميكي بـ Quartz Scheduler، مما أدى إلى تقليص التدخلات اليدوية بنسبة 80%.",
    exp2_d3: "تطوير لوحة إشراف في الوقت الفعلي عبر WebSockets/STOMP و Chart.js لتتبع مؤشرات الأداء.",

    exp3_period: "يونيو 2025 — يوليو 2025",
    exp3_company: "DXC Technology Morocco — الرباط، المغرب",
    exp3_role: "متدرب مطوّر Full Stack",
    exp3_d1: "تطوير تطبيق ويب داخلي لإدارة المتدربين بـ HTML و CSS و JavaScript و Thymeleaf و MySQL، لمركزة متابعة برنامج التدريب بالكامل.",
    exp3_d2: "تصميم واجهات REST آمنة بـ Java/Spring Boot وتطوير واجهة المستخدم.",

    exp4_period: "يونيو 2024 — يوليو 2024",
    exp4_company: "المديرية العامة للضرائب — الرباط، المغرب",
    exp4_role: "متدرب مطوّر Backend Python",
    exp4_d1: "تطوير تطبيق ويب آمن لتحليل البيانات الضريبية بـ Python/Flask و Jinja و MySQL.",
    exp4_d2: "تحسين استعلامات SQL لرفع أداء عمليات الاستشارة.",

    exp5_period: "يونيو 2023 — يوليو 2023",
    exp5_company: "WEBAXUS — تمارة، المغرب",
    exp5_role: "متدرب جمع البيانات",
    exp5_d1: "تطوير نصوص برمجية بـ Python (Selenium, BeautifulSoup) لأتمتة جمع البيانات.",
    exp5_d2: "تنظيف وهيكلة البيانات المجمعة لزيادة جودتها وقابليتها للاستغلال الفعال.",

    proj_label: "إنجازاتي",
    proj_title: "المشاريع الرئيسية",
    proj_subtitle: "مجموعة مختارة من المشاريع التي تعكس خبرتي في هندسة البرمجيات وتطوير Full-Stack.",

    filter_all: "جميع المشاريع",
    filter_fullstack: "Full-Stack",
    filter_backend: "الخلفية والأمان",
    filter_mobile: "تطبيقات الجوال",

    p0_name: "مكتب المحاماة — إدارة قانونية",
    p0_desc: "تطبيق ويب Full Stack لمكتب محاماة بـ Spring Boot و Angular و PostgreSQL. واجهة REST آمنة (Spring Security, JWT/RBAC) وواجهة تجاوبية FR/AR (RTL) مع توليد تقارير PDF.",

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
    contact_desc: "طالب ماستر في الذكاء الاصطناعي، متدرب أتمتة وذكاء اصطناعي لدى ASCENSIA ومهندس برمجيات متخرج، متاح حالياً لفرص العمل (CDI) أو للعمل الحر (Freelance). لا تتردد في التواصل معي — أرد في أقل من 24 ساعة!",
    contact_email: "البريد الإلكتروني (انقر للنسخ)",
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
    hero_title: "<strong>AI Master's Student</strong> · Automation & AI Intern · Full-Stack Engineer",
    hero_desc: "AI Master's student at École 18.06 (Molsheim, France), Automation & AI intern at ASCENSIA, and Software Engineering graduate from UIR. Specializing in Full-Stack development, business automation, and AI-driven solutions.",
    hero_cta_contact: "Get in touch",
    hero_cta_projects: "View my projects",
    hero_cta_cv: "Download CV",

    stat_experiences: "Experiences",
    stat_repos: "GitHub Repos",
    stat_techs: "Technologies",

    about_label: "About me",
    about_title: "AI Master's Student & Full-Stack Engineer<br>graduate & passionate",
    about_p1: "I'm <strong>El Assaoui Bahae Ddine</strong>, currently pursuing a Master's in Artificial Intelligence at École 18.06 (Molsheim, France) and a Computer Science Engineering graduate from the International University of Rabat (UIR), specializing in Software Engineering. Throughout my career, I've designed and deployed complete software solutions for public administrations (Customs, Tax Authority), global firms (DXC Technology), and freelance projects.",
    about_p2: "My expertise covers modern <strong>Full-Stack development</strong> (Java/Spring Boot, Python/Flask, Angular, React, Node.js), application security (JWT, RBAC, Spring Security), relational databases (PostgreSQL, MySQL), as well as Machine Learning, Deep Learning, and Natural Language Processing.",
    about_highlight: "Passionate about clean software architecture, dynamic job schedulers (Quartz), application performance, Machine Learning, and Big Data.",
    about_btn_cv: "Download CV (PDF)",

    info_edu_label: "Education",
    info_edu_val: "Master AI — École 18.06 | Engineering Degree — UIR Rabat",
    info_loc_label: "Location",
    info_loc_val: "Molsheim / Strasbourg, France",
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
    sk_arch: "Architecture & Design",
    sk_method: "Methodologies",
    sk_lang_human: "Human languages",
    lang_ar: "Arabic",
    lang_fr: "French",
    lang_en: "English",
    lang_it: "Italian",

    exp_label: "Professional journey",
    exp_title: "Experience & Key Achievements",
    exp_subtitle: "Real-world projects delivered in corporate environments and freelance contracts, from design to production.",

    exp0_period: "Oct 2026 — Present",
    exp0_company: "ASCENSIA Communication & Marketing — Remote",
    exp0_role: "Automation & AI Developer Intern",
    exp0_d1: "Automation of social media posts: brand identity centralization and blocking of non-compliant content.",
    exp0_d2: "Stack: Notion, Make, Gemini API.",

    exp1_period: "Jun 2026 — Sep 2026",
    exp1_company: "Freelance — Rabat, Morocco",
    exp1_role: "Full-Stack Web Developer",
    exp1_d1: "Development of a Full Stack web application for a law firm using Spring Boot, Angular, and PostgreSQL for centralized management of cases, hearings, finances, and documents.",
    exp1_d2: "Design of a secure REST API with Spring Security, JWT and RBAC, along with a responsive French/Arabic interface (RTL) with PDF report generation.",

    exp2_period: "Feb 2026 — Jun 2026",
    exp2_company: "Moroccan Customs & Indirect Taxes Administration (ADII) — Rabat, Morocco",
    exp2_role: "PFE Intern — Full Stack Software Engineer",
    exp2_d1: "Development and deployment of a Full Stack web application (React.js, Spring Boot, MySQL) for scheduling Talend data flows (Jobs) with WildFly.",
    exp2_d2: "Design of a dynamic scheduler with Quartz Scheduler, reducing manual interventions by 80%.",
    exp2_d3: "Development of a real-time dashboard with WebSockets/STOMP and Chart.js for KPI tracking.",

    exp3_period: "Jun 2025 — Jul 2025",
    exp3_company: "DXC Technology Morocco — Rabat, Morocco",
    exp3_role: "Full Stack Developer Intern",
    exp3_d1: "Development of an internal web application for intern management using HTML, CSS, JavaScript, Thymeleaf, and MySQL, centralizing the company's entire internship program tracking.",
    exp3_d2: "Design of secure REST APIs with Java/Spring Boot and user interface development.",

    exp4_period: "Jun 2024 — Jul 2024",
    exp4_company: "Direction Générale des Impôts — Rabat, Morocco",
    exp4_role: "Backend Python Developer Intern",
    exp4_d1: "Development of a secure web application for tax data analysis using Python/Flask, Jinja, and MySQL.",
    exp4_d2: "SQL query optimization improving data consultation performance.",

    exp5_period: "Jun 2023 — Jul 2023",
    exp5_company: "WEBAXUS — Témara, Morocco",
    exp5_role: "Data Scraping Intern",
    exp5_d1: "Development of Python scripts (Selenium, BeautifulSoup) for automated data collection.",
    exp5_d2: "Cleaning and restructuring datasets, improving data quality and deliverable usability.",

    proj_label: "My work",
    proj_title: "Featured Projects",
    proj_subtitle: "A curated selection of real-world and personal projects highlighting software architecture and full-stack engineering.",

    filter_all: "All Projects",
    filter_fullstack: "Full-Stack",
    filter_backend: "Backend & Security",
    filter_mobile: "Mobile",

    p0_name: "Law Firm — Legal Management",
    p0_desc: "Full Stack web application for a law firm using Spring Boot, Angular, and PostgreSQL. Secure REST API (Spring Security, JWT/RBAC) and responsive FR/AR interface (RTL) with PDF report generation.",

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
    contact_desc: "AI Master's student, Automation & AI intern at ASCENSIA, and graduated Software Engineer, available for full-time employment (CDI) or freelance opportunities. Feel free to reach out — I respond within 24 hours!",
    contact_email: "Email (Click to copy)",
    contact_phone: "Phone",
    cta_title: "Have a project in mind? <i class=\"fa-regular fa-comment-dots inline-icon\"></i>",
    cta_sub: "Always eager to take on new technical challenges and build high-value software.",
    cta_btn: "Send an email",
    cta_time: "<i class=\"fa-solid fa-bolt inline-icon\"></i> Average response time: &lt; 24h",
    footer_copy: "Designed & built with <i class=\"fa-solid fa-heart inline-icon\"></i> by <span>Bahae Ddine El Assaoui</span> · 2026"
  }
};
