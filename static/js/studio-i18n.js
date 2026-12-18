(() => {
  const STORAGE_KEY = "lang";
  const SUPPORTED = ["en", "fr"];

  const dict = {
    en: {
      "nav.lang": "FR",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.menuToggle": "Open navigation menu",
      "studio.tagline": "Indie game studio",
      "hero.eyebrow": "Our first game",
      "hero.lead": "A fast, arcade vertical shoot-'em-up. Survive endless waves of enemies, grab boosts and chase the high score - solo, or with a friend in 2-player co-op on PC.",
      "hero.playSolo": "Play in your browser",
      "hero.playCue": "Click or tap to play",
      "platforms.title": "Where to play",
      "platforms.web.name": "Web",
      "platforms.web.price": "Free",
      "platforms.web.body": "Play instantly in your browser, nothing to install.",
      "platforms.web.cta": "Play now",
      "platforms.pc.name": "PC",
      "platforms.pc.price": "€2.99",
      "platforms.pc.cta": "View on itch.io",
      "platforms.pc.body": "Full version on itch.io.",
      "platforms.android.name": "Android",
      "platforms.android.price": "Free, with ads",
      "platforms.android.body": "Full version for Android phones and tablets.",
      "platforms.android.cta": "View on Google Play",
      "credits.title": "Credits",
      "credits.music": "All the music in the game comes from Clement Panchout and his <a href=\"https://clement-panchout.itch.io/yet-another-free-music-pack\" target=\"_blank\" rel=\"noopener noreferrer\">Yet Another Free Music Pack</a>.",
      "about.meta.title": "About - LevelWeb Studio",
      "about.title": "About the studio",
      "about.body1": "LevelWeb Studio is an independent game studio created by Hugo Flandrin.",
      "about.body2": "Last Wing is its first game: a shoot-'em-up built on a custom C++ engine, compiled to WebAssembly for the web version.",
      "about.devTitle": "Behind the scenes",
      "about.devBody": "Curious about how it is made? The technical breakdown lives in the developer's portfolio.",
      "about.devLink": "Technical breakdown of Last Wing",
      "about.portfolioLink": "Hugo Flandrin's portfolio",
      "footer.about": "About",
      "footer.privacy": "Privacy policy",
      "footer.terms": "Terms of use",
      "footer.legal": "Legal notice",
      "footer.dev": "Developed by Hugo Flandrin",
      "services.meta.title": "Services - LevelWeb Studio",
      "services.title": "Freelance services",
      "services.subtitle":
        "I take on freelance missions in web and video game development, from modern web applications to gameplay systems and technical prototypes, with a focus on useful, maintainable results.",
      "services.what.title": "What I can help with",
      "services.what.item1": "Web development (front-end & back-end)",
      "services.what.item2": "Video game development (gameplay / tools / prototypes)",
      "services.what.item3": "Improving and maintaining existing projects",
      "services.profile.title": "My approach",
      "services.profile.body":
        "Developer equally comfortable with web, gameplay, and engine work, I build web and game projects, from improving existing products to creating new features and prototypes. I bring a practical, rigorous approach and stay open to discussing collaborations that need these skills.",
      "services.experience.title": "Past freelance missions",
      "services.exp1.title": "Ongoing website maintenance - front-end, back-end & SQL",
      "services.exp1.body":
        "First freelance mission: maintaining a client's production website, handling front-end, back-end, and SQL changes whenever new features or fixes were requested.",
      "services.exp2.title": "Full website rebuild - ASP.NET Core",
      "services.exp2.body":
        "The same client then brought me on to fully rebuild the site on a more modern stack (ASP.NET Core), replacing the legacy implementation (this rebuild was ultimately completed as an internship).",
      "services.rates.title": "Rates",
      "services.rates.body":
        "Negotiable depending on scope, timeline, and project constraints.",
      "services.cta.title": "Let’s talk",
      "services.cta.body":
        "I genuinely enjoy discovering new projects and turning good ideas into concrete results. If you have a project in mind (new build, improvements, bug fixes, or a prototype), send me a message - I’d be happy to hear about it and find the best way to collaborate.",
      "services.cta.contactLink": "Go to contact",
      "services.projectsLink": "See my past projects",
      "privacy.meta.title": "Privacy policy - LevelWeb Studio",
      "privacy.title": "Last Wing – Privacy policy",
      "privacy.date": "Last updated: November 4, 2026",
      "privacy.intro": "This page describes how the mobile app <strong>Last Wing</strong> (package <code>fr.levelwebstudio.lastwing</code>), published by <strong>LevelWeb Studio</strong>, handles data.",
      "privacy.short.title": "In short",
      "privacy.short.1": "Last Wing asks for no account, name or e-mail address. Your progress stays on your device.",
      "privacy.short.2": "The developer does not collect any personal data and does not receive any.",
      "privacy.short.3": "The app shows <strong>rewarded video ads</strong> (which you choose to watch in exchange for an in-game reward). They are provided by <strong>Google AdMob</strong>, which collects and uses certain data from your device, described below.",
      "privacy.stored.title": "Data stored on your device",
      "privacy.stored.body": "To work, the game keeps your progress on your device: level, coins, unlocked and upgraded skins, records, missions, and settings (language, sound, etc.). This data stays in the app's private storage. It is not sent to the developer, not shared with anyone, and not backed up to an online service (Android's automatic backup is turned off for this app). It is deleted when you uninstall the app or clear its data in Android's settings.",
      "privacy.ads.title": "Advertising and data collected by Google AdMob",
      "privacy.ads.intro": "To show an ad, the app uses the Google Mobile Ads SDK, from Google AdMob. When an ad is requested or shown, Google may automatically collect and process the following data:",
      "privacy.ads.1": "your device's advertising identifier (Android advertising ID);",
      "privacy.ads.2": "your IP address and an approximate location derived from it;",
      "privacy.ads.3": "device and software information (model, Android version, language, carrier, screen size);",
      "privacy.ads.4": "information about interactions with ads (ad shown, watched to the end or not, click) and technical diagnostics and performance data.",
      "privacy.ads.body": "This data is used to show ads, measure their performance, prevent fraud and keep the service working. Depending on your choice (see below), ads may be personalized based on your interests, or non-personalized. The developer does not receive this individual data: they only see aggregated statistics and advertising revenue. The data is processed by Google under its own rules: <a href=\"https://policies.google.com/privacy\">policies.google.com/privacy</a> and <a href=\"https://policies.google.com/technologies/partner-sites\">how Google uses data from apps that use its services</a>.",
      "privacy.consent.title": "Your consent and choices",
      "privacy.consent.1": "<strong>European Economic Area, United Kingdom and Switzerland:</strong> on first launch, the app shows a consent form (Google's consent management platform) asking whether you accept the use of your data for advertising. You can decline or change your choice at any time from the game's options. Without consent, no personalized ads are shown.",
      "privacy.consent.2": "<strong>Advertising ID:</strong> you can reset or delete it in Android's settings (Settings &gt; Google &gt; Ads, or Settings &gt; Privacy &gt; Ads).",
      "privacy.consent.3": "<strong>Personalized ads:</strong> you can turn them off in your Google account's ad settings (<a href=\"https://myadcenter.google.com\">myadcenter.google.com</a>).",
      "privacy.consent.4": "Ads are optional: the game can be played without watching a single one.",
      "privacy.perms.title": "Permissions",
      "privacy.perms.body": "The app asks for permission to vibrate your device (haptic feedback), to access the Internet and the network state (needed to load ads), and to access the advertising ID (<code>AD_ID</code>). It does not access your contacts, photos, precise location, microphone or camera.",
      "privacy.stats.title": "Analytics and sharing",
      "privacy.stats.body": "Apart from Google AdMob, the app includes no analytics, tracking or crash-reporting tool, and shares no data with other third parties. The developer does not sell personal data.",
      "privacy.children.title": "Children",
      "privacy.children.body": "The app is not directed to children under 13 (or under 16 where local law requires it) and does not knowingly collect data about them. If you believe a child has used the app in a way that raises a concern, please contact us.",
      "privacy.rights.title": "Your rights",
      "privacy.rights.body": "Since the developer holds no personal data about you, there is nothing to access, correct or delete on their side. You keep control of your progress on your device and can erase it at any time (uninstalling, or the reset option in the game's settings). For data processed by Google, you can exercise your rights (access, deletion, objection) with Google, through the links above.",
      "privacy.changes.title": "Changes",
      "privacy.changes.body": "This page may be updated, for example if the services used change. The date of the last update is shown at the top.",
      "privacy.contact.title": "Contact",
      "privacy.contact.body": "For any question: <strong>hugoflandrinpro@gmail.com</strong>",
      "terms.meta.title": "Terms of use - LevelWeb Studio",
      "terms.title": "Last Wing – Terms of use",
      "terms.date": "Last updated: November 18, 2026",
      "terms.intro": "These terms govern your use of the mobile app <strong>Last Wing</strong> (package <code>fr.levelwebstudio.lastwing</code>), published by <strong>LevelWeb Studio</strong> (the \"publisher\"). By installing or using the app, you agree to these terms. If you do not agree, do not use the app.",
      "terms.short.title": "In short",
      "terms.short.1": "Last Wing is <strong>free</strong>. There are no real-money purchases in the app.",
      "terms.short.2": "There is <strong>no account</strong>: your progress stays on your device.",
      "terms.short.3": "You may watch <strong>rewarded video ads</strong> if you wish, in exchange for an in-game reward. It is always optional.",
      "terms.s1.title": "1. The publisher",
      "terms.s1.body": "Last Wing is published by <strong>LevelWeb Studio</strong> (Hugo Flandrin, sole proprietor, SIRET 992 113 183 00014). Contact: <strong>hugoflandrinpro@gmail.com</strong>.",
      "terms.s2.title": "2. Licence",
      "terms.s2.body1": "The publisher grants you a personal, non-exclusive, non-transferable and revocable licence to install and use the app on your devices, for your private, non-commercial use. The app and its content (code, graphics, sounds, music, texts, names, logos) remain the property of the publisher or of their respective owners, who have licensed them to the publisher. They are protected by intellectual property law.",
      "terms.s2.body2": "Unless the publisher authorises it in writing or the law expressly allows it, you must not: copy, modify, translate or redistribute the app; extract it, decompile it or recover its source code or resources; use it commercially.",
      "terms.s3.title": "3. Free app, coins and in-game items",
      "terms.s3.body1": "The app is free. <strong>Coins</strong> are earned by playing (and, if you wish, by watching a rewarded ad). They are used to unlock or upgrade in-game items such as skins. They have <strong>no real-world value</strong>: they cannot be bought with money, exchanged, sold or refunded.",
      "terms.s3.body2": "The publisher may rebalance the game, for example by adjusting costs, rewards, enemies or items, including what you have already unlocked, to improve the experience.",
      "terms.s4.title": "4. Rewarded ads",
      "terms.s4.body": "The app may offer rewarded video ads, provided by <strong>Google AdMob</strong>. Watching an ad is always <strong>optional</strong>: the game can be played without watching any. The reward is only granted if the ad is watched to the end. No ad may be available at a given time (no connection, no ad ready): the publisher does not guarantee their availability or frequency. The data processed to show ads is described in our <a href=\"../privacy/\">privacy policy</a>.",
      "terms.s5.title": "5. No account, progress on your device",
      "terms.s5.body": "The app asks for no account. Your progress (level, coins, skins, records, missions, settings) is saved on your device only. It is not backed up online: it is <strong>lost</strong> if you uninstall the app, clear its data or change device, and the publisher cannot restore it.",
      "terms.s6.title": "6. Expected behaviour",
      "terms.s6.body": "You agree to use the app in good faith. In particular, you must not: use software or methods that modify the game, cheat or automate actions; manipulate the app to obtain rewards without actually watching ads, or to distort how ads are shown or measured (for example artificial clicks or views); use the app in any way that breaks the law.",
      "terms.s7.title": "7. Health and reasonable use",
      "terms.s7.body": "The game includes animated visual effects, flashes and vibrations. If you are sensitive to such effects, play with care and stop playing if you feel discomfort, dizziness or unwell. Take regular breaks.",
      "terms.s8.title": "8. Age",
      "terms.s8.body": "The app is not intended for children under 13 (or under 16 where local law requires). If you are a minor, you confirm that you have your legal guardian's permission.",
      "terms.s9.title": "9. Availability, updates and end of service",
      "terms.s9.body": "The publisher may change the app, update it (the app may offer you an update through Google Play), change or remove features, or suspend or stop distributing it. You can stop using it at any time by uninstalling it.",
      "terms.s10.title": "10. Warranty and liability",
      "terms.s10.body": "The app is provided \"as is\", with no guarantee that it is error-free or always available. To the extent permitted by law, the publisher is not liable for indirect damages, or for the loss of progress or of data stored on your device. These terms do not limit the rights that the law gives you as a consumer and that cannot be waived, nor the publisher's liability where it cannot lawfully be excluded (for example in the case of gross negligence or wilful misconduct).",
      "terms.s11.title": "11. Personal data",
      "terms.s11.body": "How data is handled is described in our <a href=\"../privacy/\">privacy policy</a>, which is part of these terms.",
      "terms.s12.title": "12. Changes to these terms",
      "terms.s12.body": "The publisher may change these terms, for example if the app or the law changes. The date of the last update is shown at the top. If you keep using the app after a change, you accept the new terms. If you do not accept them, stop using the app.",
      "terms.s13.title": "13. Governing law and disputes",
      "terms.s13.body": "These terms are governed by <strong>French law</strong>. If you are a consumer, you keep the benefit of the mandatory consumer-protection provisions of your country of residence. Before taking any legal action, please contact us so we can look for an amicable solution.",
      "terms.s14.title": "14. Contact",
      "terms.s14.body": "For any question: <strong>hugoflandrinpro@gmail.com</strong>",
      "legal.meta.title": "Legal notice - LevelWeb Studio",
      "legal.title": "Legal notice",
      "legal.publisher.title": "Publisher",
      "legal.host.title": "Hosting",
      "legal.publisher.nameLabel": "Name",
      "legal.publisher.name": "Hugo Flandrin - LevelWeb Studio",
      "legal.publisher.statusLabel": "Legal status",
      "legal.publisher.status": "Sole proprietor (entrepreneur individuel)",
      "legal.publisher.siretLabel": "SIRET number",
      "legal.publisher.contactLabel": "Contact",
      "legal.host.nameLabel": "Host",
      "legal.host.name": "GitHub, Inc. (GitHub Pages)",
      "legal.host.addressLabel": "Address",
      "legal.host.address": "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA",
      "home.featured.playAgain": "Play again",
      "home.featured.closeGame": "Close",
      "home.featured.resultWin": "Victory!",
      "home.featured.resultLoss": "Defeat",
      "home.featured.resultScore": "Score:",
      "project.shmup.settingsAriaLabel": "Audio settings",
      "project.shmup.settingsTitle": "Audio settings",
      "project.shmup.musicLabel": "Music",
      "project.shmup.sfxLabel": "Sound effects",
      "project.shmup.muteMusicAriaLabel": "Mute music",
      "project.shmup.muteSfxAriaLabel": "Mute sound effects",
      "project.shmup.addPlayer": "Add a player",
      "project.shmup.removePlayer": "Remove player 2",
      "project.shmup.playersInfo": "About the 2-player mode",
    },
    fr: {
      "nav.lang": "EN",
      "nav.about": "À propos",
      "nav.services": "Services",
      "nav.menuToggle": "Ouvrir le menu de navigation",
      "studio.tagline": "Studio de jeux vidéo indépendant",
      "hero.eyebrow": "Notre premier jeu",
      "hero.lead": "Un shoot-'em-up vertical, nerveux et arcade. Survis à des vagues d'ennemis sans fin, ramasse des bonus et bats ton record - en solo, ou à deux en coopération sur PC.",
      "hero.playSolo": "Jouer dans le navigateur",
      "hero.playCue": "Cliquer ou toucher pour jouer",
      "platforms.title": "Où jouer",
      "platforms.web.name": "Web",
      "platforms.web.price": "Gratuit",
      "platforms.web.body": "Jouable instantanément dans ton navigateur, rien à installer.",
      "platforms.web.cta": "Jouer maintenant",
      "platforms.pc.name": "PC",
      "platforms.pc.price": "2,99 €",
      "platforms.pc.cta": "Voir sur itch.io",
      "platforms.pc.body": "Version complète sur itch.io.",
      "platforms.android.name": "Android",
      "platforms.android.price": "Gratuit, avec publicités",
      "platforms.android.body": "Version complète pour téléphone et tablette Android.",
      "platforms.android.cta": "Voir sur Google Play",
      "credits.title": "Crédits",
      "credits.music": "Toutes les musiques du jeu proviennent de Clement Panchout et de son pack <a href=\"https://clement-panchout.itch.io/yet-another-free-music-pack\" target=\"_blank\" rel=\"noopener noreferrer\">Yet Another Free Music Pack</a>.",
      "about.meta.title": "À propos - LevelWeb Studio",
      "about.title": "À propos du studio",
      "about.body1": "LevelWeb Studio est un studio de jeux vidéo indépendant créé par Hugo Flandrin.",
      "about.body2": "Last Wing est son premier jeu : un shoot-'em-up construit sur un moteur C++ maison, compilé en WebAssembly pour la version web.",
      "about.devTitle": "Les coulisses",
      "about.devBody": "Envie de savoir comment c'est fait ? Le détail technique se trouve dans le portfolio du développeur.",
      "about.devLink": "Détail technique de Last Wing",
      "about.portfolioLink": "Portfolio de Hugo Flandrin",
      "footer.about": "À propos",
      "footer.privacy": "Politique de confidentialité",
      "footer.terms": "Conditions d'utilisation",
      "footer.legal": "Mentions légales",
      "footer.dev": "Développé par Hugo Flandrin",
      "services.meta.title": "Services - LevelWeb Studio",
      "services.title": "Services freelance",
      "services.subtitle":
        "J'interviens en freelance sur des missions de développement web et de jeux vidéo, des applications web modernes aux systèmes de gameplay et prototypes techniques, avec une attention portée à l'utilité et à la maintenabilité.",
      "services.what.title": "Ce que je peux faire",
      "services.what.item1": "Développement web (front-end & back-end)",
      "services.what.item2":
        "Développement de jeux vidéo (gameplay / outils / prototypes)",
      "services.what.item3": "Amélioration et maintenance de projets existants",
      "services.profile.title": "Mon approche",
      "services.profile.body":
        "Développeur aussi à l'aise en web qu'en gameplay et engine, je travaille sur des projets web et jeu vidéo, de l'amélioration de produits existants à la création de fonctionnalités et de prototypes. J'adopte une approche concrète et rigoureuse, et je reste ouvert aux discussions pour construire une collaboration adaptée.",
      "services.experience.title": "Missions freelance passées",
      "services.exp1.title": "Maintenance de site - front-end, back-end & SQL",
      "services.exp1.body":
        "Première mission freelance : maintenance du site en production d'un client, avec des modifications front-end, back-end et SQL à chaque nouvelle demande de fonctionnalité ou correctif.",
      "services.exp2.title": "Refonte complète du site - ASP.NET Core",
      "services.exp2.body":
        "Le même client m'a ensuite confié une refonte complète du site sur une stack plus moderne (ASP.NET Core), en remplacement de l'implémentation existante (cette refonte a finalement été réalisée sous la forme d'un stage).",
      "services.rates.title": "Rémunération",
      "services.rates.body":
        "Négociable selon le périmètre, les délais et les contraintes du projet.",
      "services.cta.title": "Discutons",
      "services.cta.body":
        "J'aime vraiment découvrir de nouveaux projets et transformer de bonnes idées en résultats concrets. Si vous avez un projet en tête (création, améliorations, corrections de bugs ou prototype), envoyez-moi un message : je serai heureux d'en discuter avec vous et de trouver la meilleure façon de collaborer.",
      "services.cta.contactLink": "Aller au contact",
      "services.projectsLink": "Voir mes projets passés",
      "privacy.meta.title": "Politique de confidentialité - LevelWeb Studio",
      "privacy.title": "Last Wing – Politique de confidentialité",
      "privacy.date": "Dernière mise à jour : 4 novembre 2026",
      "privacy.intro": "Cette page décrit comment l'application mobile <strong>Last Wing</strong> (identifiant <code>fr.levelwebstudio.lastwing</code>), éditée par <strong>LevelWeb Studio</strong>, traite les données.",
      "privacy.short.title": "En bref",
      "privacy.short.1": "Last Wing ne demande ni compte, ni nom, ni adresse e-mail. Votre progression reste sur votre appareil.",
      "privacy.short.2": "Le développeur ne collecte aucune donnée personnelle et n'en reçoit aucune.",
      "privacy.short.3": "L'application affiche des <strong>publicités vidéo récompensées</strong> (que vous choisissez de regarder en échange d'une récompense dans le jeu). Elles sont fournies par <strong>Google AdMob</strong>, qui collecte et utilise certaines données de votre appareil, décrites ci-dessous.",
      "privacy.stored.title": "Données enregistrées sur votre appareil",
      "privacy.stored.body": "Pour fonctionner, le jeu garde sur votre appareil votre progression : niveau, pièces, skins débloqués et améliorés, records, missions, et options (langue, son, etc.). Ces données restent dans l'espace de stockage privé de l'application. Elles ne sont ni envoyées au développeur, ni partagées avec qui que ce soit, ni sauvegardées sur un service en ligne (la sauvegarde automatique d'Android est désactivée pour cette application). Elles sont supprimées si vous désinstallez l'application ou effacez ses données dans les réglages d'Android.",
      "privacy.ads.title": "Publicités et données collectées par Google AdMob",
      "privacy.ads.intro": "Pour afficher une publicité, l'application utilise le kit de développement (SDK) Google Mobile Ads, de Google AdMob. Lorsqu'une publicité est demandée ou affichée, Google peut collecter et traiter automatiquement les données suivantes :",
      "privacy.ads.1": "l'identifiant publicitaire de votre appareil (identifiant Android de publicité) ;",
      "privacy.ads.2": "votre adresse IP et une localisation approximative qui en est déduite ;",
      "privacy.ads.3": "des informations sur l'appareil et le logiciel (modèle, version d'Android, langue, opérateur, taille d'écran) ;",
      "privacy.ads.4": "des informations sur les interactions avec les publicités (publicité affichée, vue en entier ou non, clic) et des données techniques de diagnostic et de performance.",
      "privacy.ads.body": "Ces données servent à afficher des publicités, à mesurer leur performance, à lutter contre la fraude et à assurer le bon fonctionnement du service. Selon votre choix (voir ci-dessous), les publicités peuvent être personnalisées d'après vos centres d'intérêt, ou non personnalisées. Le développeur ne reçoit pas ces données individuelles : il ne voit que des statistiques globales et les revenus publicitaires. Les données sont traitées par Google selon ses propres règles : <a href=\"https://policies.google.com/privacy\">policies.google.com/privacy</a> et <a href=\"https://policies.google.com/technologies/partner-sites\">comment Google utilise les données des applications qui utilisent ses services</a>.",
      "privacy.consent.title": "Votre consentement et vos choix",
      "privacy.consent.1": "<strong>Espace économique européen, Royaume-Uni et Suisse :</strong> au premier lancement, l'application affiche un formulaire de consentement (plateforme de gestion du consentement de Google) qui vous demande si vous acceptez l'utilisation de vos données pour les publicités. Vous pouvez refuser ou modifier votre choix à tout moment depuis les options du jeu. Sans consentement, aucune publicité personnalisée n'est affichée.",
      "privacy.consent.2": "<strong>Identifiant publicitaire :</strong> vous pouvez le réinitialiser, ou le supprimer, dans les réglages d'Android (Paramètres &gt; Google &gt; Annonces, ou Paramètres &gt; Confidentialité &gt; Annonces).",
      "privacy.consent.3": "<strong>Publicités personnalisées :</strong> vous pouvez les désactiver dans les paramètres d'annonces de votre compte Google (<a href=\"https://myadcenter.google.com\">myadcenter.google.com</a>).",
      "privacy.consent.4": "Les publicités sont facultatives : le jeu reste jouable sans en regarder une seule.",
      "privacy.perms.title": "Autorisations",
      "privacy.perms.body": "L'application demande l'autorisation de faire vibrer l'appareil (retour tactile), d'accéder à Internet et à l'état du réseau (nécessaire pour charger les publicités), et d'accéder à l'identifiant publicitaire (<code>AD_ID</code>). Elle n'accède ni à vos contacts, ni à vos photos, ni à votre position précise, ni au micro, ni à l'appareil photo.",
      "privacy.stats.title": "Statistiques et partage",
      "privacy.stats.body": "Hormis Google AdMob, l'application n'intègre aucun outil de statistiques, de suivi ou de rapport de plantage, et ne partage aucune donnée avec d'autres tiers. Le développeur ne vend pas de données personnelles.",
      "privacy.children.title": "Enfants",
      "privacy.children.body": "L'application ne s'adresse pas aux enfants de moins de 13 ans (ou de moins de 16 ans lorsque la loi locale l'exige) et ne cherche pas à collecter sciemment de données les concernant. Si vous pensez qu'un enfant a utilisé l'application d'une manière qui pose problème, contactez-nous.",
      "privacy.rights.title": "Vos droits",
      "privacy.rights.body": "Le développeur ne détenant aucune donnée personnelle vous concernant, il n'y a rien à consulter, corriger ou supprimer de son côté. Vous gardez le contrôle de votre progression sur votre appareil, et pouvez l'effacer à tout moment (désinstallation, ou option de réinitialisation dans les options du jeu). Pour les données traitées par Google, vous pouvez exercer vos droits (accès, suppression, opposition) auprès de Google, via les liens ci-dessus.",
      "privacy.changes.title": "Modifications",
      "privacy.changes.body": "Cette page peut être mise à jour, par exemple si les services utilisés changent. La date de dernière mise à jour est indiquée en haut.",
      "privacy.contact.title": "Contact",
      "privacy.contact.body": "Pour toute question : <strong>hugoflandrinpro@gmail.com</strong>",
      "terms.meta.title": "Conditions d'utilisation - LevelWeb Studio",
      "terms.title": "Last Wing – Conditions d'utilisation",
      "terms.date": "Dernière mise à jour : 18 novembre 2026",
      "terms.intro": "Ces conditions encadrent l'utilisation de l'application mobile <strong>Last Wing</strong> (identifiant <code>fr.levelwebstudio.lastwing</code>), éditée par <strong>LevelWeb Studio</strong> (« l'éditeur »). En installant ou en utilisant l'application, vous acceptez ces conditions. Si vous ne les acceptez pas, n'utilisez pas l'application.",
      "terms.short.title": "En bref",
      "terms.short.1": "Last Wing est <strong>gratuit</strong>. Il n'y a aucun achat en argent réel dans l'application.",
      "terms.short.2": "Il n'y a <strong>pas de compte</strong> : votre progression reste sur votre appareil.",
      "terms.short.3": "Vous pouvez regarder des <strong>publicités vidéo récompensées</strong> si vous le souhaitez, en échange d'une récompense dans le jeu. C'est toujours facultatif.",
      "terms.s1.title": "1. L'éditeur",
      "terms.s1.body": "Last Wing est édité par <strong>LevelWeb Studio</strong> (Hugo Flandrin, entrepreneur individuel, SIRET 992 113 183 00014). Contact : <strong>hugoflandrinpro@gmail.com</strong>.",
      "terms.s2.title": "2. Licence d'utilisation",
      "terms.s2.body1": "L'éditeur vous accorde une licence personnelle, non exclusive, non transférable et révocable pour installer et utiliser l'application sur vos appareils, pour votre usage privé et non commercial. L'application et son contenu (code, graphismes, sons, musiques, textes, noms, logos) restent la propriété de l'éditeur ou de leurs titulaires respectifs, qui les ont concédés à l'éditeur. Ils sont protégés par le droit de la propriété intellectuelle.",
      "terms.s2.body2": "Il est interdit, sauf autorisation écrite de l'éditeur ou si la loi l'autorise expressément, de : copier, modifier, traduire ou redistribuer l'application ; l'extraire, la décompiler ou en retrouver le code source ou les ressources ; en faire un usage commercial.",
      "terms.s3.title": "3. Gratuité, pièces et objets du jeu",
      "terms.s3.body1": "L'application est gratuite. Les <strong>pièces</strong> se gagnent en jouant (et, si vous le souhaitez, en regardant une publicité récompensée). Elles servent à débloquer ou à améliorer des éléments du jeu, comme des skins. Elles n'ont <strong>aucune valeur réelle</strong> : elles ne peuvent être ni achetées avec de l'argent, ni échangées, ni vendues, ni remboursées.",
      "terms.s3.body2": "L'éditeur peut équilibrer le jeu, par exemple en ajustant les coûts, les récompenses, les ennemis ou les objets, y compris sur ce que vous avez déjà débloqué, afin d'améliorer l'expérience.",
      "terms.s4.title": "4. Publicités récompensées",
      "terms.s4.body": "L'application peut proposer des publicités vidéo récompensées, fournies par <strong>Google AdMob</strong>. Regarder une publicité est toujours <strong>facultatif</strong> : le jeu reste jouable sans en regarder une seule. La récompense n'est accordée que si la publicité est regardée jusqu'au bout. Il peut arriver qu'aucune publicité ne soit disponible (pas de connexion, pas de publicité prête) : l'éditeur ne garantit ni leur disponibilité ni leur fréquence. Les données traitées pour afficher les publicités sont décrites dans nos <a href=\"../privacy/\">règles de confidentialité</a>.",
      "terms.s5.title": "5. Pas de compte, progression sur l'appareil",
      "terms.s5.body": "L'application ne demande aucun compte. Votre progression (niveau, pièces, skins, records, missions, options) est enregistrée uniquement sur votre appareil. Elle n'est pas sauvegardée en ligne : elle est <strong>perdue</strong> si vous désinstallez l'application, effacez ses données ou changez d'appareil, et l'éditeur ne peut pas la restaurer.",
      "terms.s6.title": "6. Comportement attendu",
      "terms.s6.body": "Vous vous engagez à utiliser l'application de bonne foi. Sont notamment interdits : l'usage de logiciels ou de procédés qui modifient le jeu, trichent ou automatisent les actions ; toute manipulation visant à obtenir des récompenses sans regarder réellement les publicités, ou à fausser leur affichage ou leur mesure (clics ou affichages artificiels, par exemple) ; tout usage contraire à la loi.",
      "terms.s7.title": "7. Santé et usage raisonnable",
      "terms.s7.body": "Le jeu comporte des effets visuels animés, des flashs et des vibrations. Si vous êtes sensible à ce type d'effets, jouez avec prudence et cessez de jouer en cas de gêne, de vertige ou de malaise. Faites des pauses régulières.",
      "terms.s8.title": "8. Âge",
      "terms.s8.body": "L'application ne s'adresse pas aux enfants de moins de 13 ans (ou de moins de 16 ans lorsque la loi locale l'exige). Si vous êtes mineur, vous confirmez avoir l'accord de votre représentant légal.",
      "terms.s9.title": "9. Disponibilité, mises à jour et fin du service",
      "terms.s9.body": "L'éditeur peut faire évoluer l'application, la mettre à jour (l'application peut vous proposer une mise à jour via Google Play), en modifier ou en retirer des fonctionnalités, ou en suspendre ou en arrêter la distribution. Vous pouvez cesser de l'utiliser à tout moment en la désinstallant.",
      "terms.s10.title": "10. Garantie et responsabilité",
      "terms.s10.body": "L'application est fournie « en l'état », sans garantie d'être exempte d'erreurs ou disponible en permanence. Dans la limite permise par la loi, l'éditeur n'est pas responsable des dommages indirects, ni de la perte de la progression ou des données enregistrées sur votre appareil. Ces conditions ne limitent pas les droits que la loi vous reconnaît en tant que consommateur et auxquels il ne peut pas être dérogé, ni la responsabilité de l'éditeur lorsqu'elle ne peut pas être exclue légalement (par exemple en cas de faute lourde ou de dol).",
      "terms.s11.title": "11. Données personnelles",
      "terms.s11.body": "Le traitement des données est décrit dans nos <a href=\"../privacy/\">règles de confidentialité</a>, qui font partie de ces conditions.",
      "terms.s12.title": "12. Modifications des conditions",
      "terms.s12.body": "L'éditeur peut modifier ces conditions, par exemple si l'application ou la loi évoluent. La date de dernière mise à jour est indiquée en haut. Si vous continuez à utiliser l'application après une modification, vous acceptez les nouvelles conditions. Si vous ne les acceptez pas, cessez d'utiliser l'application.",
      "terms.s13.title": "13. Droit applicable et litiges",
      "terms.s13.body": "Ces conditions sont régies par le <strong>droit français</strong>. Si vous êtes consommateur, vous conservez le bénéfice des dispositions impératives de protection du consommateur de votre pays de résidence. Avant toute action en justice, nous vous invitons à nous contacter pour trouver une solution amiable.",
      "terms.s14.title": "14. Contact",
      "terms.s14.body": "Pour toute question : <strong>hugoflandrinpro@gmail.com</strong>",
      "legal.meta.title": "Mentions légales - LevelWeb Studio",
      "legal.title": "Mentions légales",
      "legal.publisher.title": "Éditeur",
      "legal.host.title": "Hébergement",
      "legal.publisher.nameLabel": "Nom",
      "legal.publisher.name": "Hugo Flandrin - LevelWeb Studio",
      "legal.publisher.statusLabel": "Statut juridique",
      "legal.publisher.status": "Entrepreneur individuel",
      "legal.publisher.siretLabel": "Numéro SIRET",
      "legal.publisher.contactLabel": "Contact",
      "legal.host.nameLabel": "Hébergeur",
      "legal.host.name": "GitHub, Inc. (GitHub Pages)",
      "legal.host.addressLabel": "Adresse",
      "legal.host.address": "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis",
      "home.featured.playAgain": "Rejouer",
      "home.featured.closeGame": "Fermer",
      "home.featured.resultWin": "Victoire !",
      "home.featured.resultLoss": "Défaite",
      "home.featured.resultScore": "Score :",
      "project.shmup.settingsAriaLabel": "Réglages audio",
      "project.shmup.settingsTitle": "Réglages audio",
      "project.shmup.musicLabel": "Musique",
      "project.shmup.sfxLabel": "Effets sonores",
      "project.shmup.muteMusicAriaLabel": "Couper la musique",
      "project.shmup.muteSfxAriaLabel": "Couper les effets sonores",
      "project.shmup.addPlayer": "Ajouter un joueur",
      "project.shmup.removePlayer": "Retirer le joueur 2",
      "project.shmup.playersInfo": "À propos du mode 2 joueurs",
    },
  };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
    return "fr";
  }

  function setLang(lang) {
    const next = SUPPORTED.includes(lang) ? lang : "fr";
    localStorage.setItem(STORAGE_KEY, next);
    apply(next);
  }

  function t(key) {
    const lang = getLang();
    return dict[lang]?.[key] ?? dict.en[key] ?? key;
  }

  function apply(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      el.textContent = dict[lang]?.[key] ?? dict.en[key] ?? el.textContent;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!key) return;
      el.innerHTML = dict[lang]?.[key] ?? dict.en[key] ?? el.innerHTML;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!key) return;
      el.setAttribute(
        "placeholder",
        dict[lang]?.[key] ?? dict.en[key] ?? el.getAttribute("placeholder") ?? ""
      );
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria-label");
      if (!key) return;
      el.setAttribute(
        "aria-label",
        dict[lang]?.[key] ?? dict.en[key] ?? el.getAttribute("aria-label") ?? ""
      );
    });

    // Google Play link(s): the store page follows the visitor's language.
    document.querySelectorAll("a[data-store-hl]").forEach((el) => {
      if (!el.dataset.storeBase) el.dataset.storeBase = el.getAttribute("href");
      el.setAttribute("href", el.dataset.storeBase + "&hl=" + lang);
    });

    const toggle = document.querySelector("[data-lang-toggle]");
    if (toggle) toggle.textContent = dict[lang]["nav.lang"];
  }

  function init() {
    apply(getLang());

    const toggle = document.querySelector("[data-lang-toggle]");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = getLang();
        setLang(current === "en" ? "fr" : "en");
      });
    }
  }

  window.__i18n = { getLang, setLang, t, apply };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
