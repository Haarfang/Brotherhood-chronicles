// Les choix et leurs conséquences sont définis ici, indépendamment du moteur.
window.STORY = {
  arrival: {
    title: "L'auberge du Dernier Repos",
    text: "Vous poussez la lourde porte de l'auberge du Dernier Repos. Une vague de chaleur vous accueille. Des bardes font danser les voyageurs, les chopes s'entrechoquent, des rires éclatent autour des tables et des mercenaires s'affrontent aux dés. Au fond de la salle, un voyageur reçoit les candidats à son étrange mission.",
    prompt: "Que faites-vous ?",
    choices: [
      { title: "Observer", symbol: "◉", image: "observe", description: "Étudier le mystérieux voyageur.", result: "Le voyageur porte un manteau usé et garde un parchemin retourné sur la table. Il semble particulièrement attentif aux personnes qui attendent leur tour.", next: "queue" },
      { title: "Écouter", symbol: "♬", image: "listen", description: "Tendre l'oreille aux conversations.", result: "« Une récompense pareille ? C'est trop beau pour être vrai… » murmure un mercenaire. Un autre candidat quitte la salle en secouant la tête.", next: "queue" },
      { title: "Approcher", symbol: "✧", image: "approach", description: "Prendre place dans la file.", result: "Vous vous avancez jusqu'à la file. Un candidat devant vous essaie de négocier sa récompense. L'attente risque de se prolonger.", next: "queue" }
    ]
  },
  queue: {
    title: "L'attente se prolonge",
    text: "Vous prenez votre place dans la file. Un candidat vous précède, absorbé dans une longue négociation. Derrière vous, un mercenaire impatient tapote le sol de sa botte. Les musiciens entament une nouvelle danse.",
    prompt: "Comment passez-vous le temps ?",
    choices: [
      { title: "Siffler", symbol: "♫", image: "listen", description: "Siffler un air de taverne.", result: "Un barde vous entend et reprend votre mélodie. Quelques clients tapent dans leurs mains. Le mercenaire derrière vous grogne : « Par les dieux, encore un ménestrel ! »", next: "meeting" },
      { title: "Soupirer", symbol: "≋", image: "observe", description: "Manifester votre impatience.", result: "Le candidat devant vous se retourne. « Vous êtes pressé de devenir riche, vous aussi ? » L'aubergiste ricane : « Si c'est pour attendre, je peux vous servir une chope. »", next: "meeting" },
      { title: "Insulter", symbol: "⚡", image: "approach", description: "Lancer une pique aux candidats.", result: "« Vous négociez ou vous attendez que votre barbe pousse ? » Le mercenaire éclate de rire, tandis que le candidat devant vous vous adresse un regard furieux. « On règlera ça dehors, l'artiste ! »", next: "meeting" }
    ]
  },
  queueSecond: {
    title: "Une file interminable",
    text: "Plusieurs candidats vous précèdent. Des voix s'élèvent au fond de la salle : « Une expédition ? » — « Et combien exactement ? » Un homme quitte la file en marmonnant. Vous avancez d'un pas.",
    prompt: "Comment réagissez-vous ?",
    choices: [
      { title: "Siffler", symbol: "♫", image: "listen", description: "Accompagner la musique du barde.", result: "Une serveuse reprend votre air en traversant la salle. Un homme impatient proteste : « Par pitié, pas de concert dans la file ! »", next: "queueLast" },
      { title: "Soupirer", symbol: "≋", image: "observe", description: "Faire entendre votre impatience.", result: "Le candidat devant vous soupire à son tour. « Je suis arrivé avant la deuxième chanson. Le barde en est à sa sixième. »", next: "queueLast" },
      { title: "Insulter", symbol: "⚡", image: "approach", description: "Lancer une pique aux candidats.", result: "« Même une tortue naine avancerait plus vite ! » Un grand gaillard vous fusille du regard. Son voisin, lui, manque de renverser sa chope en riant.", next: "queueLast" }
    ]
  },
  queueLast: {
    title: "Encore quelques instants",
    text: "La file se réduit. Vous entendez le voyageur dire : « La récompense sera à la hauteur de vos attentes. » Un autre aventurier termine son entretien à la table du voyageur. Votre tour approche.",
    prompt: "Que faites-vous en attendant ?",
    choices: [
      { title: "Siffler", symbol: "♫", image: "listen", description: "Attirer l'attention du barde.", result: "Le barde s'incline dans votre direction. Le voyageur vous remarque enfin et vous fait un signe de la main.", next: "meetingSecond" },
      { title: "Soupirer", symbol: "≋", image: "observe", description: "Prendre votre mal en patience.", result: "L'aubergiste vous rassure : « Courage ! C'est bientôt à vous. » Quelques secondes plus tard, le voyageur vous appelle.", next: "meetingSecond" },
      { title: "Insulter", symbol: "⚡", image: "approach", description: "Railler cette lenteur légendaire.", result: "« On aura le temps de voir pousser une forêt ! » Le voyageur lève les yeux, amusé. « J'espère que votre patience est à la hauteur de votre répartie. Approchez. »", next: "meetingSecond" }
    ]
  },
  // L'entrée de chaque aventurier converge vers le même entretien.
  meetingSecond: {
    title: "Enfin votre tour",
    text: "Le dernier candidat s'éloigne en marmonnant. Le premier aventurier a quitté la table du voyageur pour s'installer un peu plus loin. L'homme vous fait signe d'approcher.",
    prompt: "",
    choices: [],
    next: "interview"
  },
  meeting: {
    title: "Votre tour est arrivé",
    text: "Le candidat qui vous précède quitte la table en marmonnant quelques mots incompréhensibles. Le voyageur vous fait signe d'approcher.",
    prompt: "",
    choices: [],
    next: "interview"
  },
  interview: {
    title: "Un regard persistant",
    text: "L'homme termine sa chope, vous examine des bottes jusqu'au visage, s'attardant sur votre équipement. [REMARQUE] — Asseyez-vous, [NOM]. J'ai quelques questions à vous poser.",
    choices: [], next: "motivation"
  },
  motivation: {
    title: "Les trois portes du destin",
    text: "— Au terme d'un long voyage, vous arrivez devant trois portes. Derrière la première repose de quoi satisfaire tous vos désirs, mais aucun barde ne chantera jamais votre nom. Derrière la deuxième, votre nom traversera les siècles, mais vos poches resteront vides. Derrière la troisième se trouvent les réponses aux plus grands mystères de ce monde, mais personne ne reconnaîtra jamais votre génie. Vous ne possédez qu'une seule clé.",
    prompt: "Quelle porte ouvrirez-vous ?", profileKey: "motivation",
    choices: [
      {title:"La porte d'or",image:"porte-or",value:"richesse",description:"La richesse",result:"— La richesse peut prendre toutes sortes de formes, et vous ne serez pas déçu.",next:"jugement"},
      {title:"La porte de fer",image:"porte-fer",value:"gloire",description:"La renommée",result:"— « Renommée, renommée, qui es-tu, renommée ? » chantait un ancien barde. Prenez garde, car elle nous pousse très souvent au-delà de nos limites.",next:"jugement"},
      {title:"La porte des runes",image:"porte-runes",value:"savoir",description:"Le savoir",result:"Loïc esquisse un sourire. — Le savoir est une arme redoutable, mais certains sacrifices en valent-ils la peine ?",next:"jugement"}
    ]
  },
  jugement: {
    title:"Le silence des pierres",
    text:"Loïc hoche lentement la tête, puis fait tourner sa chope entre ses mains. — Intéressant… Mais permettez-moi de vous soumettre une autre énigme.\n\n— Un voyageur s'aventurait autrefois sur les terres d'un royaume oublié. Au détour d'un chemin, il découvrit un pont. Sur les pierres était gravée une étrange inscription : « Celui qui emprunte ce passage sans en comprendre la raison pourrait regretter d'avoir atteint l'autre rive. » Le voyageur disposait de trois objets, mais ne pouvait en utiliser qu'un seul : une épée, une lanterne et une cloche.",
    prompt:"Lequel auriez-vous choisi ?",profileKey:"jugement",
    choices:[
      {title:"L'épée",image:"epee",value:"affronter",description:"Se préparer à l'inconnu.",result:"— Le fer rassure celui qui le porte. Mais toutes les batailles ne méritent pas d'être menées.",next:"trial"},
      {title:"La lanterne",image:"lanterne",value:"observer",description:"Éclairer ce qui demeure invisible.",result:"— Une simple flamme suffit parfois à dissiper des siècles de ténèbres.",next:"trial"},
      {title:"La cloche",image:"cloche",value:"dialoguer",description:"Signaler sa présence et attendre une réponse.",result:"— Voilà un choix peu commun. Encore faut-il savoir écouter lorsque le silence vous répond.",next:"trial"}
    ]
  },
  trial:{
    title:"La preuve par les actes",
    text:"Loïc acquiesce, termine sa chope et la repose sur la table. — Je commence à mieux vous cerner. Les paroles sont une chose, les actes en sont une autre. Il est temps de passer à la pratique. Je vous propose trois épreuves. Libre à vous de choisir celle qui vous permettra de me convaincre de votre valeur, [NOM].",
    prompt:"De quoi êtes-vous capable ?",profileKey:"epreuve",
    choices:[
      {title:"Le bras de fer",image:"bras",value:"force",description:"Défier un mercenaire.",result:"Loïc vous conduit vers un colosse qui fait craquer ses doigts. — À vous de jouer !",next:"arm"},
      {title:"Le coffre magique",image:"coffre",value:"coffre",description:"Briser le sceau enchanté.",result:"Le voyageur dépose un petit coffre sur la table. Trois runes s'illuminent.",next:"chest"},
      {title:"Le défi des ombres",image:"ombres",value:"ombres",description:"Prouver votre discrétion.",result:"Loïc désigne un mercenaire. — Rapportez-moi sa bourse sans qu'il ne remarque quoi que ce soit.",next:"shadow"}
    ]
  },
  arm:{
    title:"Le bras de fer",text:"Le colosse verrouille sa main autour de la vôtre. Des clients se rassemblent et commencent à parier.",prompt:"Choisissez votre approche",
    choices:[
      {title:"Force brute",image:"bras",description:"Tout donner.",action:"arm",bonus:1},
      {title:"Résister",image:"epee",description:"Tenir bon.",action:"arm",bonus:2},
      {title:"Feinter",image:"ombres",description:"Surprendre votre adversaire.",action:"arm",bonus:0}
    ]
  },
  chest:{
    title:"Le coffre enchanté",text:"Une inscription devient lisible : « Je nais dans l'obscurité, je danse sans pieds, je dévore sans bouche et l'eau me fait taire. Quel est mon nom ? » Trois runes apparaissent.",prompt:"Touchez une rune",
    choices:[
      {title:"La flamme",image:"lanterne",description:"Rune de feu.",action:"chest",success:true},
      {title:"La pierre",image:"porte-runes",description:"Rune de terre.",action:"chest",success:false},
      {title:"Le vent",image:"cloche",description:"Rune d'air.",action:"chest",success:false}
    ]
  },
  shadow:{
    title:"Le défi des ombres",text:"Le mercenaire rit à gorge déployée avec ses compagnons. La salle est animée. Loïc vous observe, l'air innocent.",prompt:"Choisissez votre approche",
    choices:[
      {title:"La discrétion",image:"ombres",description:"Tenter votre chance.",action:"shadow",bonus:2},
      {title:"La diversion",image:"listen",description:"Jouer avec l'agitation de la salle.",action:"shadow",bonus:3},
      {title:"L'audace",image:"approach",description:"Se fier à votre chance.",action:"shadow",bonus:0}
    ]
  },
  betrayal:{
    title:"Une récompense inattendue",text:"Vous déposez la bourse sur la table, triomphant. Loïc l'examine, sourit, puis se lève brusquement. — AU VOLEUR ! CET HOMME VIENT DE DÉROBER VOTRE BOURSE !",
    prompt:"La salle explose dans une bagarre générale !",
    choices:[
      {title:"Se défendre",image:"epee",description:"Faire face à la foule.",result:"Une chope traverse la salle. Vous êtes débordé par la foule, roué de coups, puis jeté dehors.",next:"gameover"},
      {title:"S'expliquer",image:"dialoguer",description:"Protester contre la trahison.",result:"Personne ne vous entend au milieu du vacarme. Vous êtes maîtrisé, passé à tabac et expulsé de l'auberge.",next:"gameover"},
      {title:"Prendre la fuite",image:"ombres",description:"Échapper au chaos.",result:"Un tabouret vous barre le chemin. Les clients vous rattrapent, vous passent à tabac et vous jettent dehors.",next:"gameover"}
    ]
  },
  caught:{
    title:"Pris la main dans le sac",
    text:"Le mercenaire vous saisit brusquement par le poignet et vous arrache sa bourse. — AU VOLEUR ! Regardez-moi ce misérable ! La musique s'interrompt, les clients se lèvent et plusieurs chopes se renversent. Vous cherchez Loïc du regard, mais il continue de siroter sa chope comme si de rien n'était.",
    prompt:"La salle explose dans une bagarre générale !",
    choices:[
      {title:"Se défendre",image:"epee",description:"Faire face aux mercenaires.",result:"Vous tentez de vous défendre, mais les clients vous encerclent. Submergé par le nombre, vous êtes roué de coups, puis jeté dehors.",next:"gameoverFailed"},
      {title:"S'expliquer",image:"dialoguer",description:"Tenter de convaincre le mercenaire.",result:"— C'était une épreuve ! criez-vous. Le mercenaire n'en croit pas un mot. La foule vous passe à tabac avant de vous expulser de l'auberge.",next:"gameoverFailed"},
      {title:"Prendre la fuite",image:"ombres",description:"Essayer de rejoindre la sortie.",result:"Vous tentez de vous frayer un chemin jusqu'à la porte, mais les clients vous rattrapent. Après une pluie de coups, ils vous jettent dans la rue.",next:"gameoverFailed"}
    ]
  },
  gameover:{
    title:"GAME OVER",text:"Vous avez réussi votre mission. Malheureusement, votre employeur était un imbécile. Cause de votre défaite : excès de confiance.",
    choices:[],end:true,retry:true,button:"Retenter votre chance",background:"black",gameover:true
  },
  gameoverFailed:{
    title:"GAME OVER",text:"Vous voilà dans la rue, quelques bleus de plus et aucune récompense. Votre aventure s'achève avant même d'avoir commencé. Cause de votre défaite : un manque de discrétion.",
    choices:[],end:true,retry:true,button:"Retenter votre chance",background:"black",gameover:true
  },
  recruitment:{
    title:"Vous êtes engagé",text:"Loïc prend une plume et inscrit votre nom. — Très bien, [NOM]. Je pense que nous pourrions faire affaire. Prenez une chope à mes frais. Il me reste encore une personne à recruter.",choices:[],next:"assembly"
  },
  recruitmentSecond:{
    title:"La compagnie est au complet",text:"Loïc inscrit votre nom. — Très bien, [NOM]. Je pense que nous pourrions faire affaire. Permettez-moi de vous présenter votre futur compagnon de route.",choices:[],next:"companion"
  },
  assembly:{
    title:"Deux aventuriers",text:"Depuis votre table, vous voyez le voyageur accueillir un dernier candidat. Les rires et la musique couvrent leur conversation. Quelques instants plus tard, ils vous rejoignent. — Bien ! Il semblerait que nous soyons enfin au complet.",choices:[],next:"companion"
  },
  companion:{
    title:"Votre compagnon de route",text:"[COMPAGNON_INTRO] Loïc jette un coup d'œil autour de lui. — Certaines affaires méritent de ne pas être entendues par toutes les oreilles de cette auberge. Suivez-moi.",choices:[],next:"privateRoom",portrait:"companion"
  },
  privateRoom:{
    title:"À l'abri des oreilles indiscrètes",text:"Vous traversez la foule, passez derrière le comptoir et empruntez un étroit couloir. Loïc pousse une lourde porte. Le vacarme de l'auberge s'étouffe. Seuls quelques chandeliers éclairent une table de chêne. Il ferme la porte et déroule une carte.",choices:[],next:"mission",background:"private"
  },
  mission:{
    title:"Le marché du voyageur",text:"— Je vais aller droit au but. Je cherche à pénétrer dans la demeure d'un dragon et à m'emparer de son trésor. Deux fragments d'un artefact ancien, la Clé d'Astralys, permettent d'en ouvrir les portes. Le premier se trouve dans un sanctuaire forestier, le second dans les vestiges d'une ancienne forteresse naine au Nord.",
    prompt:"Quelle est votre réaction ?",background:"private",
    choices:[
      {title:"La récompense",image:"richesse",description:"Demander ce que rapporte l'expédition.",result:"— Imaginez pouvoir vous offrir tout ce dont vous avez toujours rêvé. Des terres, un château, une vie entière sans avoir à vous soucier du lendemain. Voilà le genre de récompense dont nous parlons.",next:"accept"},
      {title:"Les reliques",image:"porte-runes",description:"Examiner la carte.",result:"— Sans les fragments, les protections de la demeure sont infranchissables. Voilà pourquoi notre route commence dans les bois.",next:"accept"},
      {title:"Les dangers",image:"epee",description:"Interroger Loïc sur les risques.",result:"— Je ne prétendrai pas qu'une telle expédition soit sans danger. Mais ensemble, nous avons de meilleures chances.",next:"accept"}
    ]
  },
  accept:{
    title:"Le début d'une alliance",text:"Loïc replie le parchemin et vous tend la main. Votre compagnon acquiesce. — Alors, [NOM], partez-vous avec nous ?",choices:[],next:"end",button:"Accepter la mission",background:"private"
  },
  end:{
    title:"La route vous attend",text:"— Parfait ! Nous partirons à l'aube. Profitez de cette soirée, les prochaines risquent d'être moins agréables.\n\nFin de l'acte I — La suite de l'aventure vous attend.",choices:[],end:true,background:"private"
  },
  profile:{
    title:"Votre légende commence ici",text:"[NOM], voici votre personnage. [CLASSE]",portrait:"hero",choices:[],next:"city",button:"Entrer dans l'aventure"
  },
  city:{
    title:"L'appel de la fortune",text:"[INTRO] Un parchemin placardé dans les rues attire votre attention : « Recherche aventuriers pour une expédition exceptionnelle. Récompense considérable garantie. Rendez-vous à l'auberge du Dernier Repos. »",choices:[],next:"arrival",button:"Entrer dans l'auberge"
  }
};
