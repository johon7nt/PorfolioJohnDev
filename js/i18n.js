window.currentLang = 'es';

const TRANSLATIONS = {
    es: {
        'nav-servicios':    'Servicios',
        'nav-proyectos':    'Proyectos',
        'nav-faq':          'FAQ',
        'nav-sobre-mi':     'Sobre mí',
        'nav-contacto':     'Contacto',
        'menu-toggle-open':  'Menú',
        'menu-toggle-close': 'Cerrar',
        'menu-socials':      'Redes',
        'hero-badge':       'Disponible para proyectos',
        'hero-title':       "Desarrollador <span style=\"white-space:nowrap\">Front-End</span>",
        'hero-subtitle':    "Construyo sitios y tiendas online que venden, y entiendo el negocio detrás de la tecnología.",
        'hero-cta-projects': 'Ver proyectos',
        'hero-badge-exp':   'Años de experiencia',
        'hero-badge-proj':  "Proyectos de clientes entregados",
        'folder-open': 'Abrí la carpeta para ver mis servicios',
        'folder-close': 'Cerrar carpeta',
        'svc-tag':          'Lo que hago',
        'svc-title':        'Servicios',
        'svc-subtitle':     'Soluciones digitales completas para llevar tu negocio al siguiente nivel',
        'svc1-title':       "Webs a medida",
        'svc1-desc':        "Sitios desde cero, landing pages y rediseño, con código limpio y escalable.",
        'svc2-title':       "Tiendas online",
        'svc2-desc':        "E-commerce con WooCommerce, pasarelas de pago integradas y gestión de inventario.",
        'svc3-title':       "Mantenimiento y consultoría",
        'svc3-desc':        "Actualizaciones, velocidad, seguridad, SEO y asesoramiento para optimizar tu presencia online.",
        'about-tag':        'Sobre mí',
        'about-title':      'Quién soy',
        'about-p1':         "Soy asesor comercial técnico B2B en el segmento Mid Market de Lenovo IDG y desarrollador front-end freelance. Esa combinación me permite entender la tecnología, traducirla en valor para el negocio y también construirla. Desarrollo sitios corporativos y tiendas e-commerce a medida con WordPress, WooCommerce, React y JavaScript, siempre con foco en diseño responsive y experiencia de usuario.",
        'stat-proyectos':   'Proyectos',
        'stat-exp':         'Años de exp.',
        'stat-sat':         'Clientes',
        'about-btn-cta':    'Trabajemos juntos',
        'about-btn-cv':     'Ver mi CV',
        'alt-logo': 'Logo de JohnDev',
        'alt-html5': 'Logo de HTML5',
        'alt-css3': 'Logo de CSS3',
        'alt-javascript': 'Logo de JavaScript',
        'alt-react': 'Logo de React',
        'alt-wordpress': 'Logo de WordPress',
        'alt-figma': 'Logo de Figma',
        'alt-git': 'Logo de Git',
        'alt-github': 'Logo de GitHub',
        'alt-magnolia-desktop': 'Sitio de Magnolia Coffee and Tea en computadora',
        'alt-magnolia-mobile': 'Sitio de Magnolia Coffee and Tea en celular',
        'alt-lepapillon-desktop': 'Sitio de Le Papillon Peluquerías en computadora',
        'alt-lepapillon-mobile': 'Sitio de Le Papillon Peluquerías en celular',
        'alt-tomixvisuals-desktop': 'Sitio de TomixVisuals en computadora',
        'alt-tomixvisuals-mobile': 'Sitio de TomixVisuals en celular',
        'alt-thepark': 'Logo de The Park Dance Studio',
        'alt-uno7': 'Captura de la tienda online Uno7Street',
        'stack-cat-markup': 'Estructura',
        'stack-cat-styles': 'Estilos',
        'stack-cat-logic': 'Interactividad',
        'stack-cat-ui': 'Interfaces',
        'stack-cat-cms': 'Gestor de contenidos',
        'stack-cat-design': 'Diseño',
        'stack-cat-vcs': 'Control de versiones',
        'stack-cat-repo': 'Repositorios',
        'pc-role': 'Desarrollador Front-End',
        'pc-status': 'Disponible',
        'pc-contact': 'Contactame',
        'stack-tag':        'Tecnologías',
        'stack-title':      'Stack tecnológico',
        'stack-subtitle':   'Herramientas con las que construyo experiencias digitales de calidad',
        'proj-visit': 'Visitar sitio',
        'proj-past': 'Trabajos anteriores',
        'projmag-headline': 'Tienda online para un café de especialidad',
        'proj0-headline': 'Sitio web para una cadena de peluquerías',
        'proj3-headline': 'Web para una agencia de marketing digital',
        'proj-tag':         'Portfolio',
        'proj-title':       'Proyectos destacados',
        'proj-subtitle':    'Una selección de trabajos que demuestran mi enfoque y capacidades',
        'proj-more-btn':    'Ver más proyectos',
        'ap-title':         'Todos los Proyectos',
        'ap-subtitle':      'Todos los trabajos que forman parte de mi portfolio',
        'proj-overlay':     'Ver proyecto →',
        'proj0-title':      'Le Papillon Peluquerías',
        'proj0-desc':       'Sitio web para cadena de peluquerías con galería, servicios y reservas',
        'proj-offline':     'Sitio discontinuado por decisión del cliente',
        'projpark-desc':    "Tienda WooCommerce con ticketing FooEvents, stock sincronizado en tiempo real, códigos QR, hooks PHP personalizados y pasarelas de pago internacionales.",
        'projmag-desc':       'Sitio y tienda online para una cafetería de especialidad en Adrogué, con menú, opciones sin TACC y experiencias',
        'proj2-title':      'Uno7Street',
        'proj2-desc':       'Tienda online de ropa urbana con integración de pago y envío junto a un panel de administración',
        'proj3-title':      'TomixVisuals',
        'proj3-desc':       'Página para agencia de marketing digital de alto impacto y estética',
        'faq-tag':          'Preguntas',
        'faq-title':        'Preguntas frecuentes',
        'faq-subtitle':     'Todo lo que necesitás saber antes de comenzar',
        'faq1-q':           '¿Cuánto tiempo tarda un proyecto?',
        'faq1-a':           'Depende del alcance. Una <strong>landing page</strong>: 2-3 semanas. Un <strong>sitio web completo</strong>: 3-5 semanas. Un <strong>e-commerce completo</strong>: 4-8 semanas. Siempre defino plazos claros antes de comenzar para que puedas planificar tu lanzamiento.',
        'faq2-q':           '¿Trabajás con clientes fuera de Buenos Aires?',
        'faq2-a':           'Sí, trabajo <strong>100% remoto</strong> con clientes de toda Argentina y Latinoamérica. Las reuniones se realizan por videollamada y mantengo comunicación fluida por WhatsApp o email durante todo el proceso.',
        'faq3-q':           '¿Ofrecés mantenimiento después del lanzamiento?',
        'faq3-a':           'Sí. Ofrezco <strong>planes de mantenimiento mensual</strong> que incluyen actualizaciones, backups, monitoreo de seguridad y pequeños ajustes de contenido. También disponible soporte puntual por hora si lo preferís.',
        'faq4-q':           '¿Cuál es el presupuesto aproximado?',
        'faq4-a':           "El presupuesto depende del alcance. Contame tu proyecto y te envío una propuesta.",
        'faq5-q':           '¿También te encargás del diseño visual?',
        'faq5-a':           'Sí, ofrezco una <strong>solución integral</strong>. Puedo encargarme de la edición de video, imágenes y diseño de marca para asegurar que tu web tenga una identidad visual coherente. Al ser servicios que requieren una producción adicional al desarrollo web, su inclusión se verá reflejada en el presupuesto final según la cantidad y complejidad del material.',
        'cta-pill':         '¿Listo para empezar?',
        'cta-title':        'Tu próxima web puede <br><span class="gradient-text">impresionar así</span>',
        'cta-subtitle':     'Trabajemos juntos para crear una presencia digital que convierta visitantes en clientes reales.',
        'cta-btn':          'Quiero mi web',
        'contact-tag':      'Contacto',
        'contact-title':    'Hablemos de tu proyecto',
        'contact-subtitle': 'Contame sobre tu idea y te respondo en menos de 24 horas',
        'label-name':       'Nombre <span class="required" aria-hidden="true">*</span>',
        'label-email':      'Email <span class="required" aria-hidden="true">*</span>',
        'label-empresa':    'Empresa / Proyecto <span class="optional">(opcional)</span>',
        'label-mensaje':    'Mensaje <span class="required" aria-hidden="true">*</span>',
        'ph-name':          'Tu nombre completo',
        'ph-email':         'tu@email.com',
        'ph-empresa':       'Nombre de tu empresa o proyecto',
        'ph-mensaje':       'Contame sobre tu proyecto: ¿qué tipo de sitio necesitás? ¿Qué objetivos tenés para el proyecto?',
        'footer-copy':      '&copy; 2026 JohnDev. Todos los derechos reservados.',
        'submit-btn':       'Enviar Mensaje',
        'form-success':     '¡Mensaje enviado! Te responderé a la brevedad.',
        'contact-direct':   '¿Preferís hablar directo?',
        'availability':     'Disponible para proyectos',
        'modal-chall-h':    'Desafíos &amp; Soluciones',
        'modal-metrics-h':  'Impacto &amp; Resultados',
        'modal-live-btn':   'Ver Proyecto',
        'pp-kicker':        'Caso de estudio',
        'pp-back':          'Volver',
        'pp-visit':         'Visitar sitio',
        'pp-prev':          '← Proyecto anterior',
        'pp-next':          'Siguiente proyecto →',
    },
    en: {
        'nav-servicios':    'Services',
        'nav-proyectos':    'Projects',
        'nav-faq':          'FAQ',
        'nav-sobre-mi':     'About Me',
        'nav-contacto':     'Contact',
        'menu-toggle-open':  'Menu',
        'menu-toggle-close': 'Close',
        'menu-socials':      'Socials',
        'hero-badge':       'Available for projects',
        'hero-title':       "<span style=\"white-space:nowrap\">Front-End</span> Developer",
        'hero-subtitle':    "I build websites and online stores that sell, and I understand the business behind the technology.",
        'hero-cta-projects': 'View projects',
        'hero-badge-exp':   'Years of experience',
        'hero-badge-proj':  "Delivered client projects",
        'folder-open': 'Open the folder to see my services',
        'folder-close': 'Close folder',
        'svc-tag':          'What I Do',
        'svc-title':        'Services',
        'svc-subtitle':     'Complete digital solutions to take your business to the next level',
        'svc1-title':       "Custom websites",
        'svc1-desc':        "Websites from scratch, landing pages, and redesigns, with clean and scalable code.",
        'svc2-title':       "Online stores",
        'svc2-desc':        "E-commerce with WooCommerce, integrated payment gateways, and inventory management.",
        'svc3-title':       "Maintenance and consulting",
        'svc3-desc':        "Updates, speed, security, SEO, and advice to optimize your online presence.",
        'about-tag':        'About Me',
        'about-title':      'Who I Am',
        'about-p1':         "I'm a B2B technical sales consultant in the Mid Market segment at Lenovo IDG and a freelance front-end developer. That combination lets me understand technology, turn it into business value, and also build it. I develop corporate websites and custom e-commerce stores with WordPress, WooCommerce, React, and JavaScript, always focused on responsive design and user experience.",
        'stat-proyectos':   'Projects',
        'stat-exp':         'Years of exp.',
        'stat-sat':         'Clients',
        'about-btn-cta':    "Let's work together",
        'about-btn-cv':     'View my CV',
        'alt-logo': 'JohnDev logo',
        'alt-html5': 'HTML5 logo',
        'alt-css3': 'CSS3 logo',
        'alt-javascript': 'JavaScript logo',
        'alt-react': 'React logo',
        'alt-wordpress': 'WordPress logo',
        'alt-figma': 'Figma logo',
        'alt-git': 'Git logo',
        'alt-github': 'GitHub logo',
        'alt-magnolia-desktop': 'Magnolia Coffee and Tea website on desktop',
        'alt-magnolia-mobile': 'Magnolia Coffee and Tea website on mobile',
        'alt-lepapillon-desktop': 'Le Papillon Peluquerías website on desktop',
        'alt-lepapillon-mobile': 'Le Papillon Peluquerías website on mobile',
        'alt-tomixvisuals-desktop': 'TomixVisuals website on desktop',
        'alt-tomixvisuals-mobile': 'TomixVisuals website on mobile',
        'alt-thepark': 'The Park Dance Studio logo',
        'alt-uno7': 'Screenshot of the Uno7Street online store',
        'stack-cat-markup': 'Structure',
        'stack-cat-styles': 'Styling',
        'stack-cat-logic': 'Interactivity',
        'stack-cat-ui': 'Interfaces',
        'stack-cat-cms': 'Content management',
        'stack-cat-design': 'Design',
        'stack-cat-vcs': 'Version control',
        'stack-cat-repo': 'Repositories',
        'pc-role': 'Front-End Developer',
        'pc-status': 'Available',
        'pc-contact': 'Contact me',
        'stack-tag':        'Technologies',
        'stack-title':      'Tech Stack',
        'stack-subtitle':   'Tools I use to build quality digital experiences',
        'proj-visit': 'Visit site',
        'proj-past': 'Previous work',
        'projmag-headline': 'Online store for a specialty coffee shop',
        'proj0-headline': 'Website for a hair salon chain',
        'proj3-headline': 'Website for a digital marketing agency',
        'proj-tag':         'Portfolio',
        'proj-title':       'Featured Projects',
        'proj-subtitle':    'A selection of work that showcases my approach and capabilities',
        'proj-more-btn':    'See more projects',
        'ap-title':         'All Projects',
        'ap-subtitle':      'All the work that makes up my portfolio',
        'proj-overlay':     'View project →',
        'proj0-title':      'Le Papillon Hair Salon',
        'proj0-desc':       'Website for a hair salon chain with gallery, services, and bookings',
        'proj-offline':     'Site discontinued by client decision',
        'projpark-desc':    "WooCommerce store with FooEvents ticketing, real-time synced stock, QR codes, custom PHP hooks, and international payment gateways.",
        'projmag-desc':       'Website and online store for a specialty coffee shop in Adrogué, with menu, gluten-free options, and experiences',
        'proj2-title':      'Uno7Street',
        'proj2-desc':       'Urban clothing online store with integrated payment, shipping, and an admin panel',
        'proj3-title':      'TomixVisuals',
        'proj3-desc':       'Website for a high-impact and aesthetic digital marketing agency',
        'faq-tag':          'FAQ',
        'faq-title':        'Frequently Asked Questions',
        'faq-subtitle':     'Everything you need to know before getting started',
        'faq1-q':           'How long does a project take?',
        'faq1-a':           'It depends on scope. A <strong>landing page</strong>: 2-3 weeks. A <strong>complete website</strong>: 3-5 weeks. A <strong>complete e-commerce</strong>: 4-8 weeks. I always define clear timelines before starting so you can plan your launch.',
        'faq2-q':           'Do you work with clients outside Buenos Aires?',
        'faq2-a':           'Yes, I work <strong>100% remotely</strong> with clients from all over Argentina and Latin America. Meetings are held via video call and I maintain fluid communication via WhatsApp or email throughout the process.',
        'faq3-q':           'Do you offer maintenance after launch?',
        'faq3-a':           'Yes. I offer <strong>monthly maintenance plans</strong> that include updates, backups, security monitoring, and minor content adjustments. Hourly support is also available if you prefer.',
        'faq4-q':           "What's the approximate budget?",
        'faq4-a':           "The budget depends on the scope. Tell me about your project and I'll send you a proposal.",
        'faq5-q':           'Do you also handle visual design?',
        'faq5-a':           'Yes, I offer a <strong>comprehensive solution</strong>; I can handle video editing, image editing, and brand design to ensure your website has a cohesive visual identity. Since these services require additional production beyond web development, their inclusion will be reflected in the final budget based on the amount and complexity of materials.',
        'cta-pill':         'Ready to get started?',
        'cta-title':        'Your next website can <br><span class="gradient-text">impress like this</span>',
        'cta-subtitle':     "Let's work together to create a digital presence that converts visitors into real customers.",
        'cta-btn':          'I want my website',
        'contact-tag':      'Contact',
        'contact-title':    "Let's Talk About Your Project",
        'contact-subtitle': "Tell me about your idea and I'll respond in less than 24 hours",
        'label-name':       'Name <span class="required" aria-hidden="true">*</span>',
        'label-email':      'Email <span class="required" aria-hidden="true">*</span>',
        'label-empresa':    'Company / Project <span class="optional">(optional)</span>',
        'label-mensaje':    'Message <span class="required" aria-hidden="true">*</span>',
        'ph-name':          'Your full name',
        'ph-email':         'you@email.com',
        'ph-empresa':       'Name of your company or project',
        'ph-mensaje':       'Tell me about your project: What type of website do you need? What are your goals for it?',
        'footer-copy':      '&copy; 2026 JohnDev. All rights reserved.',
        'submit-btn':       'Send Message',
        'form-success':     "Message sent! I'll get back to you shortly.",
        'contact-direct':   'Prefer to talk directly?',
        'availability':     'Available for projects',
        'modal-chall-h':    'Challenges &amp; Solutions',
        'modal-metrics-h':  'Impact &amp; Results',
        'modal-live-btn':   'View Project',
        'pp-kicker':        'Case study',
        'pp-back':          'Back',
        'pp-visit':         'Visit site',
        'pp-prev':          '← Previous project',
        'pp-next':          'Next project →',
    },
};

(function initI18n() {
    const langBtn = document.getElementById('fab-lang');
    if (!langBtn) return;

    function applyLang(lang) {
        window.currentLang = lang;
        const t = TRANSLATIONS[lang];

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.dataset.i18n;
            if (t[key] !== undefined) el.innerHTML = t[key];
        });

        document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
            const key = el.dataset.i18nAlt;
            if (t[key] !== undefined) el.alt = t[key];
        });

        document.querySelectorAll('[data-i18n-href]').forEach((el) => {
            const key = el.dataset.i18nHref;
            if (t[key] !== undefined) el.setAttribute('href', t[key]);
        });

        // El título del CTA quedó con el texto traducido en crudo: hay que
        // reconstruir el efecto VariableProximity letra por letra de nuevo.
        window.refreshVariableProximity?.();

        // La grilla de "todos los proyectos" se genera desde JS con innerHTML:
        // si está abierta al traducir, hay que reconstruirla con el nuevo idioma.
        window.refreshAllProjectsGrid?.();

        document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
            const key = el.dataset.i18nPh;
            if (t[key] !== undefined) el.placeholder = t[key];
        });

        // Sincronizar el aria-label del toggle del menú (no pasa por data-i18n
        // porque su texto visible depende también del estado abierto/cerrado)
        const smToggle = document.getElementById('sm-toggle');
        if (smToggle) {
            const isOpen = smToggle.getAttribute('aria-expanded') === 'true';
            const label = isOpen
                ? (lang === 'es' ? 'Cerrar menú' : 'Close menu')
                : (lang === 'es' ? 'Abrir menú' : 'Open menu');
            smToggle.setAttribute('aria-label', label);
        }

        // el botón nombra el idioma al que se cambia
        langBtn.querySelector('.fab-lang-text').textContent = lang === 'es' ? 'English' : 'Español';
        langBtn.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a español');
        document.documentElement.lang = lang === 'es' ? 'es' : 'en';
        localStorage.setItem('lang', lang);
    }

    langBtn.addEventListener('click', () => {
        applyLang(window.currentLang === 'es' ? 'en' : 'es');
    });

    const saved = localStorage.getItem('lang');
    if (saved && saved !== 'es') applyLang(saved);
})();
