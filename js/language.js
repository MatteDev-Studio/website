(() => {
    const key = 'mattedev-home-language';
    const copy = {
        'Home': 'Home', 'Contributi': 'Contributions', 'Platform': 'Platform', 'Altro': 'More',
        'Servizi': 'Services', 'La nostra storia': 'Our story', 'Staff & Partners': 'Team & Partners', 'Contatti': 'Contact', 'Supporto': 'Support',
        'I nostri contributi': 'Our contributions', 'Esplora': 'Explore', 'Legale': 'Legal', 'Centro Legale': 'Legal center', 'Privacy Policy': 'Privacy policy',
        'Idee digitali. Fatte bene.': 'Digital ideas. Made well.', 'Tutti i diritti riservati.': 'All rights reserved.',
        'Contattaci': 'Get in touch', 'Un progetto, una collaborazione o una domanda? Siamo qui.': 'A project, a collaboration, or a question? We are here.',
        'Per progetti, partnership e informazioni sullo Studio.': 'For projects, partnerships, and studio enquiries.',
        'Recupero password, ban account, privacy e gestione richieste di assistenza.': 'Password recovery, account bans, privacy, and support requests.',
        'I nostri': 'Our', 'contributi.': 'contributions.', 'Prodotti digitali e collaborazioni a cui abbiamo contribuito.': 'Digital products and collaborations we have contributed to.',
        'Abbiamo contribuito al progetto ArrowHub DS.': 'We contributed to the ArrowHub DS project.',
        'Abbiamo contribuito al progetto di Aura Studio Italia.': 'We contributed to the Aura Studio Italia project.',
        'Il prossimo progetto': 'The next project', 'potrebbe essere il tuo.': 'could be yours.',
        'Un team piccolo.': 'A small team.', 'Idee grandi.': 'Big ideas.', 'Le persone e le realtà che danno forma a MatteDev Studio.': 'The people and teams shaping MatteDev Studio.',
        'Partner & network': 'Partners & network',
        'Una storia': 'A story', 'in movimento.': 'in motion.', 'Ogni progetto aggiunge un nuovo capitolo. Ecco le tappe che ci hanno portato fin qui.': 'Every project adds a new chapter. Here are the milestones that brought us here.',
        'Nasce MatteDev Studio': 'MatteDev Studio is born', 'Un progetto open source e creativo prende forma: un laboratorio digitale per sperimentare, costruire e condividere.': 'An open source creative project takes shape: a digital lab to experiment, build, and share.',
        'Un ecosistema prende forma': 'An ecosystem takes shape', 'Arrivano Platform, MatteDev AI e Quill: strumenti diversi, uniti dalla voglia di rendere la tecnologia più accessibile.': 'Platform, MatteDev AI, and Quill arrive: distinct tools united by a drive to make technology more accessible.',
        'MyPhoto entra nel gruppo': 'MyPhoto joins the group', 'Lo studio fotografico MyPhoto.pics si unisce a MatteDev Studio, ampliando il nostro universo creativo.': 'Photography studio MyPhoto.pics joins MatteDev Studio, expanding our creative universe.',
        'Horizon guarda avanti': 'Horizon looks ahead', 'Horizon si aggiunge alla suite con nuovi strumenti per dashboard, dati e monitoraggio.': 'Horizon joins the suite with new tools for dashboards, data, and monitoring.',
        'Costruiamo ciò che viene dopo': 'We build what comes next', 'Continuiamo a sviluppare prodotti, coltivare collaborazioni e condividere il nostro lavoro con la community.': 'We keep building products, growing collaborations, and sharing our work with the community.',
        'Strumenti digitali.': 'Digital tools.', 'Idee in azione.': 'Ideas in action.', 'Una suite di prodotti per creare, organizzare e connettersi.': 'A suite of products to create, organize, and connect.',
        'Strumenti intelligenti per semplificare flussi di lavoro, automazioni e decisioni aziendali con supporto IA moderno.': 'Smart tools to simplify workflows, automation, and business decisions with modern AI.',
        'Suite di strumenti per la produttività, accessi rapidi e controllo centralizzato del tuo ecosistema digital.': 'A suite for productivity, quick access, and centralized control of your digital ecosystem.',
        'Editor di testo minimalista con salvataggio automatico, semplice, robusto e pensato per la creatività quotidiana.': 'A minimalist text editor with autosave, built for everyday creativity.',
        'Soluzione per dashboard e accesso a dati, monitoraggi e funzioni digitali pensate per una gestione semplice.': 'A dashboard for data, monitoring, and digital tools, designed for simple management.',
        'Generatore di link brevi, pratico e rapido per condividere contenuti e risorse del tuo brand in modo smart.': 'A quick, practical short link generator for sharing your brand’s content and resources.',
        'Monitoraggio e aggiornamenti di stato per servizi, progetti e attività interne: semplice, trasparente e affidabile.': 'Status monitoring and updates for services, projects, and internal work: simple, clear, and reliable.',
        'Supporto MatteDev': 'MatteDev Support', 'Qui trovi le risorse principali per gestire account, sicurezza e privacy.': 'Find key resources for managing your account, security, and privacy here.',
        'Recupero Password': 'Password recovery', 'Hai perso o dimenticato la password del tuo account MatteDev? Consulta la procedura di recupero e ricevi assistenza rapida.': 'Lost or forgotten your MatteDev password? Follow the recovery steps and get help quickly.',
        'Recupera Ora →': 'Recover now →', 'Ban Account': 'Account suspension', 'Se il tuo account è stato sospeso o bannato, puoi chiedere chiarimenti e una revisione del caso al nostro team.': 'If your account has been suspended or banned, ask our team for details or a review.',
        'Contatta il supporto →': 'Contact support →', 'Centro Privacy': 'Privacy center', 'Consulta la nostra privacy policy, i dettagli legali e le informazioni sul trattamento dei dati.': 'Read our privacy policy, legal details, and information about data processing.', 'Apri il centro privacy →': 'Open privacy center →',
        'Questa pagina': 'This page', 'non c’è.': 'does not exist.', 'Il link potrebbe essere errato o la pagina potrebbe essere stata spostata.': 'The link may be incorrect or the page may have moved.',
        'Torna alla home': 'Back home', 'Esplora i contributi': 'Explore contributions', 'Hai bisogno di aiuto? Visita il supporto': 'Need help? Visit support',
        'Pagina in costruzione': 'Page under construction', 'Il sito di MatteDev Studio si sta facendo più bello. Pagina in fase di sviluppo.': 'The MatteDev Studio website is getting a refresh. This page is in progress.'
        , 'Le persone dietro i progetti': 'The people behind the projects', '01 / Il team': '01 / The team', 'Founder · Lead Developer': 'Founder · Lead developer', 'Founder · Cybersecurity': 'Founder · Cybersecurity',
        'Profilo': 'Profile', '02 / Collaborazioni': '02 / Collaborations', 'Partner tecnologico': 'Technology partner', 'Nel gruppo da aprile 2026': 'Part of the group since April 2026',
        'Scopri il partner': 'Meet the partner', 'Scopri il progetto': 'Explore the project', 'I nostri servizi': 'Our services', 'Scarica gratis': 'Download for free', 'Scarica Gratis': 'Download for free', 'Apri sul web': 'Open on the web',
        '01 / Cosa facciamo': '01 / What we do', '02 / Progetti selezionati': '02 / Selected work', '02 / Collaborazioni': '02 / Collaborations', '01 / Il team': '01 / The team',
        'PAGINA NON TROVATA': 'PAGE NOT FOUND', 'Torna alla home': 'Back home', 'Esplora i contributi': 'Explore contributions', 'Hai bisogno di aiuto? Visita il supporto': 'Need help? Visit support'
        , 'Contributi / 2025—26': 'Contributions / 2025—26', 'Contributo esterno': 'External contribution', 'Visita ArrowHub DS': 'Visit ArrowHub DS',
        'Visita Aura Studio Italia': 'Visit Aura Studio Italia', 'Costruiamo insieme': 'Let’s build together', 'Contatta lo Studio': 'Contact the studio',
        'Email': 'Email', 'Vai al supporto': 'Visit support', 'Supporto': 'Support', 'Prodotti': 'Products', 'Open Source': 'Open source',
        'Dal 2025, in evoluzione': 'Since 2025, always evolving', 'Le origini': 'The beginning', 'I primi prodotti': 'The first products',
        'Nuove collaborazioni': 'New collaborations', 'Nuovi strumenti': 'New tools', 'OGGI': 'TODAY', 'APR 2026': 'APR 2026', 'SET 2026': 'SEP 2026',
        'Esplora i progetti': 'Explore projects', 'Il prossimo capitolo': 'The next chapter',
        '01 / Il team': '01 / The team', 'Core team': 'Core team', '02 / Collaborazioni': '02 / Collaborations',
        'PAGINA NON TROVATA': 'PAGE NOT FOUND', 'Sviluppo in corso': 'Work in progress', 'Torna alla Home': 'Back home',
        'PREVISIONI': 'FORECASTS', 'Privacy Policy': 'Privacy policy',
        'Studio': 'Studio', 'I nostri contributi': 'Our contributions', 'La nostra storia': 'Our story', 'Staff & Partners': 'Team & Partners',
        'Esplora': 'Explore', 'Servizi': 'Services', 'Legale': 'Legal', 'Centro Legale': 'Legal center', 'Tutti i diritti riservati.': 'All rights reserved.',
        'Navigazione principale': 'Main navigation', 'Elenco dei servizi di MatteDev Studio': 'MatteDev Studio services',
        'Torna alla home di MatteDev Studio': 'Back to MatteDev Studio home', 'Apri MatteDev Platform': 'Open MatteDev Platform',
        'Apri MatteDev AI': 'Open MatteDev AI', 'Apri Horizon': 'Open Horizon'
    };
    const pageTitles = {
        'Contatti | MatteDev Studio': 'Contact | MatteDev Studio',
        'Contributi | MatteDev Studio': 'Contributions | MatteDev Studio',
        'Servizi | MatteDev Studio': 'Services | MatteDev Studio',
        'Staff & Partners | MatteDev Studio': 'Team & Partners | MatteDev Studio',
        'La nostra storia | MatteDev Studio': 'Our story | MatteDev Studio',
        'Supporto | MatteDev Studio': 'Support | MatteDev Studio',
        'Sito in Costruzione': 'Site under construction',
        '404 — Pagina non trovata | MatteDev Studio': '404 — Page not found | MatteDev Studio'
    };
    const language = () => localStorage.getItem(key) === 'en' ? 'en' : 'it';
    const apply = () => {
        const isEnglish = language() === 'en';
        document.documentElement.lang = isEnglish ? 'en' : 'it';
        if (isEnglish && pageTitles[document.title]) document.title = pageTitles[document.title];
        else if (!isEnglish) {
            const italianTitle = Object.keys(pageTitles).find((it) => pageTitles[it] === document.title);
            if (italianTitle) document.title = italianTitle;
        }
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            const original = node.nodeValue.trim();
            if (!original || node.parentElement.closest('script, style, noscript, svg')) continue;
            if (isEnglish && Object.hasOwn(copy, original)) node.nodeValue = node.nodeValue.replace(original, copy[original]);
            else if (!isEnglish) {
                const italian = Object.keys(copy).find((it) => copy[it] === original);
                if (italian) node.nodeValue = node.nodeValue.replace(original, italian);
            }
        }
        document.querySelectorAll('[aria-label], [alt], [title]').forEach((element) => {
            for (const attribute of ['aria-label', 'alt', 'title']) {
                const value = element.getAttribute(attribute);
                if (!value) continue;
                if (isEnglish && Object.hasOwn(copy, value)) element.setAttribute(attribute, copy[value]);
                else if (!isEnglish) {
                    const italian = Object.keys(copy).find((it) => copy[it] === value);
                    if (italian) element.setAttribute(attribute, italian);
                }
            }
        });
        const button = document.querySelector('.language-toggle');
        if (button) {
            button.textContent = isEnglish ? 'IT' : 'EN';
            button.setAttribute('aria-pressed', String(isEnglish));
            button.setAttribute('aria-label', isEnglish ? 'Switch to Italian' : 'Switch to English');
        }
    };
    if (!document.querySelector('.language-toggle')) {
        const nav = document.querySelector('.site-nav .nav-links');
        if (nav) {
            const button = document.createElement('button');
            button.className = 'language-toggle';
            button.type = 'button';
            nav.append(button);
        } else {
            const button = document.createElement('button');
            button.className = 'language-toggle';
            button.type = 'button';
            button.style.cssText = 'position:fixed;right:20px;top:20px;z-index:9999;padding:8px 12px;border:1px solid #999;border-radius:8px;background:#fff;color:#111;font:600 12px sans-serif;cursor:pointer;';
            document.body.append(button);
        }
    }
    document.querySelector('.language-toggle')?.addEventListener('click', () => {
        localStorage.setItem(key, language() === 'it' ? 'en' : 'it');
        apply();
    });
    apply();
})();
