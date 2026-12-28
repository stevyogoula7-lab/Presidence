// Données de « Le Gabon à distance » et de l'annuaire du gouvernement (modifiables dans admin.html).
// Gouvernement : liste du 11 octobre 2026, à vérifier après chaque remaniement.
(function(){
const g=(rank,name,holder)=>({rank,name,holder,photo:'',login:'',url:''});
const M='Ministre', E='Ministre d’État', D='Ministre délégué';
const GOV=[
 g('Vice-président du gouvernement','Vice-présidence du gouvernement','Hermann Immongault'),
 g(E,'Défense nationale','Brigitte Onkanowa'),
 g(E,'Transports, Marine marchande et Logistique','Ulrich Manfoumbi Manfoumbi'),
 g(M,'Affaires étrangères, Coopération, Intégration et Gabonais de l’étranger','Marie-Edith Tassyla-ye-Doumbeneny'),
 g(M,'Intérieur, Sécurité et Décentralisation','Edgard Moukoumbi'),
 g(M,'Justice, Garde des Sceaux et Droits humains','Augustin Emane'),
 g(M,'Économie, Finances, Dette et Participations, Lutte contre la vie chère','Thierry Minko'),
 g(M,'Éducation nationale et Instruction civique','Jacqueline Ilogue-Bignoumba'),
 g(M,'Enseignement supérieur et Recherche scientifique','Charles Edgard Mombo'),
 g(M,'Enseignement technique, Formation et Perfectionnement professionnel','Marcelle Ibinga-Itsitsa'),
 g(M,'Santé','Elsa Ayo-Bivigou'),
 g(M,'Accès universel à l’eau et à l’énergie','Olivier Mouckocko'),
 g(M,'Logement, Habitat, Urbanisme et Cadastre','Mays Mouissi'),
 g(M,'Travaux publics et Construction','Lambert Mouvinde Millot'),
 g(M,'Planification et Prospective','Louise Pierrette Mvono'),
 g(M,'Réforme et Relations avec les institutions','Aimé Martial Massamba'),
 g(M,'Fonction publique et Renforcement des capacités','Laurence Ndong'),
 g(M,'Travail, Plein emploi et Dialogue social','Adrien Nguema Mba'),
 g(M,'Commerce, Industrie et Transformation, porte-parole du gouvernement','Emmanuel Eyeghe Nze'),
 g(M,'Pétrole et Gaz','Clotaire Kondja'),
 g(M,'Mines et Ressources géologiques','Sosthène Nguema Nguema'),
 g(M,'Eaux et Forêts, conflit homme-faune','Maurice Ntossui Allogho'),
 g(M,'Environnement et Climat','Stephen Olouna Mouba'),
 g(M,'Agriculture, Élevage et Développement','Pacôme Kossy'),
 g(M,'Pêche, Mer et Économie bleue','Georges Christian Waza'),
 g(M,'PME-PMI et Entrepreneuriat','Zenaba Gninga Chaning'),
 g(M,'Économie numérique, Digitalisation, Innovation et Nouvelles technologies','Mark-Alexandre Doumba'),
 g(M,'Communication et Médias','Germain Biahodjow'),
 g(M,'Affaires sociales, Famille et Protection de l’enfance','Raïssa Nana-Ghogho'),
 g(M,'Jeunesse, Sports, Rayonnement culturel et Arts, Vie associative','Paul Ulrich Kessany'),
 g(M,'Tourisme durable et Artisanat','Axel Jesson Ayenoue'),
 g(D,'Ministre délégué à l’Économie, Lutte contre la vie chère','Marc Abeghe'),
 g(D,'Ministre délégué à l’Intérieur','Malcom Emery Djenno Ngomanda')
];
const p=(name,city,desc,see)=>({name,city,desc,see,image:'',url:''});
const PROVINCES=[
 p('Estuaire','Libreville','La capitale face à l’océan : le bord de mer, les marchés animés et, tout près, la presqu’île de la Pointe-Denis.','Bord de mer • Pointe-Denis • Parc d’Akanda'),
 p('Haut-Ogooué','Franceville','Plateaux, savanes et vallées au sud-est, pays du manganèse de Moanda.','Plateaux Batéké • Moanda • Lékoni'),
 p('Moyen-Ogooué','Lambaréné','La ville-île sur l’Ogooué, ses lacs et la mémoire du docteur Schweitzer.','Hôpital Schweitzer • Lacs • Pirogue sur l’Ogooué'),
 p('Ngounié','Mouila','Terre de traditions, de savanes et de lacs, réputée pour ses masques.','Lac Bleu • Masques traditionnels • Monts Chaillu'),
 p('Nyanga','Tchibanga','Au sud, des savanes ouvertes qui descendent jusqu’à l’Atlantique.','Mayumba • Plages • Savanes'),
 p('Ogooué-Ivindo','Makokou','La grande forêt équatoriale, ses chutes et sa biodiversité exceptionnelle.','Parc de l’Ivindo • Chutes de Kongou • Lopé-Okanda'),
 p('Ogooué-Lolo','Koulamoutou','Collines boisées et rivières au cœur du pays.','Forêts • Rivières • Lastoursville'),
 p('Ogooué-Maritime','Port-Gentil','La capitale économique, entre pétrole, lagunes et nature sauvage.','Parc de Loango • Lagune Fernan-Vaz • Port-Gentil'),
 p('Woleu-Ntem','Oyem','Le nord agricole : cacao, hévéa et carrefour avec le Cameroun et la Guinée équatoriale.','Oyem • Bitam • Plantations')
];
const x=(icon,title,desc,button)=>({icon,title,desc,button,url:''});
const EXPERIENCES=[
 x('🌍','Visite virtuelle','Parcourez Libreville, les parcs nationaux et les sites emblématiques en images et à 360°.','Commencer la visite'),
 x('📺','Télévision en direct','Suivez les chaînes gabonaises comme à la maison.','Regarder'),
 x('📻','Radio en direct','Les voix, l’actualité et la musique du pays en continu.','Écouter'),
 x('🥁','Culture & musique','Danses, masques, contes et artistes d’hier et d’aujourd’hui.','Découvrir'),
 x('🍲','Saveurs du pays','Poulet nyembwé, feuilles de manioc, poisson braisé : les recettes qui rappellent la maison.','Voir les recettes'),
 x('🛂','Démarches à distance','Passeport, état civil, carte consulaire et ambassades pour les Gabonais de l’étranger.','Accéder aux services'),
 x('🤝','Diaspora & familles','Associations, évènements et entraide près de chez vous.','Rejoindre'),
 x('💼','Investir depuis l’étranger','Créer une entreprise ou soutenir un projet au pays.','Se renseigner')
];
window.PORTAL_EXTRA={GOV,PROVINCES,EXPERIENCES,links:{}};
window.PORTAL_EXTRA.texts={};
// Textes du site modifiables dans l'administration : [clé, libellé, sélecteur]. Vide = texte d'origine.
window.PORTAL_TEXTS=[
 ['banner','Bannière : titre','.palace-photo ~ div .font-display'],
 ['heroText','Accueil : texte de présentation','#accueil h1 ~ p'],
 ['president','Nom sous le portrait','.portrait-wrap .font-serif'],
 ['newsTitle','Actualités : titre','#actualites h2'],
 ['gabonTitle','Gabon à distance : titre','#gabon h2'],
 ['gabonText','Gabon à distance : présentation','#gabon h2 + p'],
 ['govTitle','Gouvernement : titre','#gouvernement h2'],
 ['govText','Gouvernement : présentation','#gouvernement h2 + p'],
 ['minTitle','Ministres : titre','#ministeres h2'],
 ['investTitle','Investir : titre','#investir h2'],
 ['videoTitle','WebTV : titre','#videos h2'],
 ['textsTitle','Textes officiels : titre','#textes h2']
];
window.PORTAL_TABS=[['accueil','Accueil'],['actualites','Actualités'],['gabon','Gabon à distance'],['gouvernement','Gouvernement'],['ministeres','Ministres'],['investir','Investir'],['videos','WebTV'],['textes','Textes'],['ecrire','Contact']];
})();
