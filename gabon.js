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
window.PORTAL_EXTRA={GOV,PROVINCES,links:{}};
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

// Masques : dessins stylisés d'évocation (pas des reproductions). Une vraie photo peut les remplacer dans l'administration.
(function(){
const W='#f3ead7',K='#1d1410',R='#a93a22',O='#c98a2e',B='#6b3f22';
const svg=body=>`<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const eyes=(y,dx=26,c=K)=>`<path d="M${100-dx-15} ${y}q15-12 30 0q-15 8-30 0zM${100+dx-15} ${y}q15-12 30 0q-15 8-30 0z" fill="${c}"/>`;
const lips=(y,c=R)=>`<path d="M84 ${y}q8-9 16-3q8-6 16 3q-16 14-32 0z" fill="${c}"/>`;
const raffia=(y=200)=>Array.from({length:17},(_,i)=>`<path d="M${36+i*8} ${y}q${(i-8)*1.5} 25 ${(i-8)*3} 52" stroke="${i%2?'#d8b46a':'#a9843f'}" stroke-width="4" fill="none"/>`).join('');
const face=(d,fill)=>`<path d="${d}" fill="${fill}" stroke="${B}" stroke-width="5"/>`;
const oval='M100 40C150 40 164 90 156 138C148 190 122 222 100 222S52 190 44 138C36 90 50 40 100 40z';
const small=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s}) translate(-100 -130)">${face(oval,W)}${eyes(125)}<path d="M100 130v30" stroke="${B}" stroke-width="4"/>${lips(182)}</g>`;
const M={
 'Estuaire':['Ngon’ Tang','Fang',svg(small(45,128,.5)+small(155,128,.5)+small(100,120,.95)+`<path d="M62 62q38-40 76 0" stroke="${K}" stroke-width="14" fill="none"/>`)],
 'Haut-Ogooué':['Kidumu','Téké',svg(`<circle cx="100" cy="130" r="88" fill="${W}" stroke="${B}" stroke-width="7"/><path d="M14 130h172" stroke="${K}" stroke-width="9"/><path d="M38 100q62-62 124 0M55 110q45-42 90 0" stroke="${R}" stroke-width="10" fill="none"/><path d="M38 160q62 62 124 0M55 150q45 42 90 0" stroke="${K}" stroke-width="10" fill="none"/>${eyes(130,34,K)}<path d="M92 66l8-18 8 18-8 36z" fill="${O}"/><circle cx="55" cy="178" r="7" fill="${R}"/><circle cx="145" cy="178" r="7" fill="${R}"/>`)],
 'Moyen-Ogooué':['Okukwé','Galoa (Myènè)',svg(raffia()+face(oval,W)+`<path d="M62 56h76l-38 52z" fill="${K}"/><path d="M70 212h60l-30-34z" fill="${O}"/>${eyes(130)}<path d="M100 120v42" stroke="${B}" stroke-width="4"/>${lips(178,K)}`)],
 'Ngounié':['Oso','Tsogho',svg(`<path d="M40 100q60-105 120 0l14 80q-20-20-22-50H48q-2 30-22 50z" fill="#2b221d"/>`+face(oval,W)+eyes(122)+`<path d="M100 92v62l-9 6h18" stroke="${B}" stroke-width="4" fill="none"/>${lips(186)}`+[66,78,90,100,110,122,134].map((x,i)=>`<circle cx="${x}" cy="${70-Math.sin(i/6*Math.PI)*12}" r="4.5" fill="${R}"/>`).join(''))],
 'Nyanga':['Mukudji','Punu',svg(`<path d="M100 6c34 0 40 30 28 46c40 6 52 50 46 92q-4 40-24 52q10-60-10-90H60q-20 30-10 90q-20-12-24-52c-6-42 6-86 46-92C60 36 66 6 100 6z" fill="${K}"/>`+face('M100 62c38 0 52 34 46 72c-6 44-28 74-46 74s-40-30-46-74c-6-38 8-72 46-72z',W)+`<path d="M58 128q18-14 34 0M108 128q16-14 34 0" stroke="${K}" stroke-width="4" fill="none"/>${eyes(136,24)}${lips(180)}`+[[100,96],[90,105],[110,105],[100,114],[100,105]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="${R}"/>`).join(''))],
 'Ogooué-Ivindo':['Emboli','Kota',svg(face('M100 24C156 24 170 92 150 150L126 232H74L50 150C30 92 44 24 100 24z',W)+`<path d="M100 26v92" stroke="${R}" stroke-width="16"/><circle cx="72" cy="112" r="24" fill="${K}"/><circle cx="128" cy="112" r="24" fill="${K}"/><circle cx="72" cy="112" r="8" fill="${W}"/><circle cx="128" cy="112" r="8" fill="${W}"/><path d="M100 120l-12 48h24z" fill="${O}"/>${lips(196)}`+[[70,62],[130,62],[62,82],[140,84],[78,48],[122,46],[66,158],[134,158],[76,186],[124,186],[88,216],[112,216]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="5" fill="${i%3?K:R}"/>`).join(''))],
 'Ogooué-Lolo':['Mukuyi','Nzébi',svg(raffia(205)+face(oval,W)+`<path d="M52 82q48-62 96 0q-48-22-96 0z" fill="${K}"/><path d="M60 100q20-18 36 2M104 102q16-20 36-2" stroke="${R}" stroke-width="6" fill="none"/>${eyes(122)}<path d="M100 112v44" stroke="${B}" stroke-width="5"/><path d="M58 150l20 12M142 150l-20 12" stroke="${R}" stroke-width="5"/>${lips(184,K)}`)],
 'Ogooué-Maritime':['Okukwé','Orungu et Nkomi (Myènè)',svg(raffia()+`<path d="M46 90q54-100 108 0z" fill="${K}"/>`+face(oval,W)+`<path d="M70 66l30 36 30-36z" fill="${R}"/><path d="M78 208l22-30 22 30z" fill="${K}"/>${eyes(128)}${lips(168)}`)],
 'Woleu-Ntem':['Ngil','Fang',svg(face('M100 8C142 8 160 48 150 86C140 124 134 170 122 222Q100 256 78 222C66 170 60 124 50 86C40 48 58 8 100 8z',W)+`<path d="M58 90q22-26 42 0q20-26 42 0M100 90v96" stroke="${B}" stroke-width="6" fill="none"/>${eyes(104,22)}<path d="M82 212q18-10 36 0" stroke="${K}" stroke-width="6" fill="none"/><path d="M100 14v58" stroke="${O}" stroke-width="5" stroke-dasharray="3 9"/>`)]
};
window.PORTAL_MASKS=M;
window.PORTAL_EXTRA.PROVINCES.forEach(p=>{p.maskName=M[p.name][0]+' • '+M[p.name][1];p.maskImage=''});
})();
