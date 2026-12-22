(function(){
    const SECTORS = [
      { id: 'energie', label: 'Énergie', title: 'Hydroélectricité & Gaz Industriel', desc: 'Développement des barrages et plan décennal du gaz pour sécuriser l’énergie domestique et l’exportation régionale.', img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80' },
      { id: 'bois', label: 'Bois & Forêt', title: 'Deuxième Transformation & Carbone', desc: 'Valorisation durable des essences tropicales certifiées et crédits carbone souverains.', img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80' },
      { id: 'mines', label: 'Mines', title: 'Manganèse, Fer & Métallurgie', desc: 'Raffinage local, infrastructures ferroviaires et chaînes de valeur industrielles.', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80' },
      { id: 'agro', label: 'Agro-industrie', title: 'Souveraineté Alimentaire', desc: 'Pôles agricoles intégrés, huile de palme durable, cacao et transformation locale.', img: 'https://images.unsplash.com/photo-1500937359358-90b15e346280?auto=format&fit=crop&w=900&q=80' },
      { id: 'tourisme', label: 'Tourisme & Tech', title: 'Écotourisme & Numérique', desc: 'Parcs nationaux, connectivité fibre et services numériques souverains.', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80' },
    ];
    const CONTENT = {
      'woleu-ntem': { tag: 'Territoires', date: 'Décembre 2026', title: 'Woleu-Ntem : agriculture, industrie, routes et « Noël Ensemble »', summary: 'Déplacement officiel consacré au désenclavement routier, à l’appui aux filières agricoles locales et au soutien aux familles.' },
      'oyem': { tag: 'Économie & Gaz', date: '15–21 Décembre 2026', title: 'Grand Minkong et plan décennal du gaz pour l’industrie', summary: 'Priorité donnée à l’approvisionnement énergétique durable, à la structuration industrielle et à l’emploi local.' },
      'cm-dec': { tag: 'Institution', date: '15 Décembre 2026', title: 'Conseil des ministres : transports nautiques et réformes', summary: 'Adoption de mesures de modernisation des liaisons maritimes et fluviales ainsi que de textes d’organisation publique.' },
    };
    const VIDEOS = {
      'v-hero': { cat: 'Allocution • Vedette', title: 'Cap sur la transformation locale et l’emploi 2027', duration: '14:28', poster: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80' },
      'v-nkok': { cat: 'Industrie', title: 'Immersion dans la Zone Économique de Nkok', duration: '04:15', poster: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80' },
      'v-diplomatie': { cat: 'Diplomatie', title: 'Forum international sur la biodiversité', duration: '06:42', poster: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80' },
      'v-route': { cat: 'Travaux', title: 'Avancement des axes routiers nationaux', duration: '03:50', poster: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1400&q=80' },
    };
    const ARCHIVES = [
      { date: '15 Déc. 2026', ref: 'CM-2026-12', type: 'Conseil des ministres', title: 'Communiqué du Conseil des ministres — Transports nautiques & réformes' },
      { date: '12 Déc. 2026', ref: 'DSC-2026-09', type: 'Discours', title: 'Adresse sur la souveraineté alimentaire et la transformation locale' },
      { date: '04 Déc. 2026', ref: 'DCR-2026-418', type: 'Décret', title: 'Décret portant création du guichet d’accompagnement des investisseurs' },
    ];
    const MINISTRIES = [
      {
        id: 'communication',
        name: 'Ministère de la Communication',
        pole: 'Souveraineté numérique & Médias',
        accent: 'gabon-green',
        fbPage: 'facebook.com/MinComGabon',
        fbHandle: '@MinComGabon',
        summary: 'Coordination de la parole publique, modernisation des médias d’État et standardisation des portails `.ga`.',
        activities: [
          { date: 'Déc. 2026', title: 'Déploiement de la charte numérique unifiée des administrations', status: 'En cours' },
          { date: '18 Déc. 2026', title: 'Point presse conjoint sur la couverture de la tournée Woleu-Ntem', status: 'Publié' },
        ],
        fbPosts: [
          { time: 'Il y a 18 min', text: 'Direct : lancement des ateliers de modernisation des portails publics `.ga`.', likes: '412', comments: '38' },
        ],
        texts: ['CM-2026-12', 'DSC-2026-09'],
      },
      {
        id: 'economie',
        name: 'Ministère de l’Économie et des Finances',
        pole: 'Budget, Fiscalité & Attractivité',
        accent: 'gabon-blue',
        fbPage: 'facebook.com/MinecoFinGabon',
        fbHandle: '@MinecoFinGabon',
        summary: 'Pilotage de la feuille de route budgétaire 2026–2027, transparence des finances publiques et partenariats.',
        activities: [
          { date: '19 Déc. 2026', title: 'Présentation des dispositifs d’appui aux PME agro-industrielles', status: 'Publié' },
        ],
        fbPosts: [
          { time: 'Il y a 2 h', text: 'Note d’information : calendrier de suivi des investissements publics 2026–2027.', likes: '680', comments: '51' },
        ],
        texts: ['DCR-2026-418', 'CM-2026-12'],
      },
      {
        id: 'energie',
        name: 'Ministère de l’Énergie et des Ressources Hydrauliques',
        pole: 'Transition énergétique & Gaz',
        accent: 'gabon-gold',
        fbPage: 'facebook.com/EnergieGabonOfficiel',
        fbHandle: '@EnergieGabonOfficiel',
        summary: 'Sécurisation de l’alimentation électrique, plan décennal du gaz industriel et extensions hydroélectriques.',
        activities: [
          { date: '20 Déc. 2026', title: 'Coordination du plan décennal du gaz pour les zones industrielles', status: 'Prioritaire' },
        ],
        fbPosts: [
          { time: 'Il y a 4 h', text: 'Point technique : renforcement des postes sources dans le Grand Libreville.', likes: '530', comments: '67' },
        ],
        texts: ['DSC-2026-09'],
      },
      {
        id: 'agriculture',
        name: 'Ministère de l’Agriculture et de la Souveraineté Alimentaire',
        pole: 'Terroirs & Transformation',
        accent: 'gabon-green',
        fbPage: 'facebook.com/AgriGabonOfficiel',
        fbHandle: '@AgriGabonOfficiel',
        summary: 'Structuration des bassins de production et sécurisation des filières vivrières.',
        activities: [
          { date: '21 Déc. 2026', title: 'Accompagnement des coopératives du Woleu-Ntem et du Grand Minkong', status: 'Publié' },
        ],
        fbPosts: [
          { time: 'Il y a 5 h', text: 'Coopératives d’Oyem : remise d’équipements de transformation.', likes: '910', comments: '72' },
        ],
        texts: ['DSC-2026-09'],
      },
    ];
    const PUB_ALERTS = [
      { id: 'cm-dec', short: 'Conseil des ministres', tag: 'Communiqué officiel', title: 'Conseil des ministres : transports nautiques et réformes' },
      { id: 'woleu-ntem', short: 'Tournée Woleu-Ntem', tag: 'Territoires', title: 'Woleu-Ntem : agriculture, industrie, routes et « Noël Ensemble »' },
      { id: 'oyem', short: 'Plan gaz & Grand Minkong', tag: 'Économie & Gaz', title: 'Grand Minkong et plan décennal du gaz pour l’industrie' },
    ];
window.PORTAL_SEED = {SECTORS,CONTENT,VIDEOS,ARCHIVES,MINISTRIES,PUB_ALERTS};

})();