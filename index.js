"use strict";
// Language is scoped to each request, including delayed game updates.
const psgLanguage = new (require('node:async_hooks').AsyncLocalStorage)();
const psgEnglish = {
 'La tournée du Père Noël':'Santa’s Route','Les cadeaux jumeaux':'Matching Gifts','Pénaltys de Noël':'Christmas Penalties','Le mystère sous la neige':'Mystery Under the Snow','La compo gelée':'The Frozen Line-up','La hotte des souvenirs':'A Bag of Memories','Le vestiaire du Père Noël':'Santa’s Dressing Room',
 'Guider le ballon jusqu’au cadeau sur un terrain quadrillé, en évitant les obstacles.':'Guide the ball to the gift across the grid, avoiding obstacles.',
 'Un jeu de memory : retourner les cadeaux et retrouver les paires de joueurs et joueuses.':'Flip the gifts and find matching pairs of PSG players.',
 'Choisir où tirer ou plonger pour marquer et arrêter des pénaltys. Le jeu ouvre pendant 24 heures.':'Choose where to shoot. Score as many penalties as possible before today’s challenge closes.',
 'Reconnaître un élément emblématique du club sur une image qui se dévoile progressivement.':'Identify a landmark connected to the club as the picture is gradually revealed.',
 'Retrouver les paires dans une nouvelle grille consacrée au handball parisien.':'Find the matching pairs on a new PSG Handball board.',
 'Observer une composition, puis retrouver les noms qui ont disparu.':'Study the line-up, then fill in the missing player names.',
 'Une nouvelle grille de memory avec des maillots historiques du club.':'A new memory board featuring historic PSG shirts.',
 'Nouvelle session de pénaltys : choisir ses tirs et ses plongeons pour obtenir le meilleur score.':'A new penalty shootout: choose your shots and aim for the best score.',
 'Atteindre le cadeau sur un nouveau parcours, avec davantage d’obstacles.':'Reach the gift on a new route with more obstacles.',
 'Remettre dans l’ordre chronologique plusieurs moments marquants de l’histoire du PSG.':'Put key moments from PSG history in chronological order.',
 'Trouver le chemin jusqu’au cadeau avec le moins de déplacements possible.':'Reach the gift in as few moves as possible.',
 'Une nouvelle série de pénaltys à jouer pendant 24 heures, avec des points pour les buts et les arrêts.':'A new penalty shootout. Score goals to earn points before today’s challenge closes.',
 'Mémoriser une composition de l’équipe féminine, puis retrouver les noms manquants.':'Memorize a women’s team line-up, then fill in the missing names.',
 'Reconnaître des maillots du club à partir de détails : col, manche ou motif.':'Identify the season of PSG home shirts from real photographs.',
 'Trouve le cadeau dans le labyrinthe. Les déplacements sont limités : repère ton chemin avant de partir.':'Find the gift in the maze. Moves are limited, so plan your route first.',
 'Retrouve les huit paires. Moins de tours, plus de points.':'Find all eight pairs. Fewer turns earn more points.',
 'Cinq tirs, trois côtés. Le gardien a déjà choisi où plonger. Un but = 200 points.':'Five shots, three directions. The goalkeeper has already chosen where to dive. One goal = 200 points.',
 'Mémorise les onze joueurs pendant dix secondes, puis saisis les noms aux bons postes. Confirme quand tu as terminé.':'Memorize the eleven players for ten seconds, then enter each name in the correct position. Confirm when finished.',
 'Sélectionne les souvenirs du plus ancien au plus récent. Ton ordre apparaît à droite. Confirme pour voir la correction.':'Select the memories from oldest to newest. Your order appears on the right. Confirm to see the answers.',
 'Identifie la photo. Tu peux la dévoiler davantage, avec moins de points à la clé.':'Identify the photo. Reveal more of it if needed, at the cost of points.',
 'Ce maillot domicile du PSG appartient à quelle saison ? Cinq photos, cinq réponses.':'Which season is this PSG home shirt from? Five photos, five answers.',
 'De quelle saison est ce maillot domicile du PSG ?':'Which season is this PSG home shirt from?',
 'Quel lieu lié au PSG se cache sur cette photo ?':'Which PSG location is hidden in this photo?',
 'Maillot domicile du Paris Saint-Germain, saison':'Paris Saint-Germain home shirt, season',
 'Parc des Princes : le stade du PSG.':'Parc des Princes: PSG’s home stadium.',
 'Campus PSG : le centre d’entraînement du club.':'Campus PSG: the club’s training centre.',
 'Stade Pierre de Coubertin : la salle du PSG Handball.':'Stade Pierre de Coubertin: PSG Handball’s home arena.',
 'Création du club':'Club founded','Première Coupe de France':'First Coupe de France','Premier titre de champion de France':'First French league title','Coupe des vainqueurs de coupe':'Cup Winners’ Cup','Première Ligue des champions':'First Champions League',
 'CALENDRIER DE L’AVENT 2026':'ADVENT CALENDAR 2026','Prolonge l’expérience sur MyParis':'Continue your experience on MyParis',
 'Chaque jour, un nouveau défi à relever.':'A new challenge every day.',
 'Joue • Gagne des points • Suis ton classement':'Play • Earn points • Check your ranking',
 'Classement des mini-jeux • Les pronos ne sont pas comptabilisés.':'Mini-game leaderboard • Predictions are not included.',
 'Classement du jour':'Daily leaderboard','Classement général':'Overall leaderboard','Jouer / Reprendre':'Play / Resume',
 'Aperçu privé, sans points.':'Private preview, no points.','Ouverture':'Opens','Clôture':'Closes',
 'tentative(s) classée(s), meilleur score retenu.':'ranked attempt(s), best score counts.',
 'Résultat enregistré au classement.':'Score saved to the leaderboard.','Entraînement, sans points classés.':'Practice, no ranked points.',
 'Partie expirée, sans score classé.':'Session expired, no ranked score.',
 'Dix secondes pour mémoriser les onze joueurs.':'Ten seconds to memorize the eleven players.',
 'Saisis tes réponses par ligne. Tu peux les modifier avant de valider.':'Enter your answers by line. You can edit them before confirming.',
 'Tes résultats et les bonnes réponses':'Your results and the correct answers','Suite de la correction':'More answers','Résultat':'Result',
 'Ta réponse':'Your answer','Voir la source':'View source','Attendu':'Correct answer',
 'Chemin optimal':'Shortest route','Ton parcours':'Your route','déplacements sur':'moves out of','autorisés':'allowed',
 'Cadeau atteint. 25 points retirés par déplacement au-delà du chemin optimal.':'Gift reached. 25 points deducted per move beyond the shortest route.',
 'Le cadeau n’a pas été atteint avant la limite.':'The gift was not reached within the move limit.',
 'Toutes les cartes sont dévoilées sur le visuel.':'All cards are revealed on the board.',
 'Aucun résultat classé.':'No ranked results yet.','Aucun score classé.':'No ranked score yet.',
 'Mini-jeux uniquement • Les pronos sont exclus':'Mini-games only • Predictions excluded',
 'Observe la composition • 10 secondes':'Study the line-up • 10 seconds',
 'Mémorise les noms et leurs postes • 10 secondes':'Memorize the names and positions • 10 seconds',
 'Saisis les noms avec les boutons, puis confirme.':'Use the buttons to enter names, then confirm.',
 'À compléter':'Enter a name','joueurs bien placés':'players in the correct position',
 'LA TOURNÉE':'THE ROUTE','déplacements restants':'moves remaining','déplacements utilisés':'moves used',
 'Le cadeau est en bas à droite.':'The gift is at the bottom right.',
 'LES SOUVENIRS':'THE MEMORIES','TON ORDRE • ANCIEN → RÉCENT':'YOUR ORDER • OLDEST → NEWEST',
 'Correction affichée sous le visuel':'Answers shown below the image',
 'Valider ma composition':'Confirm my line-up','Confirmer mon ordre':'Confirm my order','Terminer la tentative':'Finish attempt',
 'Dévoiler davantage':'Reveal more','Question suivante':'Next question','Tir suivant':'Next shot',
 'Partie expirée':'Session expired','Entraînement':'Practice','Classée':'Ranked','Tentative':'Attempt',
 'Gardien':'Goalkeeper','Défense':'Defence','Milieu':'Midfield','Attaque':'Attack',
 'Précédent':'Previous','Suivant':'Next','Recommencer':'Start again','Terminer':'Finish','Tester':'Test',
 'Gauche':'Left','Centre':'Centre','Droite':'Right','gauche':'left','centre':'centre','droite':'right',
 'gardien à':'keeper dives','Tir ':'Shot ','but':'goal','arrêt':'save',' paires':' pairs',' tours':' turns','déplacements':'moves',
 'défi(s)':'challenge(s)','décembre':'December','Classement du ':'Leaderboard for December ','Case ':'Day ',
 'Ce défi est fermé aux parties classées.':'This challenge is closed for ranked play.',
 'Cette partie ne t’appartient pas.':'This session belongs to another member.',
 'Partie introuvable. Reviens au panneau du jeu.':'Session not found. Return to the game panel.',
 'Attends la fin des dix secondes.':'Wait until the ten seconds are over.',
 'Le terrain a changé. Rouvre ta partie.':'The board has changed. Reopen your session.',
 'Entraînement désactivé.':'Practice is disabled.',
 'Participation exclue pour ce défi.':'Participation excluded for this challenge.',
 'Consulte les pronostics du jour dans le salon habituel. Les pronos sont gérés par l’autre bot et ne comptent pas dans le classement des mini-jeux.':'Find today’s predictions in the usual channel. Predictions use the separate bot and do not count towards the mini-game leaderboard.',
 'Ouvrir les pronostics':'Open predictions','Pronostics du jour':'Today’s predictions',
};
Object.assign(psgEnglish,{
 'Dernière grille de memory, avec un mélange des sections et des symboles du club.':'The final memory board, mixing teams and club symbols.',
 'Une nouvelle image du club se dévoile sous la neige. Plus on reconnaît tôt ce qu’elle représente, plus on marque.':'A new club photo is hidden under the snow. Identify it sooner to earn more points.',
 'Guider le ballon jusqu’au cadeau sur le dernier parcours, avec un nombre de déplacements limité.':'Guide the ball to the gift on the final route with a limited number of moves.',
 'Dernière session de tirs et d’arrêts pour marquer des points avant la clôture du classement Noël.':'The final penalty shootout: earn points before the Advent leaderboard closes.',
 'DC gauche':'Left CB','DC droit':'Right CB','MC axial':'Central CM','MC droit':'Right CM','MC gauche':'Left CM','GB':'GK','DD':'RB','DG':'LB','AD':'RW','AG':'LW','BU':'ST',
 'PARIS • NOËL 2026':'PARIS • CHRISTMAS 2026',
});
Object.assign(psgEnglish,{
 'La finale des Pénaltys de Noël':'The Christmas Penalties Final',
 'Direction invalide.':'Invalid direction.','Un obstacle bloque ce passage.':'An obstacle blocks this route.',
 'Choisis un cadeau encore caché.':'Choose a gift that is still hidden.','Choisis ton tir.':'Choose your shot.',
 'Appuie sur Tir suivant.':'Press Next shot.','Observe la composition pendant dix secondes.':'Study the line-up for ten seconds.',
 'Utilise les boutons pour saisir les joueurs.':'Use the buttons to enter player names.','Sélectionne les cinq souvenirs.':'Select all five memories.',
 'Souvenir déjà sélectionné.':'This memory is already selected.','Réponds d’abord.':'Answer first.',
 'Image déjà dévoilée.':'The image is already revealed.','Appuie sur Question suivante.':'Press Next question.',
 'Choix invalide.':'Invalid choice.','La saisie n’est pas ouverte.':'The answer form is not open yet.','Groupe invalide.':'Invalid group.','Nom trop long.':'Name is too long.',
 'tentatives classées. Tu peux encore t’entraîner.':'ranked attempts. You can still practise.',
 'Tu as utilisé tes ':'You have used all ',
 '**, en **':'**, in **',
});
const psgTranslationPairs=Object.entries(psgEnglish).sort((a,b)=>b[0].length-a[0].length);
function psgTranslate(value) {
 if(psgLanguage.getStore()!=='en')return String(value);
 const source=String(value).replace(/^Classement du (\d+) décembre$/,"December $1 leaderboard");let result='',i=0;
 // One pass prevents replacements from changing English text already translated.
 while(i<source.length){const pair=psgTranslationPairs.find(([fr])=>source.startsWith(fr,i) && (!/^[\p{L}]/u.test(fr)||i===0||!/[\p{L}]/u.test(source[i-1])) && (!/[\p{L}]$/u.test(fr)||!/[\p{L}]/u.test(source[i+fr.length]||" ")));if(pair){result+=pair[1];i+=pair[0].length;}else result+=source[i++];}
 return result;
}
function psgPayload(payload) {
 if(psgLanguage.getStore()!=='en')return payload;
 if(typeof payload==='string')return psgTranslate(payload);
 function display(obj,key='') {
  if(obj==null)return obj;
  if(typeof obj==='string')return ['content','title','description','label','placeholder','text','value','name'].includes(key)?psgTranslate(obj):obj;
  if(Array.isArray(obj))return obj.map(x=>display(x,key));
  if(typeof obj!=='object')return obj;
  return Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,display(v,k)]));
 }
 const out={...payload};
 if(out.content)out.content=psgTranslate(out.content);
 for(const key of ['embeds','components'])if(out[key])out[key]=out[key].map(v=>display(v.toJSON?v.toJSON():v));
 return out;
}
function psgInteraction(interaction) {
 return new Proxy(interaction,{get(target,key){const value=Reflect.get(target,key,target);
 if(['editReply','reply','followUp','update'].includes(key))return p=>value.call(target,psgPayload(p));
 if(key==='showModal')return p=>value.call(target,psgPayload({components:[p]}).components[0]);
 return typeof value==='function'?value.bind(target):value;
 }});
}

var q = (r, e) => () => (e || r((e = { exports: {} }).exports, e), e.exports);
var Me = q((xs, $e) => {
  "use strict";
  var Dt = require("node:path");
  function Nt(r = process.env) {
    let e = { token: r.DISCORD_TOKEN, guild: r.DISCORD_GUILD_ID, channel: r.GAMES_CHANNEL_ID_FR || r.GAMES_CHANNEL_ID || null, channelEn: r.GAMES_CHANNEL_ID_EN || null, staffRole: r.STAFF_ROLE_ID || null, data: Dt.resolve(
      r.DATA_DIR || "./data"
    ), myparis: r.MYPARIS_URL || "https://myparis.psg.fr/fr/", year: Number(r.EVENT_YEAR || 2026), attempts: Number(r.MAX_RANKED_ATTEMPTS || 1), auto: r.AUTO_PUBLISH === "true", practice: r.ALLOW_PRACTICE !== "false", openHour: Number(
      r.OPEN_HOUR_PARIS || 10
    ), closeHour: Number(r.CLOSE_HOUR_PARIS || 24) };
    if (!e.token || !/^\d{17,20}$/.test(e.guild || "")) throw Error("DISCORD_TOKEN et DISCORD_GUILD_ID sont requis.");
    for (let t of ["channel", "channelEn", "staffRole"]) if (e[t] && !/^\d{17,20}$/.test(e[t])) throw Error("ID incorrect : " + t);
    for (let [t, a, n] of [["year", 2026, 2100], ["attempts", 1, 5], ["openHour", 0, 23], ["closeHour", 1, 24]]) if (!Number.isInteger(e[t]) || e[t] < a || e[t] > n) throw Error("R\xE9glage incorrect : " + t);
    if(e.channelEn && e.channelEn===e.channel)throw Error("Les salons FR et EN doivent être différents.");
    if (e.closeHour <= e.openHour) throw Error("La cl\xF4ture doit suivre l\u2019ouverture.");
    let s = new URL(e.myparis);
    if (s.protocol !== "https:" || s.username || s.password) throw Error("MyParis n\xE9cessite un lien HTTPS.");
    if (r.RAILWAY_ENVIRONMENT_ID && !r.RAILWAY_VOLUME_MOUNT_PATH) throw Error("Monter un volume persistant sur /data.");
    return e;
  }
  function Pt(r = Date.now()) {
    return Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(r).filter((e) => e.type !== "literal").map((e) => [e.type, e.value]));
  }
  function xt(r) {
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(r || "") || !Number.isFinite(Date.parse(r))) throw Error("Date ISO avec fuseau attendue, ex. 2026-12-04T20:00:00+01:00.");
    return Date.parse(r);
  }
  var Ct = (r, e, s) => Date.UTC(r, 11, e, s - 1);
  $e.exports = {
    config: Nt,
    paris: Pt,
    parseDate: xt,
    epoch: Ct
  };
});
var qe = q((Cs, It) => {
  It.exports = [
    { day: 1, title: "La tourn\xE9e du P\xE8re No\xEBl #1", description: "Guider le ballon jusqu\u2019au cadeau sur un terrain quadrill\xE9, en \xE9vitant les obstacles." },
    { day: 2, title: "Les cadeaux jumeaux #1", description: "Un jeu de memory : retourner les cadeaux et retrouver les paires de joueurs et joueuses." },
    { day: 3, title: "P\xE9naltys de No\xEBl #1", description: "Choisir o\xF9 tirer ou plonger pour marquer et arr\xEAter des p\xE9naltys. Le jeu ouvre pendant 24 heures." },
    { day: 4, title: "Pronos Toulouse - PSG", description: "Les pronostics habituels autour du match : r\xE9sultat, score, buteurs et passeurs." },
    { day: 5, title: "Le myst\xE8re sous la neige #1", description: "Reconna\xEEtre un \xE9l\xE9ment embl\xE9matique du club sur une image qui se d\xE9voile progressivement." },
    { day: 6, title: "Les cadeaux jumeaux #2", description: "Retrouver les paires dans une nouvelle grille consacr\xE9e au handball parisien." },
    { day: 7, title: "La compo gel\xE9e #1", description: "Observer une composition, puis retrouver les noms qui ont disparu." },
    { day: 8, title: "Pronos Aston Villa - PSG", description: "Les pronostics habituels pour le rendez-vous de Ligue des champions." },
    { day: 9, title: "Les cadeaux jumeaux #3", description: "Une nouvelle grille de memory avec des maillots historiques du club." },
    { day: 10, title: "P\xE9naltys de No\xEBl #2", description: "Nouvelle session de p\xE9naltys : choisir ses tirs et ses plongeons pour obtenir le meilleur score." },
    { day: 11, title: "La tourn\xE9e du P\xE8re No\xEBl #2", description: "Atteindre le cadeau sur un nouveau parcours, avec davantage d\u2019obstacles." },
    { day: 12, title: "Pronos PSG - Paris FC", description: "Les pronostics habituels autour du derby parisien." },
    { day: 13, title: "La hotte des souvenirs", description: "Remettre dans l\u2019ordre chronologique plusieurs moments marquants de l\u2019histoire du PSG." },
    { day: 14, title: "Le myst\xE8re sous la neige #2", description: "Reconna\xEEtre un \xE9l\xE9ment embl\xE9matique du club sur une image qui se d\xE9voile progressivement." },
    { day: 15, title: "La tourn\xE9e du P\xE8re No\xEBl #3", description: "Trouver le chemin jusqu\u2019au cadeau avec le moins de d\xE9placements possible." },
    { day: 16, title: "Pronos de la finale intercontinentale", description: "Pronostiquer le r\xE9sultat, le score, les buteurs et les passeurs de la finale. Adversaire \xE0 confirmer." },
    { day: 17, title: "P\xE9naltys de No\xEBl #3", description: "Une nouvelle s\xE9rie de p\xE9naltys \xE0 jouer pendant 24 heures, avec des points pour les buts et les arr\xEAts." },
    { day: 18, title: "La compo gel\xE9e #2", description: "M\xE9moriser une composition de l\u2019\xE9quipe f\xE9minine, puis retrouver les noms manquants." },
    { day: 19, title: "Le vestiaire du P\xE8re No\xEBl", description: "Reconna\xEEtre des maillots du club \xE0 partir de d\xE9tails : col, manche ou motif." },
    { day: 20, title: "Pronos Coupe de France", description: "Pronostiquer le match de Coupe de France. Case \xE0 d\xE9placer selon la programmation ; date et adversaire \xE0 confirmer." },
    { day: 21, title: "Les cadeaux jumeaux #4", description: "Derni\xE8re grille de memory, avec un m\xE9lange des sections et des symboles du club." },
    { day: 22, title: "Le myst\xE8re sous la neige #3", description: "Une nouvelle image du club se d\xE9voile sous la neige. Plus on reconna\xEEt t\xF4t ce qu\u2019elle repr\xE9sente, plus on marque." },
    { day: 23, title: "La tourn\xE9e du P\xE8re No\xEBl #4", description: "Guider le ballon jusqu\u2019au cadeau sur le dernier parcours, avec un nombre de d\xE9placements limit\xE9." },
    { day: 24, title: "La finale des P\xE9naltys de No\xEBl", description: "Derni\xE8re session de tirs et d\u2019arr\xEAts pour marquer des points avant la cl\xF4ture du classement No\xEBl." }
  ];
});
var se = q((Is, _e) => {
  "use strict";
  var $t = qe(), Mt = { 1: "maze", 2: "memory", 3: "penalty", 4: "prediction", 5: "mystery", 6: "memory", 7: "lineup", 8: "prediction", 9: "memory", 10: "penalty", 11: "maze", 12: "prediction", 13: "chrono", 14: "mystery", 15: "maze", 16: "prediction", 17: "penalty", 18: "lineup", 19: "shirts", 20: "prediction", 21: "memory", 22: "mystery", 23: "maze", 24: "penalty" }, qt = {
    maze: "La tourn\xE9e du P\xE8re No\xEBl",
    memory: "Les cadeaux jumeaux",
    penalty: "P\xE9naltys de No\xEBl",
    prediction: "Pronostics",
    mystery: "Le myst\xE8re sous la neige",
    lineup: "La compo gel\xE9e",
    chrono: "La hotte des souvenirs",
    shirts: "Le vestiaire du P\xE8re No\xEBl"
  }, ue = $t.map((r) => ({ ...r, type: Mt[r.day], date: `2026-12-${String(r.day).padStart(2, "0")}` }));
  _e.exports = { days: ue, labels: qt, day: (r) => ue.find((e) => e.day === Number(r)), playable: ue.filter((r) => r.type !== "prediction") };
});
var ae = q(($s, je) => {
  "use strict";
  var { createHash: _t } = require("node:crypto"), re = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };
  function Ge(r) {
    let e = _t("sha256").update(String(r)).digest().readUInt32LE(0) || 1;
    return () => (e ^= e << 13, e ^= e >>> 17, e ^= e << 5, (e >>> 0) / 4294967296);
  }
  function z(r, e) {
    r = [...r];
    for (let s = r.length - 1; s > 0; s--) {
      let t = Math.floor(e() * (s + 1));
      [r[s], r[t]] = [r[t], r[s]];
    }
    return r;
  }
  function Oe(r, e, s = e + 1, t = e * e - e - 2) {
    let a = new Set(r), n = [[s]], i = /* @__PURE__ */ new Set(
      [s]
    );
    for (let l = 0; l < n.length; l++) {
      let u = n[l], m = u.at(-1);
      if (m === t) return u;
      for (let [h, v] of Object.values(re)) {
        let w = m % e + h, S = Math.floor(m / e) + v, R = S * e + w;
        w >= 0 && w < e && S >= 0 && S < e && !a.has(R) && !i.has(R) && (i.add(R), n.push([...u, R]));
      }
    }
    return null;
  }
  function Lt(r, e) {
    let s = r === 1 ? 11 : r === 23 ? 15 : 13, t = r === 1 ? 30 : r === 23 ? 50 : 40, a = null;
    for (let n = 0; n < 100; n++) {
      let i = /* @__PURE__ */ new Set([s + 1]), l = [s + 1];
      for (; l.length; ) {
        let h = l.at(-1), v = h % s, w = Math.floor(h / s), S = z(Object.values(re), e).map(([M, E]) => [v + M * 2, w + E * 2, M, E]).filter(([M, E]) => M > 0 && M < s - 1 && E > 0 && E < s - 1 && !i.has(E * s + M));
        if (!S.length) {
          l.pop();
          continue;
        }
        let [R, P, N, I] = S[0];
        i.add((w + I) * s + v + N), i.add(P * s + R), l.push(P * s + R);
      }
      let u = Array.from({ length: s * s }, (h, v) => v).filter((h) => !i.has(h)), m = Oe(u, s);
      if ((!a || m.length > a.path.length) && (a = { walls: u, path: m }), m.length - 1 >= t) break;
    }
    return { size: s, walls: a.walls, position: s + 1, goal: s * s - s - 2, optimal: a.path.length - 1, budget: a.path.length - 1 + (r === 23 ? 6 : r === 15 ? 8 : r === 1 ? 12 : 10), trail: [s + 1] };
  }
  var Le = (r) => String(r || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  function pe(r, e) {
    return [e.name, ...e.aliases || []].some((s) => Le(s) === Le(r));
  }
  function O(r, e, s) {
    return r.phase = "done", r.finished = s, r.score = Math.max(0, Math.min(1e3, Math.round(e))), r.won = r.score === 1e3, r.version++, r;
  }
  function Gt(r, e, s = Date.now(), t = {}, a = 1) {
    let n = Ge(e), i = {
      type: r,
      day: a,
      content: t,
      phase: "playing",
      started: s,
      expires: s + 12 * 6e4,
      version: 0,
      score: 0,
      moves: 0
    };
    if (r === "maze") Object.assign(i, Lt(a, n));
    else if (r === "memory") Object.assign(i, { cards: z(Array.from({ length: 16 }, (l, u) => u % 8), n), labels: t.labels, found: [], flipped: [], pairs: 0, turns: 0 });
    else if (r === "penalty") Object.assign(i, { shots: [], keeperPlan: Array.from({ length: 5 }, () => Math.floor(n() * 3)), stage: "waiting" });
    else if (r === "lineup") Object.assign(i, { players: t.players, formation: "4-3-3", ready: s + 1e4, stage: "show", answers: Array(
      11
    ).fill("") });
    else if (r === "chrono") Object.assign(i, { events: z(t.events, n), chosen: [] });
    else if (["mystery", "shirts"].includes(r)) Object.assign(i, { questions: z(t.questions, n).slice(0, 5).map((l) => {
      let u = l.options[l.answer], m = z(
        l.options,
        n
      );
      return { ...l, options: m, answer: m.indexOf(u) };
    }), round: 0, reveals: 0, totalScore: 0, history: [], stage: "answer" });
    else throw Error("Cette case est g\xE9r\xE9e par le bot de pronostics s\xE9par\xE9.");
    return i;
  }
  function ce(r, e = Date.now()) {
    return r.phase !== "playing" ? r : e >= r.expires ? (r.phase = "expired", r.finished = e, r.version++, r) : (r.hideAt && e >= r.hideAt && (r.flipped = [], delete r.hideAt, r.version++), r.type === "lineup" && r.stage === "show" && e >= r.ready && (r.stage = "answer", r.version++), r);
  }
  function Ot(r, e, s = Date.now()) {
    let t = structuredClone(r);
    if (ce(t, s), t.phase !== "playing") return t;
    if (e === "giveup") {
      if (t.type === "lineup") return t.corrections = t.players.map((a, n) => ({
        position: a.position,
        expected: a.name,
        answer: t.answers[n] || "Sans r\xE9ponse",
        ok: pe(t.answers[n], a)
      })), O(t, t.corrections.filter((a) => a.ok).length / 11 * 1e3, s);
      if (t.type === "chrono") {
        let a = [...t.events].sort((n, i) => n.year - i.year);
        return t.corrections = a.map((n, i) => ({ expected: n.label + " (" + n.year + ")", answer: t.chosen[i] === void 0 ? "Sans r\xE9ponse" : t.events[t.chosen[i]].label + " (" + t.events[t.chosen[i]].year + ")", ok: t.chosen[i] !== void 0 && n.year === t.events[t.chosen[i]].year })), O(
          t,
          t.corrections.filter((n) => n.ok).length * 200,
          s
        );
      }
      if (["mystery", "shirts"].includes(t.type)) {
        for (let a = t.history.length; a < t.questions.length; a++) {
          let n = t.questions[a];
          t.history.push({ prompt: n.prompt, answer: "Sans r\xE9ponse", expected: n.options[n.answer], ok: false, score: 0, source: n.source || "", explanation: n.explanation || "" });
        }
        return O(t, t.totalScore / t.questions.length, s);
      }
      return O(t, t.type === "memory" ? t.pairs * 50 : t.type === "penalty" ? t.shots.filter((a) => a.goal).length * 200 : 0, s);
    }
    if (t.type === "maze") {
      let a = re[e];
      if (!a) throw Error("Direction invalide.");
      let n = t.position % t.size + a[0], i = Math.floor(t.position / t.size) + a[1], l = i * t.size + n;
      if (n < 0 || i < 0 || n >= t.size || i >= t.size || t.walls.includes(l)) throw Error(
        "Un obstacle bloque ce passage."
      );
      if (t.position = l, t.trail.push(l), t.moves++, l === t.goal) return O(t, 1e3 - 25 * (t.moves - t.optimal), s);
      if (t.moves >= t.budget) return O(t, 0, s);
    }
    if (t.type === "memory") {
      let a = Number(e);
      if (!Number.isInteger(
        a
      ) || a < 0 || a > 15 || t.found.includes(a) || t.flipped.includes(a) || t.hideAt) throw Error("Choisis un cadeau encore cach\xE9.");
      if (t.flipped.push(a), t.flipped.length === 2) if (t.turns++, t.cards[t.flipped[0]] === t.cards[t.flipped[1]]) {
        if (t.found.push(...t.flipped), t.flipped = [], t.pairs++, t.pairs === 8) return O(t, Math.max(500, 1e3 - 20 * (t.turns - 8)), s);
      } else t.hideAt = s + 1600;
    }
    if (t.type === "penalty") if (e === "next") {
      if (t.stage !== "result") throw Error("Choisis ton tir.");
      t.stage = "waiting";
    } else {
      if (t.stage !== "waiting") throw Error("Appuie sur Tir suivant.");
      let a = Number(e);
      if (![0, 1, 2].includes(a)) throw Error("Direction invalide.");
      let n = t.keeperPlan[t.shots.length];
      if (t.shots.push({
        shot: a,
        dive: n,
        goal: a !== n
      }), t.shots.length === 5) return O(t, t.shots.filter((i) => i.goal).length * 200, s);
      t.stage = "result";
    }
    if (t.type === "lineup") {
      if (t.stage !== "answer") throw Error("Observe la composition pendant dix secondes.");
      if (e === "submit")
        return t.corrections = t.players.map((a, n) => ({ position: a.position, expected: a.name, answer: t.answers[n] || "Sans r\xE9ponse", ok: pe(t.answers[n], a) })), O(t, t.corrections.filter((a) => a.ok).length / 11 * 1e3, s);
      throw Error("Utilise les boutons pour saisir les joueurs.");
    }
    if (t.type === "chrono") if (e === "clear") t.chosen = [];
    else if (e === "submit") {
      if (t.chosen.length !== 5) throw Error("S\xE9lectionne les cinq souvenirs.");
      let a = [...t.events].sort((n, i) => n.year - i.year);
      return t.corrections = a.map((n, i) => ({ expected: n.label + " (" + n.year + ")", answer: t.events[t.chosen[i]].label + " (" + t.events[t.chosen[i]].year + ")", ok: n.year === t.events[t.chosen[i]].year })), O(t, t.corrections.filter((n) => n.ok).length * 200, s);
    } else {
      let a = Number(e);
      if (!Number.isInteger(a) || a < 0 || a > 4 || t.chosen.includes(a)) throw Error("Souvenir d\xE9j\xE0 s\xE9lectionn\xE9.");
      t.chosen.push(a);
    }
    if (["mystery", "shirts"].includes(t.type)) if (e === "next") {
      if (t.stage !== "result") throw Error("R\xE9ponds d\u2019abord.");
      t.round++, t.reveals = 0, t.stage = "answer";
    } else if (e === "reveal") {
      if (t.type === "shirts" || t.stage !== "answer" || t.reveals >= 4) throw Error("Image d\xE9j\xE0 d\xE9voil\xE9e.");
      t.reveals++;
    } else {
      if (t.stage !== "answer") throw Error("Appuie sur Question suivante.");
      let a = Number(e), n = t.questions[t.round];
      if (![0, 1, 2, 3].includes(a)) throw Error("Choix invalide.");
      let i = a === n.answer ? t.type === "shirts" ? 1e3 : 1e3 - t.reveals * 200 : 0;
      if (t.history.push({ prompt: n.prompt, answer: n.options[a], expected: n.options[n.answer], ok: a === n.answer, score: i, source: n.source || "", explanation: n.explanation || "" }), t.totalScore += i, t.stage = "result", t.round === t.questions.length - 1) return O(
        t,
        t.totalScore / t.questions.length,
        s
      );
    }
    return t.version++, t;
  }
  function jt(r, e, s, t = Date.now()) {
    let a = structuredClone(r);
    if (ce(a, t), a.phase !== "playing" || a.type !== "lineup" || a.stage !== "answer") throw Error("La saisie n\u2019est pas ouverte.");
    let n = [[0], [1, 2, 3, 4], [5, 6, 7], [8, 9, 10]], i = n[e];
    if (!i) throw Error("Groupe invalide.");
    for (let l of i) {
      let u = String(s[l] || "").trim();
      if (u.length > 60) throw Error("Nom trop long.");
      a.answers[l] = u;
    }
    return a.version++, a;
  }
  var Ft = (r) => ({ maze: "Trouve le cadeau dans le labyrinthe. Les d\xE9placements sont limit\xE9s : rep\xE8re ton chemin avant de partir.", memory: "Retrouve les huit paires. Moins de tours, plus de points.", penalty: "Cinq tirs, trois c\xF4t\xE9s. Le gardien a d\xE9j\xE0 choisi o\xF9 plonger. Un but = 200 points.", lineup: "M\xE9morise les onze joueurs pendant dix secondes, puis saisis les noms aux bons postes. Confirme quand tu as termin\xE9.", chrono: "S\xE9lectionne les souvenirs du plus ancien au plus r\xE9cent. Ton ordre appara\xEEt \xE0 droite. Confirme pour voir la correction.", mystery: "Identifie la photo. Tu peux la d\xE9voiler davantage, avec moins de points \xE0 la cl\xE9.", shirts: "Ce maillot domicile du PSG appartient \xE0 quelle saison ? Cinq photos, cinq r\xE9ponses." })[r];
  je.exports = { create: Gt, act: Ot, advance: ce, fillLineup: jt, shortest: Oe, V: re, shuffle: z, rng: Ge, instructions: Ft, matches: pe };
});
var Fe = q((Ms, Bt) => {
  Bt.exports = { "2": { ready: true, labels: ["Ra\xED", "Pauleta", "Cavani", "Verratti", "Formiga", "Katoto", "Diani", "Kiedrzynek"] }, "6": { ready: true, labels: [
    "Karabatic",
    "Hansen",
    "Omeyer",
    "Abalo",
    "Remili",
    "Syprzak",
    "Narcisse",
    "G\xE9rard"
  ] }, "7": { ready: true, players: [{ name: "Donnarumma", position: "GB", photo: "portrait-gianluigi-donnarumma.png", aliases: ["gianluigi donnarumma", "Donnarumma"] }, {
    name: "Hakimi",
    position: "DD",
    photo: "portrait-achraf-hakimi.png",
    aliases: ["achraf hakimi", "Hakimi"]
  }, { name: "Marquinhos", position: "DC droit", photo: "portrait-marquinhos.png", aliases: ["marquinhos", "Marquinhos"] }, { name: "Pacho", position: "DC gauche", photo: "portrait-willian-pacho.png", aliases: [
    "willian pacho",
    "Pacho"
  ] }, { name: "Nuno Mendes", position: "DG", photo: "portrait-nuno-mendes.png", aliases: ["nuno mendes", "Mendes"] }, { name: "Jo\xE3o Neves", position: "MC droit", photo: "portrait-joao-neves.png", aliases: [
    "joao neves",
    "Neves"
  ] }, { name: "Vitinha", position: "MC axial", photo: "portrait-vitinha.png", aliases: ["vitinha", "Vitinha"] }, { name: "Fabi\xE1n Ruiz", position: "MC gauche", photo: "portrait-fabian-ruiz.png", aliases: ["fabian ruiz", "Ruiz"] }, { name: "Dou\xE9", position: "AD", photo: "portrait-desire-doue.png", aliases: ["desire doue", "Dou\xE9"] }, { name: "Demb\xE9l\xE9", position: "BU", photo: "portrait-ousmane-dembele.png", aliases: ["ousmane dembele", "Demb\xE9l\xE9"] }, { name: "Kvaratskhelia", position: "AG", photo: "portrait-khvicha-kvaratskhelia.png", aliases: ["khvicha kvaratskhelia", "Kvaratskhelia"] }], note: "S\xE9lection de jeu en 4-3-3, pas une feuille de match actuelle." }, "18": { ready: true, players: [{
    name: "Earps",
    position: "GB",
    photo: "portrait-mary-earps.png",
    aliases: ["mary earps", "Earps"]
  }, { name: "De Almeida", position: "DD", photo: "portrait-elisa-de-almeida.png", aliases: ["elisa de almeida", "Almeida"] }, { name: "Gaetino", position: "DC droit", photo: "portrait-eva-gaetino.png", aliases: ["eva gaetino", "Gaetino"] }, { name: "Dudek", position: "DC gauche", photo: "portrait-paulina-dudek.png", aliases: ["paulina dudek", "Dudek"] }, { name: "Karchaoui", position: "DG", photo: "portrait-sakina-karchaoui.png", aliases: ["sakina karchaoui", "Karchaoui"] }, { name: "Albert", position: "MC droit", photo: "portrait-korbin-albert.png", aliases: ["korbin albert", "Albert"] }, { name: "Groenen", position: "MC axial", photo: "portrait-jackie-groenen.png", aliases: ["jackie groenen", "Groenen"] }, { name: "Geyoro", position: "MC gauche", photo: "portrait-grace-geyoro.png", aliases: ["grace geyoro", "Geyoro"] }, { name: "Traor\xE9", position: "AD", photo: "portrait-manssita-traore.png", aliases: ["manssita traore", "Traor\xE9"] }, { name: "Katoto", position: "BU", photo: "portrait-marie-antoinette-katoto.png", aliases: ["marie antoinette katoto", "Katoto"] }, { name: "Leuchter", position: "AG", photo: "portrait-romee-leuchter.png", aliases: ["romee leuchter", "Leuchter"] }], note: "S\xE9lection de joueuses de plusieurs saisons en 4-3-3, pas une feuille de match actuelle." }, "13": { ready: true, events: [{ label: "Cr\xE9ation du club", year: 1970 }, { label: "Premi\xE8re Coupe de France", year: 1982 }, { label: "Premier titre de champion de France", year: 1986 }, { label: "Coupe des vainqueurs de coupe", year: 1996 }, { label: "Premi\xE8re Ligue des champions", year: 2025 }] }, "21": { ready: true, labels: ["Football masculin", "Football f\xE9minin", "Handball", "Parc des Princes", "Tour Eiffel", "Fleur de lys", "Rouge et Bleu", "Paris"] }, "19": { ready: true, questions: [{ prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2011-2012", "2012-2013", "2014-2015", "2018-2019"], answer: 0, image: "kit-01.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2011-2012." }, {
    prompt: "De quelle saison est ce maillot domicile du PSG ?",
    options: ["2012-2013", "2013-2014", "2015-2016", "2019-2020"],
    answer: 0,
    image: "kit-02.avif",
    source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history",
    explanation: "Maillot domicile du Paris Saint-Germain, saison 2012-2013."
  }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2013-2014", "2014-2015", "2016-2017", "2020-2021"], answer: 0, image: "kit-03.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2013-2014." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2014-2015", "2015-2016", "2017-2018", "2021-2022"], answer: 0, image: "kit-04.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2014-2015." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2015-2016", "2016-2017", "2018-2019", "2022-2023"], answer: 0, image: "kit-05.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2015-2016." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2016-2017", "2017-2018", "2019-2020", "2023-2024"], answer: 0, image: "kit-06.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2016-2017." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2017-2018", "2018-2019", "2020-2021", "2024-2025"], answer: 0, image: "kit-07.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2017-2018." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2018-2019", "2019-2020", "2021-2022", "2025-2026"], answer: 0, image: "kit-08.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2018-2019." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2019-2020", "2020-2021", "2022-2023", "2011-2012"], answer: 0, image: "kit-09.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2019-2020." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2020-2021", "2021-2022", "2023-2024", "2012-2013"], answer: 0, image: "kit-10.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2020-2021." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2021-2022", "2022-2023", "2024-2025", "2013-2014"], answer: 0, image: "kit-11.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2021-2022." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2022-2023", "2023-2024", "2025-2026", "2014-2015"], answer: 0, image: "kit-12.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2022-2023." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2023-2024", "2024-2025", "2011-2012", "2015-2016"], answer: 0, image: "kit-13.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2023-2024." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2024-2025", "2025-2026", "2012-2013", "2016-2017"], answer: 0, image: "kit-14.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2024-2025." }, { prompt: "De quelle saison est ce maillot domicile du PSG ?", options: ["2025-2026", "2011-2012", "2013-2014", "2017-2018"], answer: 0, image: "kit-15.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", explanation: "Maillot domicile du Paris Saint-Germain, saison 2025-2026." }] }, "9": { ready: true, labels: ["2011-2012", "2012-2013", "2013-2014", "2014-2015", "2015-2016", "2016-2017", "2017-2018", "2018-2019"], images: ["kit-01.avif", "kit-02.avif", "kit-03.avif", "kit-04.avif", "kit-05.avif", "kit-06.avif", "kit-07.avif", "kit-08.avif"] }, "5": { ready: true, questions: [{ prompt: "Quel lieu li\xE9 au PSG se cache sur cette photo ?", options: ["Parc des Princes", "Campus PSG", "Stade Pierre de Coubertin", "Stade de France"], answer: 0, image: "parc.jpg", source: "https://www.psg.fr/le-club/installations/parc-des-princes", explanation: "Parc des Princes : le stade du PSG." }, { prompt: "Quel lieu li\xE9 au PSG se cache sur cette photo ?", options: ["Parc des Princes", "Campus PSG", "Stade Pierre de Coubertin", "Stade de France"], answer: 1, image: "campus.jpg", source: "https://www.psg.fr/le-club/installations/campus", explanation: "Campus PSG : le centre d\u2019entra\xEEnement du club." }, { prompt: "Quel lieu li\xE9 au PSG se cache sur cette photo ?", options: ["Parc des Princes", "Campus PSG", "Stade Pierre de Coubertin", "Stade de France"], answer: 2, image: "coubertin.jpg", source: "https://www.psg.fr/le-club/installations/stade-pierre-de-coubertin", explanation: "Stade Pierre de Coubertin : la salle du PSG Handball." }] }, "14": {
    ready: true,
    questions: [{ prompt: "Quel lieu li\xE9 au PSG se cache sur cette photo ?", options: ["Parc des Princes", "Campus PSG", "Stade Pierre de Coubertin", "Stade de France"], answer: 0, image: "parc.jpg", source: "https://www.psg.fr/le-club/installations/parc-des-princes", explanation: "Parc des Princes : le stade du PSG." }, { prompt: "Quel lieu li\xE9 au PSG se cache sur cette photo ?", options: ["Parc des Princes", "Campus PSG", "Stade Pierre de Coubertin", "Stade de France"], answer: 1, image: "campus.jpg", source: "https://www.psg.fr/le-club/installations/campus", explanation: "Campus PSG : le centre d\u2019entra\xEEnement du club." }, { prompt: "Quel lieu li\xE9 au PSG se cache sur cette photo ?", options: [
      "Parc des Princes",
      "Campus PSG",
      "Stade Pierre de Coubertin",
      "Stade de France"
    ], answer: 2, image: "coubertin.jpg", source: "https://www.psg.fr/le-club/installations/stade-pierre-de-coubertin", explanation: "Stade Pierre de Coubertin : la salle du PSG Handball." }]
  }, "22": { ready: true, questions: [{ prompt: "Quel lieu li\xE9 au PSG se cache sur cette photo ?", options: ["Parc des Princes", "Campus PSG", "Stade Pierre de Coubertin", "Stade de France"], answer: 0, image: "parc.jpg", source: "https://www.psg.fr/le-club/installations/parc-des-princes", explanation: "Parc des Princes : le stade du PSG." }, { prompt: "Quel lieu li\xE9 au PSG se cache sur cette photo ?", options: ["Parc des Princes", "Campus PSG", "Stade Pierre de Coubertin", "Stade de France"], answer: 1, image: "campus.jpg", source: "https://www.psg.fr/le-club/installations/campus", explanation: "Campus PSG : le centre d\u2019entra\xEEnement du club." }, { prompt: "Quel lieu li\xE9 au PSG se cache sur cette photo ?", options: ["Parc des Princes", "Campus PSG", "Stade Pierre de Coubertin", "Stade de France"], answer: 2, image: "coubertin.jpg", source: "https://www.psg.fr/le-club/installations/stade-pierre-de-coubertin", explanation: "Stade Pierre de Coubertin : la salle du PSG Handball." }] } };
});
var Ue = q((qs, Be) => {
  "use strict";
  var Ut = Fe(), de = (r) => typeof r == "string" && /^[a-zA-Z0-9_.-]+$/.test(r);
  function Ht(r, e, s) {
    if (!e || typeof e.ready != "boolean") throw Error("Champ ready requis.");
    let t = (a) => Array.isArray(a) && a.every(
      (n) => typeof n == "string" && n.trim() && n.length <= 60
    ) && new Set(a).size === a.length;
    if (s === "memory" && (!t(e.labels) || e.labels.length !== 8 || e.images && (!Array.isArray(e.images) || e.images.length !== 8 || !e.images.every(de)))) throw Error(
      "Memory : huit libell\xE9s et, facultativement, huit images."
    );
    if (s === "lineup" && (!Array.isArray(e.players) || e.players.length !== 11 || !t(e.players.map((a) => a.name)) || !e.players.every((a) => typeof a.position == "string" && de(a.photo) && (!a.aliases || t(a.aliases))))) throw Error("Composition : onze joueurs avec name, position, photo et aliases facultatifs.");
    if (s === "chrono" && (!Array.isArray(e.events) || e.events.length !== 5 || !e.events.every((a) => typeof a.label == "string" && a.label.length <= 90 && Number.isInteger(a.year)) || new Set(e.events.map((a) => a.year)).size !== 5)) throw Error("Chronologie : cinq \xE9v\xE9nements avec cinq ann\xE9es distinctes.");
    if (["mystery", "shirts"].includes(s) && (!Array.isArray(e.questions) || !e.questions.length || e.questions.length > 20 || !e.questions.every((a) => typeof a.prompt == "string" && a.prompt.length < 150 && t(a.options) && a.options.length === 4 && Number.isInteger(a.answer) && a.answer >= 0 && a.answer < 4 && de(a.image)))) throw Error("Questions : photo r\xE9elle, quatre options et answer entre 0 et 3.");
    return e;
  }
  Be.exports = { defaults: Ut, validate: Ht };
});
var He = q((_s, Vt) => {
  Vt.exports = {
    "kit-01.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2011-12-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2011-2012" },
    "kit-02.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2012-13-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2012-2013" },
    "kit-03.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2013-14-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2013-2014" },
    "kit-04.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2014-15-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2014-2015" },
    "kit-05.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2015-16-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2015-2016" },
    "kit-06.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2016-17-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2016-2017" },
    "kit-07.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2017-18-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2017-2018" },
    "kit-08.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2018-19-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2018-2019" },
    "kit-09.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2019-20-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2019-2020" },
    "kit-10.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2020-21-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2020-2021" },
    "kit-11.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2021-22-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2021-2022" },
    "kit-12.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2022-23-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2022-2023" },
    "kit-13.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2023-24-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2023-2024" },
    "kit-14.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2024-25-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2024-2025" },
    "kit-15.avif": { url: "https://www.footylogos.com/images/kit-history/paris-saint-germain/paris-saint-germain-2025-26-home-kit.avif", source: "https://www.footylogos.com/fr/kits/paris-saint-germain-history", season: "2025-2026" },
    "parc.jpg": { url: "https://media.psg.fr/image/upload/w_1200,f_jpg,q_85/_S3O8536_ifpnxo", source: "https://www.psg.fr/le-club/installations/parc-des-princes" },
    "campus.jpg": { url: "https://media.psg.fr/image/upload/w_1200,f_jpg,q_85/2024_Poissy_Campus_PSG_C_S-Grazia_3_djxgou", source: "https://www.psg.fr/le-club/installations/campus" },
    "coubertin.jpg": { url: "https://media.psg.fr/image/upload/w_1200,f_jpg,q_85/_JHA7378_j13bkk", source: "https://www.psg.fr/le-club/installations/stade-pierre-de-coubertin" },
    "portrait-gianluigi-donnarumma.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/2526-Motion-Donnarumma_ztbebg", source: "https://www.psg.fr/joueurs/gianluigi-donnarumma" },
    "portrait-achraf-hakimi.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Hakimi-Motion-2627_inxpl3", source: "https://www.psg.fr/joueurs/achraf-hakimi" },
    "portrait-marquinhos.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Marquinhos-Motion-2627_xihdkm", source: "https://www.psg.fr/joueurs/marquinhos" },
    "portrait-willian-pacho.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Pacho-Motion-2627_slvelw", source: "https://www.psg.fr/joueurs/willian-pacho" },
    "portrait-nuno-mendes.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Mendes-Motion-2627_rvpyaz", source: "https://www.psg.fr/joueurs/nuno-mendes" },
    "portrait-joao-neves.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Neves-Motion-2627_jld03b", source: "https://www.psg.fr/joueurs/joao-neves" },
    "portrait-vitinha.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Vitinha-Motion-2627_hvfafn", source: "https://www.psg.fr/joueurs/vitinha" },
    "portrait-fabian-ruiz.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Ruiz-Motion-2627_vwakyp", source: "https://www.psg.fr/joueurs/fabian-ruiz" },
    "portrait-desire-doue.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Doue-Motion-2627_flkdu1", source: "https://www.psg.fr/joueurs/desire-doue" },
    "portrait-ousmane-dembele.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Dembele-Motion-2627_muowar", source: "https://www.psg.fr/joueurs/ousmane-dembele" },
    "portrait-khvicha-kvaratskhelia.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Kvara-Motion-2627_siwjyr", source: "https://www.psg.fr/joueurs/khvicha-kvaratskhelia" },
    "portrait-mary-earps.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Motion-25-26-earps_f3gkdb", source: "https://www.psg.fr/joueurs/mary-earps" },
    "portrait-elisa-de-almeida.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/DeAlmeida-Motion-2627_blvvxb", source: "https://www.psg.fr/joueurs/elisa-de-almeida" },
    "portrait-eva-gaetino.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Motion-25-26-Gaetino_wauf4b", source: "https://www.psg.fr/joueurs/eva-gaetino" },
    "portrait-paulina-dudek.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/hero-dudek_onlnwc", source: "https://www.psg.fr/joueurs/paulina-dudek" },
    "portrait-sakina-karchaoui.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/hero-karchaoui_uaxj9c", source: "https://www.psg.fr/joueurs/sakina-karchaoui" },
    "portrait-korbin-albert.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/source-cards-24-25_albert_q40nre", source: "https://www.psg.fr/joueurs/korbin-albert" },
    "portrait-jackie-groenen.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/hero-groenen_zkzlfw", source: "https://www.psg.fr/joueurs/jackie-groenen" },
    "portrait-grace-geyoro.png": {
      url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/Motion-25-26-Geyoro_zxlfiv",
      source: "https://www.psg.fr/joueurs/grace-geyoro"
    },
    "portrait-manssita-traore.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/source-cards-24-25_manssita_b3mmh4", source: "https://www.psg.fr/joueurs/manssita-traore" },
    "portrait-marie-antoinette-katoto.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/source-cards-24-25_ma-katoto_hekuyk", source: "https://www.psg.fr/joueurs/marie-antoinette-katoto" },
    "portrait-romee-leuchter.png": { url: "https://media.psg.fr/image/upload/w_500,f_png,q_85/hero-leuchter_vaevzf", source: "https://www.psg.fr/joueurs/romee-leuchter" },
    "BarlowCondensed-Regular.ttf": { url: "https://raw.githubusercontent.com/google/fonts/main/ofl/barlowcondensed/BarlowCondensed-Regular.ttf", source: "https://github.com/google/fonts/tree/main/ofl/barlowcondensed", font: true },
    "BarlowCondensed-Bold.ttf": { url: "https://raw.githubusercontent.com/google/fonts/main/ofl/barlowcondensed/BarlowCondensed-Bold.ttf", source: "https://github.com/google/fonts/tree/main/ofl/barlowcondensed", font: true }
  };
});
var he = q((Ls, Ye) => {
  "use strict";
  var F = require("node:fs"), _ = require("node:path"), Yt = require("sharp"), Ve = He(), me = /* @__PURE__ */ new Map(), Q = (r) => _.join(process.env.DATA_DIR || "./data", "media", r);
  async function Xt() {
    F.mkdirSync(
      _.dirname(Q("x")),
      { recursive: true }
    );
    for (let t of ["fond-bleu.png", "calendrier.jpg", "logo.png"]) {
      let a = _.join(__dirname, "assets", t), n = _.join(__dirname, t);
      if (!F.existsSync(a) && !F.existsSync(n)) throw Error("Ajouter " + t + " \xE0 c\xF4t\xE9 de index.js sur GitHub.");
    }
    let r = Object.entries(Ve);
    await Promise.all(Array.from({ length: 4 }, async () => {
      for (; r.length; ) {
        let [t, a] = r.shift();
        if (F.existsSync(Q(t)) || F.existsSync(_.join(__dirname, "assets", t))) continue;
        let n = await fetch(a.url, {
          headers: { "User-Agent": "Mozilla/5.0" },
          signal: AbortSignal.timeout(3e4)
        });
        if (!n.ok) throw Error("Photo indisponible : " + t + " (" + n.status + ")");
        let i = Buffer.from(await n.arrayBuffer());
        if (i.length > 12e6) throw Error("Photo trop grande : " + t);
        let l = a.font ? i : await Yt(i, { limitInputPixels: 4e7 }).resize(1200, 1200, { fit: "inside", withoutEnlargement: true }).png().toBuffer();
        F.writeFileSync(Q(t) + ".tmp", l), F.renameSync(Q(t) + ".tmp", Q(t));
      }
    }));
    let e = _.resolve(_.dirname(
      fe("BarlowCondensed-Regular.ttf")
    )), s = _.resolve(process.env.DATA_DIR || "./data", "fonts.conf");
    F.mkdirSync(_.dirname(s), { recursive: true }), F.writeFileSync(s, '<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><dir>' + e.replaceAll("&", "&amp;").replaceAll("<", "&lt;") + "</dir><alias><family>Arial</family><prefer><family>Barlow Condensed</family></prefer></alias></fontconfig>"), process.env.FONTCONFIG_FILE = s;
  }
  function fe(r, e = process.env.DATA_DIR || "./data") {
    let t = [_.join(e, "images", r), _.join(e, "media", r), _.join(__dirname, "assets", r), _.join(__dirname, r)].find((a) => F.existsSync(a));
    if (!t) throw Error("Image absente : " + r);
    return t;
  }
  async function Wt(r, e) {
    let s = fe(
      r,
      e
    );
    if (!me.has(s)) {
      let { loadImage: t } = require("@napi-rs/canvas");
      me.set(s, t(s));
    }
    return me.get(s);
  }
  Ye.exports = { prepare: Xt, file: fe, image: Wt, manifest: Ve };
});
var We = q((Gs, Xe) => {
  "use strict";
  var zt = require("sharp"), Kt = (r) => String(r).replace(/[&<>"']/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[e]), ie = (r) => [350, 600, 850][r];
  function Jt(r, e, s = "#FFFFFF") {
    return `
    <g transform="translate(${r},${e})">
      <ellipse
        cy="90"
        rx="85"
        ry="13"
        fill="#000"
        opacity=".3"
      />

      <path
        d="M-52 74V-16a52 52 0 0 1 104 0v90L26 54 0 77 -26 54Z"
        fill="${s}"
      />

      <path d="M-48 -50 Q-20 -130 50 -55 L78 -46 L42 -40Z" fill="#B91020"/>
      <path d="M-48 -50 Q0 -68 50 -55" stroke="#fff" stroke-width="14" stroke-linecap="round" fill="none"/>
      <circle cx="78" cy="-46" r="12" fill="#fff"/>

      <ellipse
        cx="-18"
        cy="-12"
        rx="8"
        ry="13"
        fill="#081A32"
      />

      <ellipse
        cx="18"
        cy="-12"
        rx="8"
        ry="13"
        fill="#081A32"
      />

      <ellipse
        cy="20"
        rx="10"
        ry="13"
        fill="#081A32"
      />

      <path
        d="M-45 22 -83 5M45 22 83 5"
        stroke="${s}"
        stroke-width="17"
        stroke-linecap="round"
      />
    </g>
  `;
  }
  function Qt(r, e, s = 22) {
    return `
    <g transform="translate(${r},${e})">
      <circle
        r="${s}"
        fill="#fff"
        stroke="#A7B3C2"
        stroke-width="2"
      />

      <path
        d="
          M0 -${s * 0.5}
          ${s * 0.5} -${s * 0.12}
          ${s * 0.32} ${s * 0.5}
          -${s * 0.32} ${s * 0.5}
          -${s * 0.5} -${s * 0.12}Z
        "
        fill="#081A32"
      />

      <path
        d="
          M0 -${s * 0.5} 0 -${s}
          M${s * 0.5} -${s * 0.12}
          ${s * 0.95} -${s * 0.3}
          M${s * 0.32} ${s * 0.5}
          ${s * 0.55} ${s * 0.84}
          M-${s * 0.32} ${s * 0.5}
          -${s * 0.55} ${s * 0.84}
          M-${s * 0.5} -${s * 0.12}
          -${s * 0.95} -${s * 0.3}
        "
        stroke="#081A32"
        stroke-width="3"
      />
    </g>
  `;
  }
  async function Zt(r, e = "fr", s = "normal") {
    s === "run" && (r = { ...r, phase: "waiting", shots: r.shots.slice(0, -1) });
    let t = e === "en", a = r.shots.at(-1), n = ["result", "finished"].includes(r.phase) && a && s !== "run", i = r.type === "duel", l = r.phase === "finished", u = s === "run" ? t ? "HERE COMES THE SHOT\u2026" : "LE TIREUR S\u2019\xC9LANCE\u2026" : l ? t ? "FULL TIME" : "FIN DE LA S\xC9RIE" : n ? a.goal ? t ? "GOOOAL!" : "BUUUUT !" : t ? "SAVED!" : "ARR\xCAT DU GARDIEN !" : t ? "PICK YOUR CORNER" : "CHOISIS TON C\xD4T\xC9";
    [
      "invited",
      "cancelled",
      "expired"
    ].includes(r.phase) && (u = r.phase === "invited" ? t ? "A DUEL AWAITS" : "LE DUEL T\u2019ATTEND" : t ? "DUEL CLOSED" : "DUEL TERMIN\xC9"), s === "cover" && (u = t ? "THE KEEPER IS WAITING" : "LE GARDIEN T\u2019ATTEND");
    let m = (E, C, Y) => Array.from({ length: 5 }, (Pe, B) => `
        <circle
          cx="${C + B * 37}"
          cy="${Y}"
          r="12"
          fill="${E[B] ? E[B].goal ? "#5BE9BB" : "#FF657D" : "#233B56"}"
        />

        ${E[B] ? `
              <text
                x="${C + B * 37}"
                y="${Y + 5}"
                text-anchor="middle"
                font-size="17"
                fill="#06172B"
              >${E[B].goal ? "\u2713" : "\xD7"}</text>
            ` : ""}
      `).join(""), h = r.users.map((E, C) => r.shots.filter((Y) => (!i || Y.shooter === C) && Y.goal).length), v = (E, C = 22) => Kt(E.length > C ? E.slice(0, C - 1) + "\u2026" : E), w = s === "cover" ? t ? "NO\xCBL \u2022 THE SUPPORTERS\u2019 CHALLENGE" : "NO\xCBL \u2022 LE D\xC9FI DES SUPPORTERS" : i ? `${t ? "PENALTY" : "TIR"} ${Math.min(r.shots.length + (n ? 0 : 1), 10)}/10  \u2022  ${t ? "FRIENDLY DUEL" : "DUEL AMICAL"}` : `${t ? "PENALTY" : "TIR"} ${Math.min(r.shots.length + (n ? 0 : 1), 5)}/5  \u2022  ${r.type === "training" ? t ? "TRAINING" : "ENTRA\xCENEMENT" : t ? "DAILY CHALLENGE" : "D\xC9FI DU JOUR"}`, S = n ? a.goal ? "#5BE9BB" : "#FF657D" : "#FFAF67", R = "";
    for (let E = 225; E <= 975; E += 30) R += `
      <path
        d="M${E} 250V465"
        stroke="#739AB7"
        stroke-opacity=".25"
      />
    `;
    for (let E = 250; E <= 465; E += 24) R += `
      <path
        d="M225 ${E}H975"
        stroke="#739AB7"
        stroke-opacity=".25"
      />
    `;
    let N = (t ? ["LEFT", "CENTRE", "RIGHT"] : ["GAUCHE", "CENTRE", "DROITE"]).map((E, C) => `
        <g>
          <rect
            x="${ie(C) - 103}"
            y="276"
            width="206"
            height="160"
            rx="14"
            fill="${n && a.shot === C ? S : "#1A5475"}"
            fill-opacity="${n && a.shot === C ? ".23" : ".18"}"
            stroke="${n && a.shot === C ? S : "#537C99"}"
            stroke-opacity=".7"
            stroke-dasharray="8 8"
          />

          <text
            x="${ie(C)}"
            y="458"
            text-anchor="middle"
            fill="#B4CCDC"
            font-size="14"
            letter-spacing="3"
          >${E}</text>
        </g>
      `).join(""), I;
    s === "cover" ? I = `
      <text
        x="80"
        y="605"
        fill="#FFF"
        font-size="26"
        font-weight="800"
      >${t ? "5 SHOTS. YOUR TURN." : "5 TIRS. \xC0 TOI DE JOUER."}</text>

      <text
        x="80"
        y="635"
        fill="#9CB9CF"
        font-size="17"
      >${t ? "One goal. 200 points." : "Un but. 200 points."}</text>

      <text
        x="1120"
        y="618"
        text-anchor="end"
        fill="#FFAF67"
        font-size="21"
        font-weight="800"
      >${t ? "COME BACK EVERY DAY" : "REVIENS CHAQUE JOUR"}</text>
    ` : i ? I = `
      <text
        x="70"
        y="595"
        fill="#C8D8E7"
        font-size="18"
      >${v(r.names[0], 25)}</text>

      ${m(r.shots.filter((E) => E.shooter === 0), 82, 626)}

      <text
        x="1130"
        y="595"
        text-anchor="end"
        fill="#C8D8E7"
        font-size="18"
      >${v(r.names[1], 25)}</text>

      ${m(r.shots.filter((E) => E.shooter === 1), 970, 626)}

      <text
        x="600"
        y="622"
        text-anchor="middle"
        fill="#FFFFFF"
        font-size="45"
        font-weight="800"
      >${h[0]} : ${h[1]}</text>
    ` : I = `
      <text
        x="70"
        y="600"
        fill="#C8D8E7"
        font-size="19"
      >${v(r.names[0], 30)}</text>

      ${m(r.shots, 84, 630)}

      <text
        x="1130"
        y="602"
        text-anchor="end"
        fill="#FFF"
        font-weight="800"
        font-size="40"
      >${h[0]} / 5</text>

      <text
        x="1130"
        y="630"
        text-anchor="end"
        fill="#A0B9D0"
        font-size="16"
      >${t ? "GOALS" : "BUTS"}</text>
    `;
    let M = `
    <svg
      width="1200"
      height="675"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bg" x2="0" y2="1">
          <stop stop-color="#102F50"/>
          <stop offset="1" stop-color="#030D1D"/>
        </linearGradient>

        <linearGradient id="pitch" x2="0" y2="1">
          <stop stop-color="#0A3342"/>
          <stop offset="1" stop-color="#061724"/>
        </linearGradient>

        <radialGradient id="glow">
          <stop
            stop-color="#43A9DF"
            stop-opacity=".32"
          />
          <stop
            offset="1"
            stop-color="#43A9DF"
            stop-opacity="0"
          />
        </radialGradient>
      </defs>

      <rect
        width="1200"
        height="675"
        fill="url(#bg)"
      />

      <ellipse
        cx="600"
        cy="240"
        rx="650"
        ry="300"
        fill="url(#glow)"
      />

      <path
        d="M28 0H35V675H28Z"
        fill="#E92647"
      />

      <path
        d="M1165 0H1172V675H1165Z"
        fill="#E92647"
      />

      <g font-family="Arial,Helvetica,sans-serif">
        <text
          x="70"
          y="54"
          fill="#FFF"
          font-size="21"
          font-weight="800"
          letter-spacing="6"
        >PARIS</text>

        <text
          x="1130"
          y="54"
          text-anchor="end"
          fill="#FFAF67"
          font-size="16"
          font-weight="700"
          letter-spacing="3"
        >${t ? "CHRISTMAS PENALTIES" : "LES P\xC9NALTYS DE NO\xCBL"}</text>

        <path
          d="M70 77H1130"
          stroke="#34506D"
        />

        <text
          x="600"
          y="117"
          fill="#A0B9D0"
          text-anchor="middle"
          font-size="16"
          letter-spacing="3"
        >${w}</text>

        <text
          x="600"
          y="177"
          fill="${S}"
          text-anchor="middle"
          font-size="39"
          font-weight="900"
        >${u}</text>

        <g opacity=".4">
          <path
            d="M105 225 335 420 0 420Z"
            fill="#A6D7FF"
            fill-opacity=".13"
          />

          <path
            d="M1095 225 865 420 1200 420Z"
            fill="#A6D7FF"
            fill-opacity=".13"
          />
        </g>

        <path
          d="M0 452H1200V555H0Z"
          fill="url(#pitch)"
        />

        <ellipse
          cx="600"
          cy="570"
          rx="360"
          ry="81"
          fill="none"
          stroke="#6FA3AE"
          stroke-opacity=".22"
          stroke-width="2"
        />

        ${R}
        ${N}

        <path
          d="M220 468V244H980V468"
          stroke="#D7EAF6"
          stroke-width="10"
          fill="none"
          stroke-linejoin="round"
        />

        <path
          d="M225 250H975V465H225Z"
          fill="none"
          stroke="#365A72"
          stroke-width="2"
        />

        ${Jt(n ? ie(a.dive) : 600, n ? 350 : 352)}

        ${Qt(n ? ie(a.shot) : 600, n ? a.goal ? 290 : 390 : s === "run" ? 460 : 513, n ? 17 : 22)}

        <rect
          x="50"
          y="565"
          width="1100"
          height="92"
          rx="18"
          fill="#081B30"
          stroke="#233F59"
        />

        ${I}
      </g>
    </svg>
  `;
    return zt(Buffer.from(M)).png().toBuffer();
  }
  Xe.exports = { arena: Zt };
});
var et = q((Os, Ze) => {
  "use strict";
  var { createCanvas: Je, loadImage: es, GlobalFonts: ts } = require("@napi-rs/canvas"), U = he(), { arena: ss } = We(), ge = ae(), ze = false;
  function Qe() {
    if (!ze) {
      for (let r of ["Regular", "Bold"]) ts.registerFromPath(U.file("BarlowCondensed-" + r + ".ttf"), "Barlow Condensed");
      ze = true;
    }
  }
  var y = { navy: "#061b40", red: "#a50710", gold: "#ddcf98", white: "#fff9e9", blue: "#123769" };
  function b(r, e, s, t, a = 24, n = y.white, i = 1100) {
    for (r.font = `${a >= 28 ? "bold " : ""}${a}px "Barlow Condensed",Arial,sans-serif`, r.fillStyle = n, e = psgTranslate(String(e)); r.measureText(e).width > i && e.length > 2; ) e = e.slice(0, -2) + "\u2026";
    r.fillText(e, s, t);
  }
  function $(r, e, s, t, a, n = "#061b40df", i = 14) {
    r.fillStyle = n, r.beginPath(), r.roundRect(
      e,
      s,
      t,
      a,
      i
    ), r.fill(), r.strokeStyle = "#ddcf9840", r.lineWidth = 1, r.stroke();
  }
  function ye(r, e, s, t, a, n) {
    let i = Math.min(a / e.width, n / e.height);
    r.drawImage(e, s + (a - e.width * i) / 2, t + (n - e.height * i) / 2, e.width * i, e.height * i);
  }
  async function we(r, e) {
    Qe();
    let s = Je(1200, 900), t = s.getContext("2d");
    return t.drawImage(await U.image("fond-bleu.png"), 0, 0, 1200, 900), t.fillStyle = "#03132b44", t.fillRect(0, 0, 1200, 900), t.drawImage(await U.image("logo.png"), 36, 14, 104, 104), b(t, "CALENDRIER DE L\u2019AVENT 2026", 160, 48, 27, y.gold), b(t, r.title, 160, 91, 34, y.white, 900), $(t, 1080, 23, 88, 70, y.red), b(t, String(r.day).padStart(2, "0"), 1100, 72, 40, y.gold, 70), b(t, e, 40, 145, 22, y.gold, 1110), t.fillStyle = "#ddcf9866", t.fillRect(
      40,
      165,
      1120,
      1
    ), b(t, "ICI C\u2019EST PARIS", 42, 870, 19, y.gold), b(t, "Prolonge l\u2019exp\xE9rience sur MyParis \u2197", 750, 870, 19, y.gold, 420), { cv: s, c: t };
  }
  function Ke(r) {
    return r.phase === "done" ? `${r.score} / 1 000 points` : "Partie expir\xE9e";
  }
  async function rs(r, e, s, t = "normal", a = "Supporter") {
    if (e.type === "penalty") {
      Qe();
      let l = { type: "solo", users: ["self"], names: [a], shots: e.shots, phase: e.phase === "done" ? "finished" : e.stage === "result" ? "result" : "waiting" }, u = await es(
        await ss(l, psgLanguage.getStore() || "fr", t)
      ), m = Je(1200, 675), h = m.getContext("2d");
      return h.drawImage(u, 0, 0), h.drawImage(await U.image("logo.png"), 65, 13, 50, 50), h.fillStyle = "#102b49", h.fillRect(120, 20, 220, 44), b(h, "PARIS \u2022 NO\xCBL 2026", 128, 49, 18, y.gold, 210), m.toBuffer("image/png");
    }
    let { cv: n, c: i } = await we(r, e.phase === "playing" ? ge.instructions(e.type) : Ke(e));
    if (e.type === "lineup") {
      $(i, 120, 200, 960, 600, "#0a493eea"), i.strokeStyle = "#ffffff55", i.lineWidth = 2, i.strokeRect(
        145,
        220,
        910,
        560
      ), i.beginPath(), i.moveTo(145, 200 + 600 / 2), i.lineTo(1055, 200 + 600 / 2), i.stroke(), i.beginPath(), i.arc(600, 200 + 600 / 2, 60, 0, Math.PI * 2), i.stroke(), i.strokeRect(390, 690, 420, 90), b(i, "4-3-3", 1060, 195, 24, y.gold, 100);
      let v = [
        [0.5, 0.84],
        [0.86, 0.62],
        [0.62, 0.62],
        [0.38, 0.62],
        [0.14, 0.62],
        [0.74, 0.38],
        [0.5, 0.38],
        [0.26, 0.38],
        [0.78, 0.13],
        [0.5, 0.13],
        [0.22, 0.13]
      ];
      for (let w = 0; w < 11; w++) {
        let [S, R] = v[w], P = 120 + 960 * S, N = 200 + 600 * R, I = e.players[w], M = e.stage === "show" || e.phase !== "playing";
        if ($(i, P - 105, N - 35, 210, 105, "#041c37ee", 10), M) {
          let E = await U.image(I.photo, s);
          ye(i, E, P - 37, N - 39, 74, 80), b(i, I.name, P - 94, N + 62, 18, y.white, 190);
        } else b(i, String(w + 1), P - 10, N + 7, 26, y.gold, 35), b(i, e.answers[w] || "\xC0 compl\xE9ter", P - 94, N + 62, 17, y.white, 190);
        b(i, `${w + 1}. ${I.position}`, P - 90, N + 85, 13, y.gold, 180);
      }
      return b(i, e.stage === "show" && e.phase === "playing" ? "M\xE9morise les noms et leurs postes \u2022 10 secondes" : e.phase === "done" ? `${e.corrections?.filter(
        (w) => w.ok
      ).length || 0}/11 joueurs bien plac\xE9s` : "Saisis les noms avec les boutons, puis confirme.", 180, 830, 24, y.gold, 950), n.toBuffer("image/png");
    }
    if (e.type === "maze") {
      let l = e.size, u = Math.floor(590 / l), m = 80, h = 204;
      $(i, m - 8, h - 8, u * l + 16, u * l + 16, "#030e22");
      for (let v = 0; v < l * l; v++) {
        let w = m + v % l * u, S = h + Math.floor(v / l) * u;
        i.fillStyle = e.walls.includes(v) ? "#09214a" : "#d9d2b2", i.fillRect(w + 1, S + 1, u - 2, u - 2), e.trail.includes(v) && !e.walls.includes(v) && (i.fillStyle = "#bfa34f", i.beginPath(), i.arc(w + u / 2, S + u / 2, 3, 0, Math.PI * 2), i.fill()), v === e.goal && ($(i, w + u * 0.18, S + u * 0.22, u * 0.64, u * 0.54, y.red, 2), i.fillStyle = y.gold, i.fillRect(w + u * 0.46, S + u * 0.22, u * 0.12, u * 0.54)), v === e.position && (i.fillStyle = y.red, i.beginPath(), i.arc(w + u / 2, S + u / 2, u * 0.27, 0, Math.PI * 2), i.fill(), i.fillStyle = "white", i.beginPath(), i.arc(w + u / 2, S + u / 2, u * 0.1, 0, Math.PI * 2), i.fill());
      }
      return $(i, 760, 240, 370, 340), b(i, "LA TOURN\xC9E", 790, 290, 28, y.gold, 310), b(i, `${e.budget - e.moves} d\xE9placements restants`, 790, 345, 23, y.white, 310), b(i, `${e.moves} d\xE9placements utilis\xE9s`, 790, 390, 21, y.white, 310), b(i, "Le cadeau est en bas \xE0 droite.", 790, 450, 20, y.white, 310), e.phase !== "playing" && (b(
        i,
        `${e.score}/1 000`,
        790,
        510,
        37,
        y.gold,
        310
      ), b(i, `Chemin optimal : ${e.optimal} pas`, 790, 550, 19, y.white, 310)), n.toBuffer("image/png");
    }
    if (e.type === "chrono") {
      b(i, "LES SOUVENIRS", 65, 207, 24, y.gold), b(
        i,
        "TON ORDRE \u2022 ANCIEN \u2192 R\xC9CENT",
        650,
        207,
        22,
        y.gold,
        500
      );
      for (let l = 0; l < 5; l++) {
        $(i, 50, 235 + l * 105, 520, 88), b(i, `${l + 1}. ${e.events[l].label}`, 68, 273 + l * 105, 21, y.white, 485);
        let u = e.chosen[l] !== void 0 ? e.events[e.chosen[l]] : null;
        $(i, 620, 235 + l * 105, 530, 88, e.phase === "done" ? e.corrections?.[l]?.ok ? "#145a48" : "#692530" : "#061b40df"), b(i, `${l + 1}. ${u ? u.label : "\u2026"}`, 640, 272 + l * 105, 20, y.white, 490), u && e.phase === "done" && b(i, `Attendu : ${e.corrections[l].expected}`, 640, 303 + l * 105, 16, y.gold, 490);
      }
      return n.toBuffer("image/png");
    }
    if (e.type === "memory") {
      for (let l = 0; l < 16; l++) {
        let u = e.found.includes(l) || e.flipped.includes(l) || e.phase === "done", m = 50 + l % 4 * 280, h = 205 + Math.floor(l / 4) * 145;
        $(i, m, h, 260, 130, u ? "#ddcf98" : "#082452"), u && e.content.images ? (ye(i, await U.image(e.content.images[e.cards[l]], s), m + 60, h + 4, 140, 96), b(i, e.labels[e.cards[l]], m + 14, h + 119, 19, y.navy, 230)) : u ? b(i, e.labels[e.cards[l]], m + 18, h + 77, 25, y.navy, 225) : ($(i, m + 95, h + 32, 70, 60, y.red, 6), i.fillStyle = y.gold, i.fillRect(m + 125, h + 32, 10, 60), b(i, String(l + 1), m + 13, h + 25, 17, y.gold, 35));
      }
      return b(i, `${e.pairs}/8 paires \u2022 ${e.turns} tours${e.phase === "done" ? " \u2022 " + e.score + " points" : ""}`, 65, 825, 24, y.gold), n.toBuffer("image/png");
    }
    if (["mystery", "shirts"].includes(e.type)) {
      let l = e.questions[Math.min(e.round, e.questions.length - 1)], u = await U.image(l.image, s);
      $(i, 170, 195, 860, 570, "#f6f3e9"), ye(i, u, 180, 205, 840, 550);
      let m = e.stage === "result" || e.phase !== "playing";
      if (e.type === "mystery" && !m) {
        let v = 16 + e.reveals * 16, w = ge.shuffle(Array.from({ length: 80 }, (S, R) => R), ge.rng(l.image));
        for (let S = v; S < 80; S++) {
          let R = w[S], P = 180 + R % 10 * 84, N = 205 + Math.floor(R / 10) * 68.75;
          $(
            i,
            P,
            N,
            84,
            69,
            "#e2e8ed",
            0
          ), i.fillStyle = "#fff", i.beginPath(), i.arc(P + 42, N + 34, 5, 0, Math.PI * 2), i.fill();
        }
      }
      return b(i, l.prompt, 65, 806, 25, y.gold, 1100), b(i, `Photo ${Math.min(e.round + 1, e.questions.length)}/${e.questions.length}${m ? " \u2022 Correction affich\xE9e sous le visuel" : ""}`, 65, 838, 19, y.white, 1100), n.toBuffer("image/png");
    }
    return b(i, Ke(e), 65, 420, 64, y.gold), n.toBuffer("image/png");
  }
  async function as(r) {
    let { cv: e, c: s } = await we(r, "Chaque jour, un nouveau d\xE9fi \xE0 relever."), t = await U.image("calendrier.jpg");
    return s.drawImage(t, 45, 192, 1110, 624), $(s, 60, 696, 1080, 100, "#03152cee"), b(s, r.title, 85, 739, 30, y.gold, 1020), b(s, "Joue \u2022 Gagne des points \u2022 Suis ton classement", 85, 777, 23, y.white, 1020), e.toBuffer("image/png");
  }
  async function is(r, e, s = 0) {
    let { cv: t, c: a } = await we({ day: 24, title: r }, "Classement des mini-jeux \u2022 Les pronos ne sont pas comptabilis\xE9s.");
    return e.slice(0, 10).forEach((n, i) => {
      $(
        a,
        50,
        208 + i * 59,
        1100,
        51,
        i === 0 ? y.red : "#061b40df",
        9
      ), b(a, `${s + i + 1}. ${n.name}`, 70, 242 + i * 59, 24, y.white, 870), b(a, String(n.score), 990, 242 + i * 59, 25, y.gold, 140);
    }), t.toBuffer("image/png");
  }
  Ze.exports = { board: rs, banner: as, ranking: is, palette: y };
});
var it = q((js, at) => {
  "use strict";
  var { EmbedBuilder: be, ActionRowBuilder: ve, ButtonBuilder: tt, ButtonStyle: D, AttachmentBuilder: Se } = require("discord.js"), os = se(), ns = ae(), Te = et(), oe = { parse: [] }, H = (r) => String(r).replace(
    /([\\`*_~|>])/g,
    "\\$1"
  ).replace(/@/g, "@\u200B"), k = (r, e, s = D.Secondary, t = false) => new tt().setCustomId(r).setLabel(e.slice(0, 80)).setStyle(s).setDisabled(t), x = (r) => Array.from({ length: Math.ceil(r.length / 5) }, (e, s) => new ve().addComponents(r.slice(
    s * 5,
    s * 5 + 5
  ))), Ee = (r) => new tt().setStyle(D.Link).setLabel("Prolonge l\u2019exp\xE9rience sur MyParis").setURL(r.myparis);
  function X(r, e) {
    if (r = [...r], r.length && r.at(-1).components.length < 5 ? r.at(-1).addComponents(Ee(e)) : r.push(new ve().addComponents(Ee(e))), r.length > 5) throw Error("Trop de boutons.");
    return r;
  }
  function st(r, e) {
    let s = r.state, t = (n) => `pg:s:${r.id}:${s.version}:${n}`;
    if (s.phase !== "playing") return X(x([k(`pg:l:day:${r.day}:0`, "Classement du jour"), k("pg:l:general:0:0", "Classement g\xE9n\xE9ral")]), e);
    let a = [];
    return s.type === "memory" ? (a = Array.from({ length: 4 }, (n, i) => new ve().addComponents(...Array.from({ length: 4 }, (l, u) => {
      let m = i * 4 + u, h = s.found.includes(m) || s.flipped.includes(m);
      return k(t(m), h ? s.labels[s.cards[m]] : String(m + 1), s.found.includes(m) ? D.Success : D.Secondary, h || !!s.hideAt);
    }))), a.push(...x([k(t("giveup"), "Terminer", D.Danger)])), X(a, e)) : (s.type === "maze" && (a = x(["left", "up", "down", "right"].map((n, i) => k(t(n), ["\u2190", "\u2191", "\u2193", "\u2192"][i], D.Primary)))), s.type === "penalty" && (a = s.stage === "result" ? x([k(t("next"), "Tir suivant", D.Primary)]) : x(["Gauche", "Centre", "Droite"].map((n, i) => k(t(i), n, D.Primary)))), s.type === "lineup" && (s.stage === "show" ? a = x([k(t("wait"), "Observe la composition \u2022 10 secondes", D.Secondary, true)]) : (a = x(["Gardien", "D\xE9fense", "Milieu", "Attaque"].map((n, i) => k(`pg:fill:${r.id}:${s.version}:${i}`, n, D.Primary))), a.push(...x([k(t("submit"), "Valider ma composition", D.Success)])))), s.type === "chrono" && (a = x(s.events.map((n, i) => k(t(i), `${i + 1}. ${n.label}`, D.Primary, s.chosen.includes(i)))), a.push(...x([k(t("submit"), "Confirmer mon ordre", D.Success, s.chosen.length !== 5), k(t("clear"), "Recommencer")]))), ["mystery", "shirts"].includes(s.type) && (s.stage === "result" ? a = x([k(t("next"), "Question suivante", D.Primary)]) : (a = x(s.questions[s.round].options.map((n, i) => k(
      t(i),
      n,
      D.Primary
    ))), s.type === "mystery" && a.push(...x([k(t("reveal"), "D\xE9voiler davantage", D.Secondary, s.reveals >= 4)])))), a.push(...x([k(t("giveup"), "Terminer la tentative", D.Danger)])), X(a, e));
  }
  function rt(r) {
    if (r.type === "lineup" && r.corrections) return r.corrections.map((e) => `${e.ok ? "\u2705" : "\u274C"} **${H(e.position)}** : ${H(e.answer)}${e.ok ? "" : ` \u2192 **${H(e.expected)}**`}`).join(`
`);
    if (r.type === "chrono" && r.corrections) return r.corrections.map((e, s) => `${e.ok ? "\u2705" : "\u274C"} **${s + 1}.** ${H(e.answer)}${e.ok ? "" : `
\u21B3 Attendu : **${H(e.expected)}**`}`).join(`
`);
    if (["mystery", "shirts"].includes(r.type) && r.history.length) return (r.phase === "done" ? r.history : [r.history.at(-1)]).map((s, t) => `${s.ok ? "\u2705" : "\u274C"} **${H(s.expected)}**
Ta r\xE9ponse : ${H(s.answer)} \u2022 ${s.score}/1 000
${H(s.explanation)}${s.source ? `
[Voir la source](${s.source})` : ""}`).join(`

`);
    if (r.type === "penalty" && r.shots.length) {
      let e = ["gauche", "centre", "droite"];
      return r.shots.map((s, t) => `${s.goal ? "\u26BD" : "\u{1F9E4}"} Tir ${t + 1} : **${e[s.shot]}**, gardien \xE0 **${e[s.dive]}** \u2192 ${s.goal ? "but" : "arr\xEAt"}`).join(
        `
`
      );
    }
    return r.type === "maze" && r.phase === "done" ? `Chemin optimal : **${r.optimal} d\xE9placements**.
Ton parcours : **${r.moves} d\xE9placements** sur ${r.budget} autoris\xE9s.
${r.position === r.goal ? "Cadeau atteint. 25 points retir\xE9s par d\xE9placement au-del\xE0 du chemin optimal." : "Le cadeau n\u2019a pas \xE9t\xE9 atteint avant la limite."}` : r.type === "memory" && r.phase === "done" ? `**${r.pairs}/8 paires**, en **${r.turns} tours**. Toutes les cartes sont d\xE9voil\xE9es sur le visuel.` : "";
  }
  async function ls(r, e, s, t = false) {
    return {
      embeds: [new be().setColor(11142928).setTitle(`Case ${r.day} \u2022 ${r.title}`).setDescription(r.description + `

` + (t ? "Aper\xE7u priv\xE9, sans points." : `Ouverture <t:${Math.floor(e.opens / 1e3)}:f>
Cl\xF4ture <t:${Math.floor(e.closes / 1e3)}:f>
**${s.attempts} tentative(s) class\xE9e(s), meilleur score retenu.**`)).setImage("attachment://case.png").setFooter({ text: `PSG Avent V2 \u2022 pgday:${s.year}:${r.day}` })],
      files: [new Se(await Te.banner(r), { name: "case.png" })],
      components: X(x([k(`pg:p:${r.day}:${t ? "practice" : "ranked"}`, t ? "Tester" : "Jouer / Reprendre", D.Primary, !!e.closed && !t), k(`pg:l:day:${r.day}:0`, "Classement du jour"), k("pg:l:general:0:0", "Classement g\xE9n\xE9ral")]), s),
      allowedMentions: oe
    };
  }
  async function us(r, e, s, t = "normal") {
    let a = r.state, n = rt(a), i = new be().setColor(11142928).setTitle(e.title).setDescription(a.phase === "playing" ? ns.instructions(a.type) : a.phase === "done" ? `**${a.score}/1 000 points**
${r.ranked ? "R\xE9sultat enregistr\xE9 au classement." : "Entra\xEEnement, sans points class\xE9s."}` : "Partie expir\xE9e, sans score class\xE9.").setImage("attachment://partie.png").setFooter({ text: `${r.ranked ? "Class\xE9e" : "Entra\xEEnement"} \u2022 ${r.id}` });
    if (n) {
      let l = [""];
      for (let u of n.split(`
`)) (l.at(-1) + `
` + u).length > 950 && l.push(""), l[l.length - 1] += (l.at(-1) ? `
` : "") + u;
      l.forEach((u, m) => i.addFields({ name: m ? "Suite de la correction" : a.phase === "done" ? "Tes r\xE9sultats et les bonnes r\xE9ponses" : "R\xE9sultat", value: u }));
    }
    return a.type === "lineup" && a.phase === "playing" && i.addFields({ name: "Composition", value: a.stage === "show" ? "Dix secondes pour m\xE9moriser les onze joueurs." : "Saisis tes r\xE9ponses par ligne. Tu peux les modifier avant de valider." }), { content: r.ranked ? `Tentative ${r.attempt}/${s.attempts}` : "Entra\xEEnement", embeds: [i], attachments: [], files: [new Se(await Te.board(e, a, s.data, t, r.name), { name: "partie.png" })], components: t === "run" ? X([], s) : st(r, s), allowedMentions: oe };
  }
  async function ps(r, e, { day: s = null, type: t = null, page: a = 0 } = {}) {
    let n = r.ranking(e.year, { day: s, type: t }), i = Math.max(1, Math.ceil(n.length / 10));
    a = Math.max(0, Math.min(a, i - 1));
    let l = n.slice(a * 10, a * 10 + 10), u = s ? `Classement du ${s} d\xE9cembre` : t ? os.labels[t] : "Classement g\xE9n\xE9ral", m = s ? "day" : t ? "type" : "general", h = s || t || 0;
    return { embeds: [new be().setColor(11142928).setTitle(u).setDescription(l.length ? l.map((v, w) => `**${a * 10 + w + 1}.** <@${v.uid}> \u2022 **${v.score} points** \u2022 ${v.days} d\xE9fi(s)`).join(`
`) : "Aucun r\xE9sultat class\xE9.").setImage("attachment://classement.png").setFooter({ text: `Page ${a + 1}/${i} \u2022 Mini-jeux uniquement \u2022 Les pronos sont exclus` })], attachments: [], files: [new Se(await Te.ranking(u, l, a * 10), { name: "classement.png" })], components: X(x([k(`pg:l:${m}:${h}:${a - 1}`, "Pr\xE9c\xE9dent", D.Secondary, a === 0), k(`pg:l:${m}:${h}:${a + 1}`, "Suivant", D.Secondary, a === i - 1)]), e), allowedMentions: oe };
  }
  at.exports = {
    quiet: oe,
    btn: k,
    rows: x,
    link: Ee,
    withLink: X,
    buttons: st,
    correction: rt,
    panel: ls,
    game: us,
    leaderboard: ps
  };
});
var ut = q((Fs, lt) => {
  "use strict";
  var { DatabaseSync: cs } = require("node:sqlite"), { mkdirSync: ot, readdirSync: ds, unlinkSync: ms } = require("node:fs"), ne = require("node:path"), { randomUUID: nt, randomInt: fs } = require("node:crypto"), Re = class {
    constructor(e) {
      ot(e, { recursive: true }), this.dir = e, this.db = new cs(ne.join(e, "psg-avent-v2.sqlite")), this.db.exec(`PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA busy_timeout=5000;
 CREATE TABLE IF NOT EXISTS settings(k TEXT PRIMARY KEY,v TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS days(year INTEGER,day INTEGER,channel TEXT,message TEXT,opens INTEGER,closes INTEGER,closed INTEGER DEFAULT 0,publishing INTEGER DEFAULT 0,PRIMARY KEY(year,day));
 CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,year INTEGER,day INTEGER,type TEXT,uid TEXT,name TEXT,ranked INTEGER,attempt INTEGER,state TEXT,version INTEGER,created INTEGER);
 CREATE INDEX IF NOT EXISTS sessions_member ON sessions(year,day,uid);
 CREATE TABLE IF NOT EXISTS results(id TEXT PRIMARY KEY,year INTEGER,day INTEGER,type TEXT,uid TEXT,name TEXT,score INTEGER,duration INTEGER,won INTEGER,finished INTEGER,valid INTEGER DEFAULT 1);
 CREATE INDEX IF NOT EXISTS result_rank ON results(year,day,valid,score);
 CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY,ts INTEGER,actor TEXT,action TEXT,detail TEXT);
 CREATE TABLE IF NOT EXISTS draws(year INTEGER,day INTEGER,uid TEXT,method TEXT,created INTEGER,PRIMARY KEY(year,day));
 CREATE TABLE IF NOT EXISTS lease(id INTEGER PRIMARY KEY CHECK(id=1),owner TEXT,until INTEGER);`);
    }
    tx(e) {
      this.db.exec("BEGIN IMMEDIATE");
      try {
        let s = e();
        return this.db.exec("COMMIT"), s;
      } catch (s) {
        throw this.db.exec("ROLLBACK"), s;
      }
    }
    acquire() {
      this.owner = nt(), this.tx(() => {
        let e = this.db.prepare("SELECT * FROM lease WHERE id=1").get();
        if (e && e.until > Date.now()) throw Error("Une autre instance du bot utilise d\xE9j\xE0 ce volume. Garde une seule r\xE9plique.");
        this.db.prepare("INSERT OR REPLACE INTO lease VALUES(1,?,?)").run(this.owner, Date.now() + 45e3);
      });
    }
    heartbeat() {
      if (!this.db.prepare("UPDATE lease SET until=? WHERE id=1 AND owner=?").run(Date.now() + 45e3, this.owner).changes) throw Error(
        "Verrou de stockage perdu."
      );
    }
    close() {
      this.owner && this.db.prepare("DELETE FROM lease WHERE owner=?").run(this.owner), this.db.close();
    }
    get(e, s = null) {
      let t = this.db.prepare("SELECT v FROM settings WHERE k=?").get(e);
      return t ? JSON.parse(t.v) : s;
    }
    set(e, s) {
      this.db.prepare("INSERT OR REPLACE INTO settings VALUES(?,?)").run(e, JSON.stringify(s));
    }
    log(e, s, t) {
      this.db.prepare("INSERT INTO audit(ts,actor,action,detail) VALUES(?,?,?,?)").run(
        Date.now(),
        e,
        s,
        JSON.stringify(t)
      );
    }
    day(e, s) {
      return this.db.prepare("SELECT * FROM days WHERE year=? AND day=?").get(e, s);
    }
    claimDay(e, s, t, a, n) {
      return this.tx(() => {
        let i = this.day(e, s);
        if (i?.message || i?.publishing) throw Error("Ce d\xE9fi a d\xE9j\xE0 un panneau ou une publication \xE0 v\xE9rifier. Utilise /psg statut.");
        this.db.prepare("INSERT INTO days(year,day,channel,opens,closes,publishing) VALUES(?,?,?,?,?,1) ON CONFLICT(year,day) DO UPDATE SET publishing=1,channel=excluded.channel,opens=excluded.opens,closes=excluded.closes").run(e, s, t, a, n);
      });
    }
    posted(e, s, t) {
      this.db.prepare("UPDATE days SET message=?,publishing=0 WHERE year=? AND day=?").run(t, e, s);
    }
    releaseDay(e, s) {
      this.db.prepare(
        "UPDATE days SET publishing=0 WHERE year=? AND day=?"
      ).run(e, s);
    }
    closeDay(e, s) {
      this.db.prepare("UPDATE days SET closed=1 WHERE year=? AND day=?").run(e, s);
    }
    load(e) {
      let s = this.db.prepare("SELECT * FROM sessions WHERE id=?").get(e);
      if (!s) throw Error("Partie introuvable. Reviens au panneau du jeu.");
      return s.state = JSON.parse(s.state), s;
    }
    newSession({ year: e, day: s, type: t, uid: a, name: n, ranked: i, max: l, create: u, now: m = Date.now() }) {
      return this.tx(() => {
        let h = this.db.prepare("SELECT id,state FROM sessions WHERE year=? AND day=? AND uid=? AND ranked=? ORDER BY created DESC").all(e, s, a, Number(i)).find((P) => {
          let N = JSON.parse(P.state);
          return N.phase === "playing" && N.expires > m;
        });
        if (h) return this.load(h.id);
        let v = this.db.prepare("SELECT COUNT(*) n FROM sessions WHERE year=? AND day=? AND uid=? AND ranked=1").get(e, s, a).n;
        if (i && v >= l) throw Error(`Tu as utilis\xE9 tes ${l} tentatives class\xE9es. Tu peux encore t\u2019entra\xEEner.`);
        let w = nt().replaceAll("-", "").slice(0, 16), S = i ? v + 1 : 0, R = u(w, S);
        return this.db.prepare("INSERT INTO sessions VALUES(?,?,?,?,?,?,?,?,?,?,?)").run(
          w,
          e,
          s,
          t,
          a,
          n,
          Number(i),
          S,
          JSON.stringify(R),
          R.version,
          m
        ), this.load(w);
      });
    }
    save(e, s) {
      return this.tx(() => {
        if (!this.db.prepare("UPDATE sessions SET state=?,version=? WHERE id=? AND version=?").run(JSON.stringify(e.state), e.state.version, e.id, s).changes) throw Error("Le plateau a d\xE9j\xE0 chang\xE9. Rouvre ta partie avec Reprendre.");
        let a = e.state;
        return e.ranked && a.phase === "done" && this.db.prepare("INSERT OR IGNORE INTO results(id,year,day,type,uid,name,score,duration,won,finished) VALUES(?,?,?,?,?,?,?,?,?,?)").run(e.id, e.year, e.day, e.type, e.uid, e.name, a.score, Math.max(0, a.finished - a.started), Number(a.won), a.finished), e;
      });
    }
    active() {
      return this.db.prepare("SELECT COUNT(*) n FROM sessions WHERE json_extract(state,'$.phase')='playing' AND json_extract(state,'$.expires')>?").get(Date.now()).n;
    }
    attempts(e, s, t) {
      return this.db.prepare("SELECT COUNT(*) n FROM sessions WHERE year=? AND day=? AND uid=? AND ranked=1").get(e, s, t).n;
    }
    ranking(e, {
      day: s = null,
      type: t = null
    } = {}) {
      let a = "year=? AND valid=1 AND type != 'prediction'", n = [e];
      return s && (a += " AND day=?", n.push(s)), t && (a += " AND type=?", n.push(t)), this.db.prepare(`WITH ranked AS(SELECT *,ROW_NUMBER() OVER(PARTITION BY uid,day ORDER BY score DESC,duration ASC,finished ASC,id ASC) rn FROM results WHERE ${a}), totals AS(SELECT uid,SUM(score) score,SUM(duration) duration,COUNT(*) days,MIN(finished) first FROM ranked WHERE rn=1 GROUP BY uid) SELECT totals.*, (SELECT name FROM results r WHERE r.year=? AND r.uid=totals.uid ORDER BY finished DESC LIMIT 1) name FROM totals ORDER BY score DESC,duration ASC,first ASC,uid ASC`).all(...n, e);
    }
    exportDay(e, s) {
      return this.ranking(e, { day: s });
    }
    void(e, s, t, a, n) {
      this.db.prepare("UPDATE results SET valid=0 WHERE year=? AND day=? AND uid=?").run(e, s, t), this.log(n, "invalidate", { year: e, day: s, uid: t, reason: a });
    }
    draw(e, s, t, a) {
      return this.tx(() => {
        let n = this.day(e, s);
        if (!n || !n.closed && Date.now() < n.closes) throw Error("Cl\xF4ture le d\xE9fi avant de d\xE9signer un gagnant.");
        let i = this.db.prepare("SELECT * FROM draws WHERE year=? AND day=?").get(e, s);
        if (i) return { ...i, existing: true };
        let l = this.ranking(e, { day: s });
        if (!l.length) throw Error("Aucune participation class\xE9e termin\xE9e et valide.");
        let u = t === "top" ? l[0] : l[fs(l.length)];
        return this.db.prepare("INSERT INTO draws VALUES(?,?,?,?,?)").run(e, s, u.uid, t, Date.now()), this.log(a, "draw", { year: e, day: s, method: t, uid: u.uid, candidates: l.map((m) => m.uid) }), { uid: u.uid, method: t, existing: false };
      });
    }
    async backup() {
      let e = ne.join(this.dir, "backups");
      ot(e, { recursive: true });
      let s = `psg-avent-${(/* @__PURE__ */ new Date()).toISOString().replaceAll(":", "-")}.sqlite`, t = ne.join(e, s), { backup: a } = require("node:sqlite");
      await a(this.db, t);
      for (let n of ds(e).filter((i) => i.endsWith(".sqlite")).sort().slice(0, -14)) ms(ne.join(e, n));
      return t;
    }
  };
  lt.exports = { Store: Re };
});
var mt = q((Bs, dt) => {
  "use strict";
  var { SlashCommandBuilder: Z, PermissionFlagsBits: hs, ChannelType: pt } = require("discord.js"), gs = se(), j = (r, e = true) => r.addIntegerOption((s) => s.setName("jour").setDescription("Jour de la case (1 \xE0 24)").setMinValue(1).setMaxValue(24).setRequired(e)), ct = (r) => r.addAttachmentOption((e) => e.setName("fichier").setDescription("Fichier JSON ou image selon la commande").setRequired(true)), ys = new Z().setName("psg").setDescription("Calendrier de l\u2019Avent PSG").setDefaultMemberPermissions(hs.ManageGuild).addSubcommand((r) => r.setName("config").setDescription("Choisir le salon et la publication automatique").addChannelOption((e) => e.setName("salon").setDescription(
    "Salon des animations"
  ).addChannelTypes(pt.GuildText, pt.GuildAnnouncement).setRequired(true)).addBooleanOption((e) => e.setName("automatique").setDescription("Publier automatiquement aux horaires d\xE9finis").setRequired(true))).addSubcommand(
    (r) => j(r.setName("publier").setDescription("Publier le panneau de cette case"))
  ).addSubcommand((r) => j(r.setName("apercu").setDescription("Tester en priv\xE9 sans points"))).addSubcommand((r) => j(r.setName("horaires").setDescription(
    "D\xE9placer ou fixer une case avant publication"
  )).addStringOption((e) => e.setName("ouverture").setDescription("ISO avec fuseau, ex. 2026-12-04T00:00:00+01:00").setRequired(true)).addStringOption((e) => e.setName("fermeture").setDescription(
    "ISO avec fuseau"
  ).setRequired(true))).addSubcommand((r) => ct(j(r.setName("contenu").setDescription("Importer la banque valid\xE9e pour cette case")))).addSubcommand((r) => ct(j(r.setName("image").setDescription("Ajouter une image au stock de cette case")))).addSubcommand((r) => j(r.setName("cloturer").setDescription("Fermer imm\xE9diatement une case"))).addSubcommand((r) => j(r.setName("exporter").setDescription("Exporter les r\xE9sultats et rangs"), false)).addSubcommand(
    (r) => j(r.setName("invalider").setDescription("Exclure un membre pour cette case")).addUserOption((e) => e.setName("membre").setDescription("Membre").setRequired(true)).addStringOption((e) => e.setName("motif").setDescription("Motif conserv\xE9 dans le journal").setRequired(true))
  ).addSubcommand((r) => j(r.setName("reparer").setDescription("Retrouver un panneau apr\xE8s une publication interrompue"))).addSubcommand((r) => r.setName("statut").setDescription("Voir les 24 cases et les pr\xE9requis")).addSubcommand((r) => r.setName("sauvegarde").setDescription("Sauvegarde priv\xE9e de la base")).addSubcommand((r) => r.setName("finaliser").setDescription("Figer le classement apr\xE8s toutes les cl\xF4tures et r\xE9sultats").addStringOption((e) => e.setName("confirmation").setDescription("Saisir FINALISER").setRequired(true))), ws = j(new Z().setName("jouer-psg").setDescription("Jouer ou reprendre une animation PSG"), false).addBooleanOption(
    (r) => r.setName("entrainement").setDescription("Sans score class\xE9")
  ), Es = j(new Z().setName("classement-psg").setDescription("Classement du calendrier PSG"), false).addStringOption((r) => r.setName("animation").setDescription("Filtrer une famille de jeux").addChoices(...Object.entries(gs.labels).filter(([e]) => e !== "prediction").map(([e, s]) => ({ name: s, value: e })))).addIntegerOption((r) => r.setName("page").setDescription("Page").setMinValue(1));
  dt.exports = [ys, ws, Es, new Z().setName("mon-score-psg").setDescription("Mes r\xE9sultats et mon rang"), new Z().setName("regles-psg").setDescription("Bar\xE8mes et classement du calendrier")].map((r) => r.setDMPermission(false).toJSON());
});
var { Client: bs, GatewayIntentBits: vs, Events: ke, MessageFlags: Ae, PermissionFlagsBits: ee, AttachmentBuilder: ft, ModalBuilder: Ss, TextInputBuilder: Ts, TextInputStyle: Rs, ActionRowBuilder: ks, REST: As, Routes: ht } = require("discord.js"), gt = require("node:fs"), yt = require("node:path"), Ds = require("node:http"), { config: bt, paris: Ns, parseDate: wt, epoch: Et } = Me(), te = se(), V = ae(), le = Ue(), L = it(), De = he(), { Store: vt } = ut();
function St(r) {
  return "\uFEFF" + r.map((e) => e.map((s) => {
    let t = String(s ?? "");
    return /^[=+\-@\t\r]/.test(t) && (t = "'" + t), '"' + t.replaceAll('"', '""') + '"';
  }).join(";")).join(`\r
`);
}
function Tt() {
  let r = /* @__PURE__ */ new Map();
  return async (e, s) => {
    let t = (r.get(e) || Promise.resolve()).catch(() => {
    }).then(s);
    r.set(e, t);
    try {
      return await t;
    } finally {
      r.get(e) === t && r.delete(e);
    }
  };
}
async function Ne(r, e = 2e5) {
  if (!r || r.size > e) throw Error(
    "Fichier absent ou trop grand."
  );
  let s = new URL(r.url);
  if (s.protocol !== "https:" || !["cdn.discordapp.com", "media.discordapp.net"].includes(s.hostname)) throw Error("Joindre le fichier dans Discord.");
  let t = await fetch(s, { redirect: "error", signal: AbortSignal.timeout(15e3) });
  if (!t.ok) throw Error("Pi\xE8ce jointe inaccessible.");
  let a = Buffer.from(await t.arrayBuffer());
  if (a.length > e) throw Error("Fichier trop grand.");
  return a;
}
async function Rt(r = process.env, dependencies = {}) {
  let e = bt(r);
  await De.prepare();
  let s = new vt(e.data);
  s.acquire(), s.db.exec("CREATE TABLE IF NOT EXISTS publications_i18n(year INTEGER,day INTEGER,lang TEXT,channel TEXT,message TEXT,PRIMARY KEY(year,day,lang)); CREATE TABLE IF NOT EXISTS exclusions(year INTEGER,day INTEGER,uid TEXT,PRIMARY KEY(year,day,uid))");
  let t = dependencies.client || new bs({ intents: [vs.Guilds] }), a = Tt(), n = /* @__PURE__ */ new Map(), i = false, l = false, u = 0, m = (o) => s.get("content:" + o.day, le.defaults[o.day] || { ready: true }), h = (o) => s.day(e.year, o.day), v = (o) => o.memberPermissions?.has(ee.ManageGuild) || e.staffRole && o.member?.roles?.cache?.has(e.staffRole);
  function w(o) {
    let p = te.day(o);
    if (!p || p.type === "prediction") throw Error("Cette date utilise le bot de pronostics habituel, hors classement du calendrier.");
    return p;
  }
  let S = (o) => {
    let p = h(o);
    return {
      opens: !p?.message && r.OPEN_HOUR_PARIS!==undefined ? Et(e.year,o.day,e.openHour) : p?.opens ?? Et(e.year, o.day, e.openHour),
      closes: p?.closes ?? Et(e.year, o.day, e.closeHour),
      closed: p?.closed || 0
    };
  };
  function R(o) {
    if (le.validate(o.day, m(o), o.type), !m(o).ready) throw Error("Contenu non valid\xE9.");
    let p = m(o);
    for (let f of [
      ...(p.questions || []).map((g) => g.image),
      ...(p.players || []).map((g) => g.photo),
      ...p.images || []
    ]) De.file(f, e.data);
  }
  function P(o, p) {
    let f = S(o);
    if (s.get("final", false) || !h(o)?.message || f.closed || Date.now() < f.opens || Date.now() >= f.closes) throw Error("Ce d\xE9fi est ferm\xE9 aux parties class\xE9es.");
    if (s.db.prepare("SELECT 1 FROM exclusions WHERE year=? AND day=? AND uid=?").get(e.year, o.day, p)) throw Error("Participation exclue pour ce d\xE9fi.");
  }
  function N(o, p) {
    let f = s.load(p);
    if (f.year !== e.year || f.uid !== o.user.id) throw Error("Cette partie ne t\u2019appartient pas.");
    return f.ranked && P(w(f.day), f.uid), f;
  }
  async function I(o, p, f = "normal") {
    if (await o.editReply(await L.game(p, w(p.day), e, f)), clearTimeout(n.get(p.id)), n.delete(
      p.id
    ), f === "run") return;
    let g = p.state, d = g.hideAt || (g.type === "lineup" && g.stage === "show" ? g.ready : null);
    if (d && g.phase === "playing") {
      let c = setTimeout(() => a("user:" + p.uid, async () => {
        if (i) return;
        let T = s.load(p.id), A = T.state.version;
        V.advance(T.state), A !== T.state.version && (s.save(T, A), await o.editReply(await L.game(T, w(T.day), e)).catch(() => {
        })), n.delete(p.id);
      }).catch((T) => console.error("Plateau :", T.message)), Math.max(50, d - Date.now() + 25));
      c.unref(), n.set(p.id, c);
    }
  }
  async function M(o, p, f) {
    let g = w(p);
    if (R(g), !f && !e.practice && !v(o)) throw Error("Entra\xEEnement d\xE9sactiv\xE9.");
    f && P(g, o.user.id);
    let d = s.newSession({ year: e.year, day: g.day, type: g.type, uid: o.user.id, name: o.member?.displayName || o.user.username, ranked: f, max: e.attempts, create: (T) => {
      let A = V.create(g.type, T + ":" + o.user.id, Date.now(), m(g), g.day);
      return f && (A.expires = Math.min(A.expires, S(g).closes)), A;
    } }), c = d.state.version;
    return V.advance(d.state), c !== d.state.version && s.save(d, c), I(o, d);
  }
  function targets() {
    const fr=r.GAMES_CHANNEL_ID_FR||s.get("channel",e.channel);
    return [{lang:'fr',channel:fr},{lang:'en',channel:e.channelEn}].filter(x=>x.channel);
  }
  async function dayPanel(day, hours, lang) {
    return psgLanguage.run(lang, async()=> {
      return psgPayload(await L.panel(day,hours,e));
    });
  }
  async function E(o, p = 'auto') {
    const day=te.day(o); if(!day)throw Error('Jour invalide.');
    if(day.type==='prediction')throw Error('Journée réservée à l’autre bot : aucun panneau ni relais publié.');
    if(day.type!=='prediction')R(day);
    const hours=S(day),destinations=targets();
    if(!destinations.length)throw Error('Configure les salons du calendrier.');
    if(hours.closes<=hours.opens||hours.closes<=Date.now())throw Error('Horaires de publication à corriger.');
    const previous=h(day);
    // Import the original French publication without sending it a second time.
    if(previous?.message&&targets().some(x=>x.lang==='fr'&&x.channel===previous.channel))s.db.prepare('INSERT OR IGNORE INTO publications_i18n VALUES(?,?,?,?,?)').run(e.year,o,'fr',previous.channel,previous.message);
    let urls=[],failures=[];
    for(const target of destinations) {
      const saved=s.db.prepare('SELECT * FROM publications_i18n WHERE year=? AND day=? AND lang=?').get(e.year,o,target.lang);
      if(saved?.message){urls.push('https://discord.com/channels/'+e.guild+'/'+saved.channel+'/'+saved.message);continue;}
      try {
        const ch=await t.channels.fetch(target.channel);
        if(!ch||ch.guildId!==e.guild||!ch.isTextBased()||!ch.send)throw Error('Salon '+target.lang+' invalide.');
        if(!ch.permissionsFor(t.user)?.has([ee.ViewChannel,ee.SendMessages,ee.EmbedLinks,ee.AttachFiles,ee.ReadMessageHistory]))throw Error('Permissions du salon '+target.lang+' insuffisantes.');
        const marker='pgday:'+e.year+':'+o+':'+target.lang;
        let before,found,finished=false;
        for(let page=0;page<100;page++) {
          const history=await ch.messages.fetch({limit:100,...(before?{before}:{})});
          found=history.find(m=>m.author.id===t.user.id&&m.embeds.some(x=>x.footer?.text?.includes(marker)));
          if(found||history.size<100||history.last().createdTimestamp<hours.opens-60000){finished=true;break;}
          before=history.last().id;
        }
        if(!finished)throw Error('Historique trop long : vérifier la publication avant de réessayer.');
        const payload=await dayPanel(day,hours,target.lang);
        payload.embeds=payload.embeds.map(v=>{const x=v.toJSON?v.toJSON():v;return {...x,footer:{text:'PSG Advent • '+marker}};});
        const msg=found||await ch.send({...payload,nonce:'psg'+e.year+o+target.lang,enforceNonce:true});
        s.db.prepare('INSERT OR REPLACE INTO publications_i18n VALUES(?,?,?,?,?)').run(e.year,o,target.lang,ch.id,msg.id);
        if(!h(day)?.message){
          s.db.prepare('INSERT INTO days(year,day,channel,message,opens,closes,publishing) VALUES(?,?,?,?,?,?,0) ON CONFLICT(year,day) DO UPDATE SET channel=excluded.channel,message=excluded.message,opens=excluded.opens,closes=excluded.closes,publishing=0').run(e.year,o,ch.id,msg.id,hours.opens,hours.closes);
        }
        s.log(p,'publish_'+target.lang,{day:o,message:msg.id});urls.push(msg.url);
      } catch(error){failures.push(target.lang+': '+error.message);}
    }
    if(failures.length)throw Error(failures.join(' | '));
    return urls.join('\n');
  }
  function missingPublication(day) {
    return targets().some(x=>!s.db.prepare('SELECT message FROM publications_i18n WHERE year=? AND day=? AND lang=?').get(e.year,day.day,x.lang)?.message);
  }
  async function C(o) {
    const all=s.db.prepare('SELECT * FROM publications_i18n WHERE year=? AND day=?').all(e.year,o.day);
    if(!all.length&&h(o)?.message)all.push({...h(o),lang:'fr'});
    for(const row of all){
      const payload=await dayPanel(o,S(o),row.lang);
      payload.embeds=payload.embeds.map(v=>{const x=v.toJSON?v.toJSON():v;return {...x,footer:{text:'PSG Advent • pgday:'+e.year+':'+o.day+':'+row.lang}};});
      await(await(await t.channels.fetch(row.channel)).messages.fetch(row.message)).edit({...payload,attachments:[]});
    }
  }
  async function Y(o) {
    if (!v(o)) throw Error("Commande r\xE9serv\xE9e au staff.");
    let p = o.options.getSubcommand(), f = o.options.getInteger("jour"), g = f ? w(f) : null;
    if (s.get("final", false) && !["statut", "exporter", "sauvegarde"].includes(p)) throw Error("Classement final fig\xE9.");
    if (p === "config") {
      let d = o.options.getChannel("salon");
      if (d.guildId !== e.guild) throw Error("Salon du serveur requis.");
      return s.set("channel", d.id), s.set("auto", o.options.getBoolean("automatique")), o.editReply("Salon enregistr\xE9. Publication automatique : " + (s.get("auto") ? "activ\xE9e" : "d\xE9sactiv\xE9e") + ".");
    }
    if (p === "apercu") return o.editReply(await L.panel(g, S(g), e, true));
    if (p === "publier") return o.editReply("Panneau publi\xE9 : " + await E(f, o.user.id));
    if (p === "statut") return o.editReply(te.days.map((d) => `${d.day}. ${d.type === "prediction" ? "Pronos sur l\u2019autre bot, hors classement" : h(d)?.closed ? "Ferm\xE9" : h(d)?.message ? "Publi\xE9" : h(d)?.publishing ? "Publication \xE0 v\xE9rifier" : m(d).ready ? "Pr\xEAt" : "Contenu \xE0 valider"}`).join(`
`));
    if (p === "horaires") {
      if (h(g)?.message) throw Error("Horaires fig\xE9s apr\xE8s publication.");
      let d = wt(o.options.getString("ouverture")), c = wt(o.options.getString("fermeture"));
      if (c <= d) throw Error("Fermeture apr\xE8s l\u2019ouverture requise.");
      return s.db.prepare("INSERT INTO days(year,day,opens,closes) VALUES(?,?,?,?) ON CONFLICT(year,day) DO UPDATE SET opens=excluded.opens,closes=excluded.closes").run(e.year, f, d, c), s.log(o.user.id, "hours", {
        day: f,
        opens: d,
        closes: c
      }), o.editReply("Horaires enregistr\xE9s.");
    }
    if (p === "image" || p === "contenu") {
      if (h(g)?.message) throw Error("Contenu fig\xE9 apr\xE8s publication.");
      if (p === "image") {
        let c = await Ne(
          o.options.getAttachment("fichier"),
          4e6
        ), T = require("sharp"), A = yt.join(e.data, "images"), G = `jour-${f}-${Date.now()}.png`, W = await T(c, { limitInputPixels: 2e7 }).resize(1600, 1600, { fit: "inside", withoutEnlargement: true }).png().toBuffer();
        return gt.mkdirSync(A, { recursive: true }), gt.writeFileSync(yt.join(A, G), W), o.editReply("Photo enregistr\xE9e : " + G + `
Utilise ce nom dans le JSON de contenu.`);
      }
      let d = JSON.parse((await Ne(o.options.getAttachment("fichier"))).toString("utf8"));
      return le.validate(f, d, g.type), s.set("content:" + f, d), s.log(o.user.id, "content", { day: f }), o.editReply(
        "Contenu enregistr\xE9. Tester avec /psg apercu."
      );
    }
    if (p === "cloturer") {
      if (!h(g)?.message) throw Error("D\xE9fi non publi\xE9.");
      return s.closeDay(e.year, f), await C(g), o.editReply("D\xE9fi ferm\xE9.");
    }
    if (p === "invalider") {
      let d = o.options.getUser("membre").id;
      return s.tx(() => {
        s.db.prepare("INSERT OR IGNORE INTO exclusions VALUES(?,?,?)").run(e.year, f, d), s.void(e.year, f, d, o.options.getString("motif"), o.user.id);
      }), o.editReply("R\xE9sultats exclus et nouvelle tentative class\xE9e bloqu\xE9e.");
    }
    if (p === "exporter") {
      let d = s.ranking(e.year, { day: f });
      return o.editReply({ content: "Classement des mini-jeux uniquement. Les pronos sont exclus.", files: [new ft(Buffer.from(St([["rang", "discord_id", "pseudo", "points", "defis", "duree_ms"], ...d.map((c, T) => [T + 1, c.uid, c.name, c.score, c.days, c.duration])])), { name: "classement-psg.csv" })] });
    }
    if (p === "sauvegarde") return o.editReply({ content: "Sauvegarde priv\xE9e de la base. Conserver aussi le volume et les m\xE9dias.", files: [new ft(await s.backup())] });
    if (p === "reparer") {
      let d = h(g);
      if (!d) throw Error("Pas de publication en attente.");
      if (d.message) return o.editReply(`https://discord.com/channels/${e.guild}/${d.channel}/${d.message}`);
      let c = await t.channels.fetch(d.channel), T = await c.messages.fetch({ limit: 100 }), A = T.find((G) => G.author.id === t.user.id && G.embeds.some((W) => W.footer?.text?.includes(`pgday:${e.year}:${f}`)));
      if (!A)
        throw Error("Panneau non retrouv\xE9. V\xE9rifier le salon avant tout d\xE9blocage.");
      return s.posted(e.year, f, A.id), o.editReply("Panneau retrouv\xE9 : " + A.url);
    }
    if (p === "finaliser") {
      if (o.options.getString("confirmation") !== "FINALISER") throw Error("Saisir FINALISER.");
      let d = te.playable.filter((c) => !h(c)?.message || !h(c).closed && Date.now() < h(c).closes);
      if (d.length) throw Error("D\xE9fis encore \xE0 terminer : " + d.map((c) => c.day).join(", "));
      return s.set("final", true), s.log(o.user.id, "finalize", {}), o.editReply("Classement final fig\xE9 sur 19 mini-jeux. Les pronos sont exclus.");
    }
  }
  async function Pe(o) {
    if (!o.inGuild() || o.guildId !== e.guild) return;
    if (o.isChatInputCommand()) return ["psg", "jouer-psg", "classement-psg", "mon-score-psg", "regles-psg"].includes(o.commandName) ? (await o.deferReply({ flags: Ae.Ephemeral }), a("user:" + o.user.id, async () => {
      if (o.commandName === "psg") return Y(o);
      if (o.commandName === "jouer-psg") return M(o, o.options.getInteger("jour") || Number(Ns().day), !o.options.getBoolean("entrainement"));
      if (o.commandName === "classement-psg") return o.editReply(await L.leaderboard(s, e, { day: o.options.getInteger("jour"), type: o.options.getString("animation"), page: (o.options.getInteger("page") || 1) - 1 }));
      if (o.commandName === "mon-score-psg") {
        let c = s.ranking(e.year), T = c.findIndex((A) => A.uid === o.user.id);
        return o.editReply({ content: T < 0 ? "Aucun score class\xE9." : psgLanguage.getStore()==="en" ? `You rank ${T+1}/${c.length} with ${c[T].score} points across ${c[T].days} challenge(s).` : `Tu es ${T + 1}/${c.length} avec ${c[T].score} points sur ${c[T].days} d\xE9fi(s).`, components: L.withLink([], e) });
      }
      if(psgLanguage.getStore()==='en')return o.editReply({content:`**PSG Advent Calendar • 19 ranked mini-games**
${e.attempts} ranked attempt(s) per challenge. Your best valid completed score counts. Up to 1,000 points per challenge and 19,000 overall.
Maze: 1,000 points for the shortest route, minus 25 per extra move. Memory: 1,000 points in eight turns, minus 20 per extra turn, minimum 500 when completed. Penalties: five shots, 200 points per goal. Line-up: points proportional to correctly placed players. Timeline: 200 points per correct position. Mystery: up to 1,000 points per photo, minus 200 per extra reveal; final score is the average. Shirts: points proportional to correct seasons.
Answers are shown after the game. Expired runs and practice do not earn ranked points.
Ties: total points, cumulative duration, first result time, then Discord ID. Prizes are confirmed by staff.
**French and English channels share the same attempts and leaderboard. Predictions use the separate bot and are excluded. Points are not synchronized with MyParis.**`,components:L.withLink([],e)});
      return o.editReply({ content: `**Calendrier PSG \u2022 19 mini-jeux class\xE9s**
${e.attempts} tentative(s) class\xE9e(s) par d\xE9fi, meilleur score retenu. 1 000 points maximum par case, 19 000 au g\xE9n\xE9ral.
Labyrinthe : 1 000 points au chemin optimal, -25 par pas suppl\xE9mentaire. Memory : 1 000 points en huit tours, -20 par tour suppl\xE9mentaire, minimum 500 si termin\xE9. P\xE9naltys : cinq tirs, 200 points par but. Compo : onze postes, score proportionnel aux r\xE9ponses justes. Chronologie : 200 points par position correcte. Myst\xE8re : jusqu\u2019\xE0 1 000 par photo, -200 par d\xE9voilement ; moyenne des questions. Maillots : proportion de saisons trouv\xE9es.
Les corrections apparaissent en fin de jeu. Une partie expir\xE9e ne rapporte aucun point. L\u2019entra\xEEnement ne compte pas.
\xC9galit\xE9s : points, dur\xE9e cumul\xE9e, date du premier r\xE9sultat, puis ID Discord. Le staff valide les \xE9ventuels lots.
**Les pronos utilisent l\u2019autre bot et ne comptent pas ici.** Les points ne sont pas synchronis\xE9s avec MyParis.`, components: L.withLink([], e) });
    })) : void 0;
    if (!(o.isButton() || o.isModalSubmit()) || !o.customId.startsWith("pg:")) return;
    let [, p, f, g, d] = o.customId.split(":");
    return o.isButton() && p === "fill" ? a("user:" + o.user.id, async () => {
      let c = N(o, f), T = c.state.version;
      if (V.advance(c.state), T !== c.state.version && s.save(c, T), c.state.phase !== "playing" || c.state.stage !== "answer") throw Error("Attends la fin des dix secondes.");
      if (c.state.version !== Number(g)) throw Error("Le terrain a chang\xE9. Rouvre ta partie.");
      let A = [[0], [1, 2, 3, 4], [5, 6, 7], [8, 9, 10]], G = A[Number(d)];
      if (!G) throw Error(
        "Groupe invalide."
      );
      let W = new Ss().setCustomId(`pg:form:${f}:${c.state.version}:${d}`).setTitle(["Gardien", "D\xE9fense", "Milieu", "Attaque"][Number(d)]);
      for (let J of G) {
        let Ie = new Ts().setCustomId("p" + J).setLabel(`${J + 1}. ${c.state.players[J].position}`).setStyle(Rs.Short).setMaxLength(60).setRequired(false);
        c.state.answers[J] && Ie.setValue(c.state.answers[J]), W.addComponents(new ks().addComponents(Ie));
      }
      return o.showModal(W);
    }) : (p === "p" || p === "l" || o.isModalSubmit() ? await o.deferReply({ flags: Ae.Ephemeral }) : await o.deferUpdate(), a("user:" + o.user.id, async () => {
      if (p === "p") return M(o, Number(f), g === "ranked");
      if (p === "l") return o.editReply(await L.leaderboard(s, e, { day: f === "day" ? Number(g) : null, type: f === "type" ? g : null, page: Number(d) || 0 }));
      if (p === "s" || p === "form") {
        let c = N(o, f), T = c.state.version;
        if (V.advance(c.state), c.state.version !== Number(g) || c.state.phase !== "playing") return T !== c.state.version && s.save(c, T), I(o, c);
        if (p === "form") {
          let A = {};
          for (let G of [[0], [1, 2, 3, 4], [5, 6, 7], [8, 9, 10]][Number(d)] || []) A[G] = o.fields.getTextInputValue("p" + G);
          c.state = V.fillLineup(c.state, Number(d), A);
        } else c.state = V.act(c.state, d);
        return s.save(c, T), p === "s" && c.state.type === "penalty" && [0, 1, 2].includes(Number(d)) && (await I(o, c, "run"), await new Promise((A) => setTimeout(A, 650))), I(o, c);
      }
    }));
  }
  t.on(ke.InteractionCreate, (raw) => psgLanguage.run(raw.channelId===e.channelEn ? "en" : targets().some(x=>x.lang==="fr"&&x.channel===raw.channelId) ? "fr" : raw.locale?.startsWith("en") ? "en" : "fr", ()=> {const o=psgInteraction(raw); return Pe(o).catch(async (p) => {
    let f = String(p.message).replaceAll(e.token, "[secret]");
    console.error(f);
    let g = { content: f.slice(0, 1600), flags: Ae.Ephemeral, components: L.withLink([], e), allowedMentions: L.quiet };
    try {
      o.deferred || o.replied ? await o.followUp(g) : await o.reply(g);
    } catch {
    }
  });}));
  async function B() {
    if (!(i || l || !t.isReady())) {
      l = true;
      try {
        for (let o of te.playable) {
          let p = h(o), f = S(o);
          if (p?.message && !p.closed && Date.now() >= f.closes && (s.closeDay(e.year, o.day), await C(o).catch(() => {
          })), !s.get("final", false) && (r.AUTO_PUBLISH===undefined?s.get("auto",e.auto):e.auto) && missingPublication(o) && !p?.closed && Date.now() >= f.opens && Date.now() < f.closes) try {
            await E(o.day);
          } catch (g) {
            console.error("Case " + o.day + " : " + g.message);
          }
        }
        Date.now() - u > 216e5 && (await s.backup(), u = Date.now());
      } finally {
        l = false;
      }
    }
  }
  let xe = setInterval(() => {
    try {
      s.heartbeat();
    } catch {
      K();
    }
  }, 15e3), Ce = setInterval(() => B().catch((o) => console.error(o.message)), 3e4);
  xe.unref(), Ce.unref(), t.once(ke.ClientReady, () => {
    console.log("PSG Avent V2 pr\xEAt \u2022 19 mini-jeux \u2022 pronos exclus."), B().catch((o) => console.error(o.message));
  }), t.on(ke.Error, (o) => console.error(o.message));
  let At = r.PORT ? Ds.createServer((o, p) => {
    p.writeHead(t.isReady() ? 200 : 503), p.end(JSON.stringify(
      { ready: t.isReady() }
    ));
  }).listen(Number(r.PORT), "0.0.0.0") : null;
  function K() {
    if (!i) {
      i = true, clearInterval(xe), clearInterval(Ce);
      for (let o of n.values()) clearTimeout(o);
      At?.close(), t.destroy(), s.close();
    }
  }
  process.once(
    "SIGTERM",
    K
  ), process.once("SIGINT", K);
  try {
    await t.login(e.token);
  } catch (o) {
    throw K(), o;
  }
  return { client: t, store: s, shutdown: K, tick:B, publish:E, missingPublication };
}
async function kt() {
  let r = bt(), e = new As({ version: "10" }).setToken(r.token), s = await e.get(ht.user("@me"));
  await e.put(ht.applicationGuildCommands(s.id, r.guild), { body: mt() }), console.log("Commandes PSG V2 enregistr\xE9es.");
}
require.main === module && (process.argv.includes("--register") ? kt() : Rt()).catch((r) => {
  console.error(r.message), process.exitCode = 1;
});
module.exports = { run: Rt, register: kt, csv: St, locks: Tt, attachment: Ne, _test: { G: V, D: le, C: te, UI: L, Store: vt, media: De, render:et(), translate:psgTranslate, language:psgLanguage, payload:psgPayload, config:bt } };
