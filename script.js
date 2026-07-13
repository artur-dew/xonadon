/* =========================================================
   XONADON — script.js
   Vanilla JS only. No frameworks, no dependencies.
   Optimized, modular, production-ready build.
   ========================================================= */

(() => {
  'use strict';

  /* =========================================================
     1. TRANSLATIONS (UZ / EN / RU)
     ========================================================= */
  const translations = {
    uz: {
      logoSub: "MEBEL VA ZINA LOYIHALARI",
      navHome: "Bosh sahifa", navFurniture: "Mebellar", navStaircases: "Zinalar",
      navGallery: "Galereya", navAbout: "Biz haqimizda", navContact: "Aloqa",
      heroEyebrow: "— SIFAT VA USLUB",
      heroSubtitle: "Mebel va Zina Loyihalari",
      heroDesc: "Siz orzu qilgan interyer va qulaylik biz bilan haqiqatga aylanadi. Sifatli mebellar va zamonaviy zinalar — xonadoningiz bezagi.",
      heroBtn1: "Loyihani boshlash", heroBtn2: "Biz haqimizda",
      aboutEyebrow: "BIZ HAQIMIZDA",
      aboutTitle: "12 yildan beri go'zallik va sifatni birlashtiramiz",
      aboutDesc: "XONADON — zamonaviy Skandinaviya uslubidagi mebel va zina loyihalari bo'yicha ixtisoslashgan kompaniya. Har bir loyihamiz — mijozning shaxsiy did va ehtiyojlariga moslashtirilgan noyob san'at asari. Biz yog'och, metall va shisha materiallaridan foydalanib, uyingizni hashamat va qulaylik maskaniga aylantiramiz.",
      aboutLink: "Xizmatlarimiz bilan tanishing →",
      stat1: "Loyihalar", stat2: "Yillik tajriba", stat3: "Mijozlar mamnunligi", stat4: "Baxtli mijozlar",
      servicesEyebrow: "XIZMATLARIMIZ", servicesTitle: "Nima taklif qilamiz?",
      furnitureGroupTitle: "Mebel turlari", staircaseGroupTitle: "Zina turlari",
      svc1Title: "Zamonaviy oshxonalar", svc1Desc: "Funksional va zamonaviy oshxona mebellari, individual o'lchamda.",
      svc2Title: "Shkaflar va garderob", svc2Desc: "Har qanday xonaga mos, sig'imli va estetik shkaflar.",
      svc3Title: "TV devor to'plamlari", svc3Desc: "Zamonaviy dizayndagi televizor devorlari va bezaklar.",
      svc4Title: "Yotoqxona mebellari", svc4Desc: "Qulay va hashamatli yotoqxona to'plamlari.",
      svc5Title: "Bolalar xonasi", svc5Desc: "Xavfsiz va rangdor bolalar xonasi mebellari.",
      svc6Title: "Ofis mebellari", svc6Desc: "Professional va qulay ish muhiti uchun mebellar.",
      stc1Title: "Yog'och zinalar", stc1Desc: "Tabiiy yog'ochdan tayyorlangan mustahkam zinalar.",
      stc2Title: "Metall zinalar", stc2Desc: "Zamonaviy va bardoshli metall konstruktsiyalar.",
      stc3Title: "Shisha zinalar", stc3Desc: "Yengil va zamonaviy shisha panjarali zinalar.",
      stc4Title: "Suzuvchi zinalar", stc4Desc: "Minimalist va zamonaviy \"floating\" zinalar.",
      stc5Title: "Hashamatli zinalar", stc5Desc: "Premium binolar uchun individual zina loyihalari.",
      stc6Title: "Kombinatsiyalangan zinalar", stc6Desc: "Yog'och, metall va shisha uyg'unligidagi loyihalar.",
      whyEyebrow: "AFZALLIKLARIMIZ", whyTitle: "Nega aynan biz?",
      why1Title: "Professional jamoa", why1Desc: "Tajribali dizayner va ustalarimiz har bir detalga e'tibor beradi.",
      why2Title: "Zamonaviy uskunalar", why2Desc: "Yevropa ishlab chiqarish liniyalari orqali yuqori aniqlik.",
      why3Title: "Yuqori sifat materiallar", why3Desc: "Faqat sertifikatlangan va ekologik toza xomashyo.",
      why4Title: "Kafolat", why4Desc: "Barcha loyihalarimizga uzoq muddatli rasmiy kafolat beramiz.",
      why5Title: "Tez ishlab chiqarish", why5Desc: "Belgilangan muddatda, sifatdan yutqazmagan holda topshiramiz.",
      why6Title: "Qulay narxlar", why6Desc: "Sifat va narx nisbatida bozordagi eng optimal takliflar.",
      galleryEyebrow: "GALEREYA", galleryTitle: "Bizning ishlarimiz",
      filterAll: "Barchasi", filterFurniture: "Mebel", filterStaircase: "Zinalar",
      galleryMore: "Barcha loyihalar",
      processEyebrow: "ISH JARAYONI", processTitle: "Biz qanday ishlaymiz",
      proc1Title: "Konsultatsiya", proc1Desc: "Ehtiyojlaringizni tinglaymiz va maslahat beramiz.",
      proc2Title: "Dizayn", proc2Desc: "Individual 3D dizayn loyihasini tayyorlaymiz.",
      proc3Title: "O'lchash", proc3Desc: "Joyida aniq o'lchovlarni olamiz.",
      proc4Title: "Ishlab chiqarish", proc4Desc: "Zamonaviy uskunalarda sifatli ishlab chiqaramiz.",
      proc5Title: "O'rnatish", proc5Desc: "Professional jamoa tomonidan o'rnatib beramiz.",
      testiEyebrow: "MIJOZLAR FIKRI", testiTitle: "Bizga ishonishadi",
      testi1Text: "\"XONADON jamoasi bizning oshxonamizni haqiqiy san'at asariga aylantirdi. Har bir detal o'ylab ishlangan!\"",
      testi1Name: "Aziz Karimov", testi1Role: "Toshkent",
      testi2Text: "\"Zinamiz uy uchun asosiy bezakka aylandi. Sifat va xizmatdan juda mamnunmiz.\"",
      testi2Name: "Malika Yusupova", testi2Role: "Samarqand",
      testi3Text: "\"Tez, sifatli va professional. Yotoqxona mebellarimiz aynan orzu qilganimizdek chiqdi.\"",
      testi3Name: "Jasur Tursunov", testi3Role: "Buxoro",
      contactEyebrow: "ALOQA", contactTitle: "Mebel yoki zina kerakmi? Biz bilan bog'laning!",
      point1: "So'rovingiz Telegram bot orqali menejerga yuboriladi",
      point2: "Tezkor javob va bepul konsultatsiya",
      point3: "Sifat kafolati va ishonchli xizmat",
      formName: "Ism", formNamePh: "Ismingizni kiriting",
      formPhone: "Telefon raqam",
      formType: "Nima kerak?",
      formTypeOpt0: "Tanlang (Mebel / Zina)", formTypeOpt1: "Mebel", formTypeOpt2: "Zina", formTypeOpt3: "Ikkalasi ham",
      formMsg: "Izoh", formMsgPh: "Qo'shimcha izoh yoki talablaringizni yozing...",
      formBtn: "So'rov yuborish",
      formNote: "Telefon raqamingiz Telegram bot orqali menejerga yuboriladi.",
      successTitle: "So'rovingiz yuborildi!", successDesc: "Tez orada menejerimiz siz bilan bog'lanadi.",
      errRequired: "Bu maydon to'ldirilishi shart",
      errPhone: "Telefon raqamini to'g'ri kiriting",
      footerDesc: "Sifatli mebel va zamonaviy zina yechimlari.",
      footerLinks: "Tezkor linklar", footerContact: "Aloqa", footerFollow: "Bizni kuzating",
      footerAddress: "O'zbekiston, Toshkent",
      footerRights: "Barcha huquqlar himoyalangan.",
      footerMade: "Sayt HTML, CSS, JavaScript yordamida tayyorlangan."
    },

    en: {
      logoSub: "FURNITURE & STAIRCASE PROJECTS",
      navHome: "Home", navFurniture: "Furniture", navStaircases: "Staircases",
      navGallery: "Gallery", navAbout: "About", navContact: "Contact",
      heroEyebrow: "— QUALITY & STYLE",
      heroSubtitle: "Furniture & Staircase Projects",
      heroDesc: "The interior and comfort you've always dreamed of become reality with us. Quality furniture and modern staircases — the finishing touch for your home.",
      heroBtn1: "View Projects", heroBtn2: "About Us",
      aboutEyebrow: "ABOUT COMPANY",
      aboutTitle: "12 years of combining beauty and quality",
      aboutDesc: "XONADON is a company specializing in modern Scandinavian-style furniture and staircase projects. Every project is a unique work of art, tailored to the client's personal taste and needs. Using wood, metal and glass, we turn your home into a place of luxury and comfort.",
      aboutLink: "Explore our services →",
      stat1: "Projects", stat2: "Years of Experience", stat3: "Customer Satisfaction", stat4: "Happy Clients",
      servicesEyebrow: "OUR SERVICES", servicesTitle: "What we offer",
      furnitureGroupTitle: "Furniture", staircaseGroupTitle: "Staircases",
      svc1Title: "Modern Kitchens", svc1Desc: "Functional and modern kitchen furniture, made to custom size.",
      svc2Title: "Wardrobes & Cabinets", svc2Desc: "Spacious and elegant wardrobes for any room.",
      svc3Title: "TV Wall Units", svc3Desc: "Modern designed TV walls and decor.",
      svc4Title: "Bedroom Furniture", svc4Desc: "Comfortable and luxurious bedroom sets.",
      svc5Title: "Children's Rooms", svc5Desc: "Safe and colorful furniture for kids' rooms.",
      svc6Title: "Office Furniture", svc6Desc: "Professional and comfortable furniture for the workplace.",
      stc1Title: "Wood Staircases", stc1Desc: "Sturdy staircases crafted from natural wood.",
      stc2Title: "Metal Staircases", stc2Desc: "Modern and durable metal constructions.",
      stc3Title: "Glass Staircases", stc3Desc: "Light and modern glass-railed staircases.",
      stc4Title: "Floating Staircases", stc4Desc: "Minimalist and contemporary floating staircases.",
      stc5Title: "Luxury Staircases", stc5Desc: "Custom staircase projects for premium buildings.",
      stc6Title: "Combined Staircases", stc6Desc: "Projects combining wood, metal and glass harmoniously.",
      whyEyebrow: "WHY CHOOSE US", whyTitle: "Why choose us?",
      why1Title: "Professional Team", why1Desc: "Our experienced designers and craftsmen focus on every detail.",
      why2Title: "Modern Equipment", why2Desc: "High precision through European production lines.",
      why3Title: "High Quality Materials", why3Desc: "Only certified and eco-friendly raw materials.",
      why4Title: "Warranty", why4Desc: "We provide long-term official warranty on all projects.",
      why5Title: "Fast Production", why5Desc: "Delivered on schedule without compromising quality.",
      why6Title: "Affordable Prices", why6Desc: "The best value-for-quality offers on the market.",
      galleryEyebrow: "GALLERY", galleryTitle: "Our Work",
      filterAll: "All", filterFurniture: "Furniture", filterStaircase: "Staircases",
      galleryMore: "All Projects",
      processEyebrow: "WORKING PROCESS", processTitle: "How we work",
      proc1Title: "Consultation", proc1Desc: "We listen to your needs and provide expert advice.",
      proc2Title: "Design", proc2Desc: "We prepare a custom 3D design project.",
      proc3Title: "Measurement", proc3Desc: "We take precise on-site measurements.",
      proc4Title: "Production", proc4Desc: "We manufacture with modern equipment and high quality.",
      proc5Title: "Installation", proc5Desc: "Installed by our professional team.",
      testiEyebrow: "TESTIMONIALS", testiTitle: "They trust us",
      testi1Text: "\"The XONADON team turned our kitchen into a true work of art. Every detail was thoughtfully designed!\"",
      testi1Name: "Aziz Karimov", testi1Role: "Tashkent",
      testi2Text: "\"Our staircase became the centerpiece of our home. We're very happy with the quality and service.\"",
      testi2Name: "Malika Yusupova", testi2Role: "Samarkand",
      testi3Text: "\"Fast, high quality, professional. Our bedroom furniture came out exactly as we dreamed.\"",
      testi3Name: "Jasur Tursunov", testi3Role: "Bukhara",
      contactEyebrow: "CONTACT", contactTitle: "Need furniture or a staircase? Get in touch!",
      point1: "Your request is sent to the owner via Telegram bot",
      point2: "Fast response and free consultation",
      point3: "Quality guarantee and reliable service",
      formName: "Full Name", formNamePh: "Enter your name",
      formPhone: "Phone Number",
      formType: "Project Type",
      formTypeOpt0: "Select (Furniture / Staircase)", formTypeOpt1: "Furniture", formTypeOpt2: "Staircase", formTypeOpt3: "Both",
      formMsg: "Message", formMsgPh: "Write additional notes or requirements...",
      formBtn: "Send Request",
      formNote: "Your phone number will be sent to our manager via Telegram bot.",
      successTitle: "Your request has been sent!", successDesc: "Our manager will contact you shortly.",
      errRequired: "This field is required",
      errPhone: "Please enter a valid phone number",
      footerDesc: "Quality furniture and modern staircase solutions.",
      footerLinks: "Quick Links", footerContact: "Contact", footerFollow: "Follow Us",
      footerAddress: "Uzbekistan, Tashkent",
      footerRights: "All rights reserved.",
      footerMade: "Made with HTML, CSS, JavaScript."
    },

    ru: {
      logoSub: "МЕБЕЛЬ И ЛЕСТНИЦЫ",
      navHome: "Главная", navFurniture: "Мебель", navStaircases: "Лестницы",
      navGallery: "Галерея", navAbout: "О нас", navContact: "Контакты",
      heroEyebrow: "— КАЧЕСТВО И СТИЛЬ",
      heroSubtitle: "Проекты мебели и лестниц",
      heroDesc: "Интерьер и комфорт вашей мечты становятся реальностью вместе с нами. Качественная мебель и современные лестницы — украшение вашего дома.",
      heroBtn1: "Смотреть проекты", heroBtn2: "О нас",
      aboutEyebrow: "О КОМПАНИИ",
      aboutTitle: "12 лет сочетаем красоту и качество",
      aboutDesc: "XONADON — компания, специализирующаяся на мебели и лестницах в современном скандинавском стиле. Каждый проект — уникальное произведение искусства, созданное с учётом вкуса и потребностей клиента. Используя дерево, металл и стекло, мы превращаем ваш дом в место роскоши и комфорта.",
      aboutLink: "Ознакомиться с услугами →",
      stat1: "Проектов", stat2: "Лет опыта", stat3: "Довольных клиентов", stat4: "Счастливых клиентов",
      servicesEyebrow: "НАШИ УСЛУГИ", servicesTitle: "Что мы предлагаем",
      furnitureGroupTitle: "Виды мебели", staircaseGroupTitle: "Виды лестниц",
      svc1Title: "Современные кухни", svc1Desc: "Функциональная кухонная мебель по индивидуальным размерам.",
      svc2Title: "Шкафы и гардеробные", svc2Desc: "Вместительные и эстетичные шкафы для любой комнаты.",
      svc3Title: "ТВ-стенки", svc3Desc: "Современные ТВ-стены и декор.",
      svc4Title: "Мебель для спальни", svc4Desc: "Удобные и роскошные комплекты для спальни.",
      svc5Title: "Детские комнаты", svc5Desc: "Безопасная и яркая мебель для детских комнат.",
      svc6Title: "Офисная мебель", svc6Desc: "Профессиональная и удобная мебель для рабочего пространства.",
      stc1Title: "Деревянные лестницы", stc1Desc: "Прочные лестницы из натурального дерева.",
      stc2Title: "Металлические лестницы", stc2Desc: "Современные и надёжные металлические конструкции.",
      stc3Title: "Стеклянные лестницы", stc3Desc: "Лёгкие и современные лестницы со стеклянными перилами.",
      stc4Title: "Парящие лестницы", stc4Desc: "Минималистичные и современные «floating» лестницы.",
      stc5Title: "Люксовые лестницы", stc5Desc: "Индивидуальные проекты для премиальных зданий.",
      stc6Title: "Комбинированные лестницы", stc6Desc: "Проекты, сочетающие дерево, металл и стекло.",
      whyEyebrow: "НАШИ ПРЕИМУЩЕСТВА", whyTitle: "Почему именно мы?",
      why1Title: "Профессиональная команда", why1Desc: "Опытные дизайнеры и мастера уделяют внимание каждой детали.",
      why2Title: "Современное оборудование", why2Desc: "Высокая точность благодаря европейским производственным линиям.",
      why3Title: "Качественные материалы", why3Desc: "Только сертифицированное и экологически чистое сырьё.",
      why4Title: "Гарантия", why4Desc: "Предоставляем долгосрочную официальную гарантию на все проекты.",
      why5Title: "Быстрое производство", why5Desc: "Сдаём в срок без потери качества.",
      why6Title: "Доступные цены", why6Desc: "Лучшее соотношение цены и качества на рынке.",
      galleryEyebrow: "ГАЛЕРЕЯ", galleryTitle: "Наши работы",
      filterAll: "Все", filterFurniture: "Мебель", filterStaircase: "Лестницы",
      galleryMore: "Все проекты",
      processEyebrow: "ПРОЦЕСС РАБОТЫ", processTitle: "Как мы работаем",
      proc1Title: "Консультация", proc1Desc: "Слушаем ваши потребности и даём рекомендации.",
      proc2Title: "Дизайн", proc2Desc: "Готовим индивидуальный 3D-проект дизайна.",
      proc3Title: "Замер", proc3Desc: "Проводим точные замеры на месте.",
      proc4Title: "Производство", proc4Desc: "Изготавливаем качественно на современном оборудовании.",
      proc5Title: "Установка", proc5Desc: "Устанавливаем силами профессиональной команды.",
      testiEyebrow: "ОТЗЫВЫ", testiTitle: "Нам доверяют",
      testi1Text: "\"Команда XONADON превратила нашу кухню в настоящее произведение искусства. Каждая деталь продумана!\"",
      testi1Name: "Азиз Каримов", testi1Role: "Ташкент",
      testi2Text: "\"Наша лестница стала главным украшением дома. Очень довольны качеством и сервисом.\"",
      testi2Name: "Малика Юсупова", testi2Role: "Самарканд",
      testi3Text: "\"Быстро, качественно и профессионально. Мебель для спальни получилась именно такой, о какой мы мечтали.\"",
      testi3Name: "Жасур Турсунов", testi3Role: "Бухара",
      contactEyebrow: "КОНТАКТЫ", contactTitle: "Нужна мебель или лестница? Свяжитесь с нами!",
      point1: "Ваша заявка отправляется владельцу через Telegram-бота",
      point2: "Быстрый ответ и бесплатная консультация",
      point3: "Гарантия качества и надёжный сервис",
      formName: "Имя", formNamePh: "Введите ваше имя",
      formPhone: "Номер телефона",
      formType: "Что вам нужно?",
      formTypeOpt0: "Выберите (Мебель / Лестница)", formTypeOpt1: "Мебель", formTypeOpt2: "Лестница", formTypeOpt3: "Оба варианта",
      formMsg: "Сообщение", formMsgPh: "Напишите дополнительные пожелания...",
      formBtn: "Отправить заявку",
      formNote: "Ваш номер телефона будет отправлен менеджеру через Telegram-бота.",
      successTitle: "Ваша заявка отправлена!", successDesc: "Наш менеджер скоро свяжется с вами.",
      errRequired: "Это поле обязательно для заполнения",
      errPhone: "Введите корректный номер телефона",
      footerDesc: "Качественная мебель и современные лестничные решения.",
      footerLinks: "Быстрые ссылки", footerContact: "Контакты", footerFollow: "Мы в соцсетях",
      footerAddress: "Узбекистан, Ташкент",
      footerRights: "Все права защищены.",
      footerMade: "Сайт создан с помощью HTML, CSS, JavaScript."
    }
  };

  /* =========================================================
     2. SMALL UTILITIES
     ========================================================= */

  /** rAF-based scroll/resize throttle — smoother than setTimeout debounce
   *  for continuous events, avoids layout thrashing. */
  function rafThrottle(fn) {
    let ticking = false;
    return function throttled(...args) {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        fn.apply(this, args);
        ticking = false;
      });
    };
  }

  /** Classic debounce for events that should fire once activity settles
   *  (e.g. resize-driven recalculations). */
  function debounce(fn, wait = 150) {
    let timer = null;
    return function debounced(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none)').matches || window.innerWidth < 900;

  /* =========================================================
     3. LANGUAGE SWITCHER
     ========================================================= */
  const I18N = (() => {
    let currentLang = 'uz';
    try { currentLang = localStorage.getItem('xonadon_lang') || 'uz'; } catch (e) { /* storage unavailable */ }

    const i18nEls = document.querySelectorAll('[data-i18n]');
    const i18nPhEls = document.querySelectorAll('[data-i18n-ph]');
    const langBtns = document.querySelectorAll('.lang-btn');

    function apply(lang) {
      const dict = translations[lang];
      if (!dict) return;

      document.documentElement.lang = lang;

      i18nEls.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.textContent = dict[key];
      });

      i18nPhEls.forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
      });

      langBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));

      currentLang = lang;
      try { localStorage.setItem('xonadon_lang', lang); } catch (e) { /* storage unavailable */ }
    }

    function init() {
      langBtns.forEach(btn => {
        btn.addEventListener('click', () => apply(btn.dataset.lang));
      });
      apply(currentLang);
    }

    return {
      init,
      apply,
      getLang: () => currentLang,
      getDict: () => translations[currentLang]
    };
  })();

  /* =========================================================
     4. LOADER
     ========================================================= */
  function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;

    const hide = () => loader.classList.add('hide');

    // Fallback in case 'load' already fired before this script executed,
    // and a safety timeout so the loader never gets stuck.
    if (document.readyState === 'complete') {
      setTimeout(hide, 700);
    } else {
      window.addEventListener('load', () => setTimeout(hide, 700), { once: true });
    }
    setTimeout(hide, 3500); // hard safety net
  }

  /* =========================================================
     5. UNIFIED SCROLL CONTROLLER
     (progress bar + sticky header + back-to-top + active nav
     share a single rAF-throttled scroll listener to avoid
     redundant reflows from multiple independent handlers)
     ========================================================= */
  function initScrollController() {
    const progressBar = document.getElementById('scrollProgressBar');
    const header = document.getElementById('siteHeader');
    const backToTop = document.getElementById('backToTop');
    const navLinks = document.querySelectorAll('.nav-link');
    const sectionIds = ['home', 'services', 'gallery', 'about', 'contact'];
    const sections = sectionIds
      .map(id => document.getElementById(id))
      .filter(Boolean);

    function update() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      if (progressBar) progressBar.style.width = pct + '%';
      if (header) header.classList.toggle('scrolled', scrollTop > 60);
      if (backToTop) backToTop.classList.toggle('show', scrollTop > 500);

      if (sections.length) {
        let current = sections[0];
        for (const sec of sections) {
          if (scrollTop + 140 >= sec.offsetTop) current = sec;
        }
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + current.id);
        });
      }
    }

    const onScroll = rafThrottle(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', debounce(update, 200), { passive: true });

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }

    update(); // set initial state on load
  }

  /* =========================================================
     6. SMOOTH ANCHOR SCROLLING
     (keeps native anchor jumps for in-page nav feeling premium,
     accounts for the fixed header height automatically)
     ========================================================= */
  function initSmoothScroll() {
    const header = document.getElementById('siteHeader');
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    });
  }

  /* =========================================================
     7. MOBILE MENU
     ========================================================= */
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    if (!hamburger || !mobileMenu || !mobileOverlay) return;

    let isOpen = false;

    function toggleMenu(open) {
      isOpen = open;
      hamburger.classList.toggle('open', open);
      mobileMenu.classList.toggle('open', open);
      mobileOverlay.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    }

    hamburger.addEventListener('click', () => toggleMenu(!isOpen));
    mobileOverlay.addEventListener('click', () => toggleMenu(false));

    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => toggleMenu(false));
    });

    // Close on Escape and keep menu state sane across viewport changes.
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) toggleMenu(false);
    });
    window.addEventListener('resize', debounce(() => {
      if (isOpen && window.innerWidth >= 900) toggleMenu(false);
    }, 200));
  }

  /* =========================================================
     8. CUSTOM CURSOR (desktop only, lazily initialized)
     ========================================================= */
  function initCustomCursor() {
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    if (!cursorDot || !cursorRing) return;

    if (isTouchDevice) {
      cursorDot.style.display = 'none';
      cursorRing.style.display = 'none';
      return;
    }

    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;
    let rafId = null;

    function onMouseMove(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    }

    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      rafId = requestAnimationFrame(animateRing);
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animateRing);

    // Event delegation instead of binding hover listeners to every single
    // interactive element individually — cheaper and survives DOM changes.
    const growSelector = 'a, button, .service-card, .gallery-item, .stat-card, .why-card, input, textarea, select';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(growSelector)) cursorRing.classList.add('grow');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(growSelector)) cursorRing.classList.remove('grow');
    });

    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  /* =========================================================
     9. SCROLL REVEAL ANIMATIONS
     ========================================================= */
  function initScrollReveal() {
    const revealTargets = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .zoom-in');
    if (!revealTargets.length) return;

    if (prefersReducedMotion) {
      revealTargets.forEach(el => el.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealTargets.forEach(el => observer.observe(el));
  }

  /* =========================================================
     10. ANIMATED COUNTERS
     ========================================================= */
  function initCounters() {
    const counters = document.querySelectorAll('.stat-num');
    if (!counters.length) return;

    function animateCounter(el) {
      const target = parseInt(el.dataset.count, 10) || 0;

      if (prefersReducedMotion) {
        el.textContent = target;
        return;
      }

      const duration = 1600;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
  }

  /* =========================================================
     11. TIMELINE FILL ANIMATION
     ========================================================= */
  function initTimeline() {
    const timelineFill = document.getElementById('timelineFill');
    const timelineSection = document.querySelector('.timeline');
    if (!timelineFill || !timelineSection) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          timelineFill.style.width = '100%';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(timelineSection);
  }

  /* =========================================================
     12. HERO BACKGROUND SLIDER
     (fade transitions handled by the existing .active CSS class,
     auto-advances, pauses on hover, resumes automatically)
     ========================================================= */
  function initHeroSlider() {
    const heroBgImgs = document.querySelectorAll('.hero-bg-img');
    const heroDots = document.querySelectorAll('.hero-dot');
    const heroSection = document.getElementById('home');
    if (!heroBgImgs.length) return;

    let heroIndex = 0;
    let timer = null;
    const INTERVAL = 6000;

    function showSlide(i) {
      heroBgImgs.forEach((img, idx) => img.classList.toggle('active', idx === i));
      heroDots.forEach((dot, idx) => dot.classList.toggle('active', idx === i));
      heroIndex = i;
    }

    function next() { showSlide((heroIndex + 1) % heroBgImgs.length); }

    function start() {
      if (heroBgImgs.length <= 1 || prefersReducedMotion) return;
      stop();
      timer = setInterval(next, INTERVAL);
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    heroDots.forEach(dot => {
      dot.addEventListener('click', () => {
        showSlide(parseInt(dot.dataset.slide, 10));
        start(); // reset the auto-advance timer after manual navigation
      });
    });

    if (heroSection) {
      heroSection.addEventListener('mouseenter', stop);
      heroSection.addEventListener('mouseleave', start);
    }

    // Pause when tab is hidden to save resources and avoid a jarring
    // jump-cut in the slideshow when the user returns.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else start();
    });

    start();
  }

  /* =========================================================
     13. GALLERY FILTER
     ========================================================= */
  function initGalleryFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (!filterBtns.length || !galleryItems.length) return null;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        galleryItems.forEach(item => {
          const show = filter === 'all' || item.dataset.cat === filter;
          item.classList.toggle('hidden', !show);
        });
      });
    });

    return galleryItems;
  }

  /* =========================================================
     14. LIGHTBOX
     (adds keyboard nav, ESC close, and touch swipe support
     on top of the existing prev/next/close controls)
     ========================================================= */
  function initLightbox(galleryItems) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    if (!lightbox || !lightboxImg || !galleryItems || !galleryItems.length) return;

    let visibleImgs = [];
    let currentImgIndex = 0;

    function getVisibleImages() {
      return Array.from(galleryItems)
        .filter(item => !item.classList.contains('hidden'))
        .map(item => item.querySelector('img').src);
    }

    function open() {
      lightboxImg.src = visibleImgs[currentImgIndex];
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    function show(delta) {
      currentImgIndex = (currentImgIndex + delta + visibleImgs.length) % visibleImgs.length;
      lightboxImg.style.opacity = 0;
      setTimeout(() => {
        lightboxImg.src = visibleImgs[currentImgIndex];
        lightboxImg.style.opacity = 1;
      }, 150);
    }

    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        visibleImgs = getVisibleImages();
        const src = item.querySelector('img').src;
        currentImgIndex = visibleImgs.indexOf(src);
        open();
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', close);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => show(-1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => show(1));

    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(-1);
      if (e.key === 'ArrowRight') show(1);
    });

    // Touch swipe support for mobile lightbox navigation.
    let touchStartX = 0;
    const SWIPE_THRESHOLD = 40;

    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      const delta = touchEndX - touchStartX;
      if (Math.abs(delta) < SWIPE_THRESHOLD) return;
      show(delta > 0 ? -1 : 1);
    }, { passive: true });
  }

  /* =========================================================
     15. TESTIMONIALS SLIDER (auto-advance, pause on hover)
     ========================================================= */
  function initTestimonials() {
    const testiTrack = document.getElementById('testiTrack');
    const testiCards = document.querySelectorAll('.testi-card');
    const testiDotsWrap = document.getElementById('testiDots');
    if (!testiTrack || !testiCards.length || !testiDotsWrap) return;

    // Build nav dots once (kept identical to original markup output).
    testiDotsWrap.innerHTML = '';
    testiCards.forEach((_, i) => {
      const dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      testiDotsWrap.appendChild(dot);
    });
    const testiDots = testiDotsWrap.querySelectorAll('span');

    let index = 0;
    let timer = null;
    const INTERVAL = 5500;

    function goTo(i) {
      index = i;
      testiTrack.style.transform = `translateX(-${i * 100}%)`;
      testiDots.forEach((d, idx) => d.classList.toggle('active', idx === i));
      resetTimer();
    }
    function next() { goTo((index + 1) % testiCards.length); }

    function start() {
      if (prefersReducedMotion) return;
      stop();
      timer = setInterval(next, INTERVAL);
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }
    function resetTimer() { start(); }

    const testiSection = testiTrack.closest('section') || testiTrack.parentElement;
    if (testiSection) {
      testiSection.addEventListener('mouseenter', stop);
      testiSection.addEventListener('mouseleave', start);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else start();
    });

    start();
  }

  /* =========================================================
     16. CONTACT FORM VALIDATION + TELEGRAM SEND
     ========================================================= */
  function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn = document.getElementById('submitBtn');
    if (!contactForm) return;

    // NOTE: Replace with your real Telegram Bot token and chat id.
    const TELEGRAM_BOT_TOKEN = '8972468280:AAH6EZE93QQdMFQHXP7deKHXlKhNOIeWulY';
    const TELEGRAM_CHAT_ID = '5408064981';

    let isSubmitting = false; // guards against duplicate submissions

    function showFieldError(field, message) {
      const wrap = field.closest('.form-field');
      if (!wrap) return;
      wrap.classList.add('error');
      const errorEl = wrap.querySelector('.form-error');
      if (errorEl) errorEl.textContent = message;
    }

    function clearFieldError(field) {
      const wrap = field.closest('.form-field');
      if (!wrap) return;
      wrap.classList.remove('error');
      const errorEl = wrap.querySelector('.form-error');
      if (errorEl) errorEl.textContent = '';
    }

    function validateForm() {
      let valid = true;
      const dict = I18N.getDict();
      const name = document.getElementById('fName');
      const phone = document.getElementById('fPhone');
      const type = document.getElementById('fType');

      [name, phone, type].forEach(clearFieldError);

      if (!name.value.trim()) {
        showFieldError(name, dict.errRequired);
        valid = false;
      }

      const phoneDigits = phone.value.replace(/\D/g, '');
      if (!phone.value.trim()) {
        showFieldError(phone, dict.errRequired);
        valid = false;
      } else if (phoneDigits.length < 9) {
        showFieldError(phone, dict.errPhone);
        valid = false;
      }

      if (!type.value) {
        showFieldError(type, dict.errRequired);
        valid = false;
      }

      return valid;
    }

    // Clear individual field errors as the user types/selects — friendlier
    // than only revalidating on submit.
    ['fName', 'fPhone', 'fType'].forEach(id => {
      const field = document.getElementById(id);
      if (!field) return;
      const evt = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(evt, () => clearFieldError(field));
    });

    async function sendToTelegram(text) {
      try {
        await fetch(`https://api.telegram.org/bot${'8972468280:AAH6EZE93QQdMFQHXP7deKHXlKhNOIeWulY'}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: '5408064981', text })
        });
      } catch (err) {
        // Fails silently if placeholder credentials are still in place;
        // in production, surface a real error state here.
        console.warn('Telegram send skipped or failed:', err);
      }
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return; // prevent duplicate submits (double-click, slow network)
      if (!validateForm()) return;

      isSubmitting = true;
      const originalHTML = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>...</span>';
      }

      const name = document.getElementById('fName').value.trim();
      const phone = document.getElementById('fPhone').value.trim();
      const type = document.getElementById('fType').value;
      const message = document.getElementById('fMessage').value.trim();
      const date = new Date().toLocaleString();

      const typeLabels = { furniture: 'Mebel / Furniture', staircase: 'Zina / Staircase', both: "Ikkalasi ham / Both" };

      const text =
        `New Client Request

Name: ${name}
Phone: ${phone}
Project: ${typeLabels[type] || type}
Message: ${message || '-'}
Date: ${date}`;

      await sendToTelegram(text);

      if (contactForm) contactForm.classList.add('hide');
      if (formSuccess) formSuccess.classList.add('show');

      setTimeout(() => {
        contactForm.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHTML;
        }
        isSubmitting = false;
      }, 400);

      setTimeout(() => {
        contactForm.classList.remove('hide');
        if (formSuccess) formSuccess.classList.remove('show');
      }, 5000);
    });
  }

  /* =========================================================
     17. BUTTON RIPPLE EFFECT
     (single delegated listener instead of one per button —
     also works for buttons added to the DOM later)
     ========================================================= */
  function initRippleEffect() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn');
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');

      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
      // Fallback removal in case no ripple animation is defined in CSS.
      setTimeout(() => ripple.remove(), 650);
    });
  }


  function init() {
    I18N.init();
    initLoader();
    initScrollController();
    initSmoothScroll();
    initMobileMenu();
    initCustomCursor();
    initScrollReveal();
    initCounters();
    initTimeline();
    initHeroSlider();

    const galleryItems = initGalleryFilter();
    initLightbox(galleryItems);

    initTestimonials();
    initContactForm();
    initRippleEffect();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
