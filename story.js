
// Les choix et leurs conséquences sont définis ici, indépendamment du moteur.
window.STORY = {
  arrival: {
    title: "L'auberge du Dernier Repos",
    text: "Depuis plusieurs jours, une annonce est placardée dans les rues du royaume : « Recherche aventuriers pour une expédition exceptionnelle. Récompense considérable garantie. » Attiré par la promesse, vous poussez la lourde porte de l'auberge. Des bardes font danser les voyageurs, les chopes s'entrechoquent, des rires éclatent autour des tables et des mercenaires s'affrontent aux dés. Au fond de la salle, un voyageur reçoit les candidats à son étrange mission.",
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
    text: "La file se réduit. Vous entendez le voyageur dire : « La récompense sera à la hauteur de vos attentes. » Un autre aventurier vient de s'asseoir à sa table. Votre tour approche.",
    prompt: "Que faites-vous en attendant ?",
    choices: [
      { title: "Siffler", symbol: "♫", image: "listen", description: "Attirer l'attention du barde.", result: "Le barde s'incline dans votre direction. Le voyageur vous remarque enfin et vous fait un signe de la main.", next: "meetingSecond" },
      { title: "Soupirer", symbol: "≋", image: "observe", description: "Prendre votre mal en patience.", result: "L'aubergiste vous rassure : « Courage ! C'est bientôt à vous. » Quelques secondes plus tard, le voyageur vous appelle.", next: "meetingSecond" },
      { title: "Insulter", symbol: "⚡", image: "approach", description: "Railler cette lenteur légendaire.", result: "« On aura le temps de voir pousser une forêt ! » Le voyageur lève les yeux, amusé. « J'espère que votre patience est à la hauteur de votre répartie. Approchez. »", next: "meetingSecond" }
    ]
  },
  meetingSecond: {
    title: "Enfin votre tour",
    text: "Le voyageur vous accueille. « Ah ! Il semblerait que nous soyons enfin au complet. Installez-vous. » Il désigne l'aventurier déjà assis, puis jette un coup d'œil autour de lui. « Certaines affaires méritent de ne pas être entendues par toutes les oreilles de cette auberge. Suivez-moi. »",
    prompt: "",
    choices: [],
    next: "mission"
  },
  meeting: {
    title: "Une proposition singulière",
    text: "Le voyageur vous accueille d'un signe de tête. « Ah ! Vous avez vu mon annonce, j'imagine ? Prenez place. Nous attendons encore quelqu'un. » Peu après, un second aventurier rejoint la table. Le voyageur vous invite tous les deux à le suivre vers une petite salle isolée.",
    prompt: "",
    choices: [],
    next: "mission"
  },
  mission: {
    title: "Le marché du voyageur",
    text: "À l'abri des regards, Loïc déroule une carte sur la table. « Je vais aller droit au but. Je cherche à pénétrer dans la demeure d'un dragon. Deux fragments d'un artefact ancien permettent d'en ouvrir les portes. Le premier se trouve dans un sanctuaire forestier, le second dans une forteresse abandonnée au-delà des terres du Nord. »",
    prompt: "Quelle est votre réaction ?",
    choices: [
      { title: "La récompense", symbol: "✷", image: "approach", description: "Demander ce que rapporte l'expédition.", result: "« Une récompense exceptionnelle, je vous l'assure. Nous en reparlerons lorsque nous aurons atteint la demeure. »", next: "end" },
      { title: "Les reliques", symbol: "◇", image: "observe", description: "Examiner la carte et les deux emplacements.", result: "Loïc désigne les deux lieux. « Sans les fragments, les protections de la demeure sont infranchissables. Voilà pourquoi notre route commence dans les bois. »", next: "end" },
      { title: "Les dangers", symbol: "✦", image: "listen", description: "Interroger Loïc sur les risques.", result: "« Je ne prétendrai pas qu'une telle expédition soit sans danger. Mais ensemble, nous avons de meilleures chances. Vous restez libres de votre décision. »", next: "end" }
    ]
  },
  end: {
    title: "La route vous attend",
    text: "Loïc replie le parchemin. « Si vous acceptez, nous partirons à l'aube. Reposez-vous bien. Nous avons une longue route devant nous. »",
    prompt: "",
    choices: [],
    end: true
  }
};
