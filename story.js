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
    text: "L'homme assis devant vous ne semble pas pressé de vous accueillir. Il termine une gorgée de sa chope, la repose lentement, puis relève les yeux. Son regard parcourt votre silhouette, de vos bottes jusqu'à votre visage, s'attardant quelques instants sur votre équipement. Un silence s'installe. Il incline légèrement la tête. — Hum… Intéressant. Vous n'avez pas tout à fait l'allure des précédents candidats. Asseyez-vous. J'ai quelques questions à vous poser.",
    prompt: "",
    choices: [],
    next: "motivation"
  },
  motivation: {
    title: "L'entretien — 1/3",
    text: "Loïc croise les bras. — Tout aventurier possède une motivation qui le pousse à prendre la route. Certains recherchent la richesse, d'autres la gloire, d'autres encore repoussent sans cesse les limites de leurs connaissances. Et vous ? Qu'est-ce qui vous anime réellement ?",
    prompt: "Choisissez votre réponse",
    profileKey: "motivation",
    choices: [
      { title: "La richesse", symbol: "✷", image: "richesse", value: "richesse", description: "Amasser une fortune.", result: "Loïc esquisse un sourire. — Une motivation classique, mais au moins vous êtes honnête.", next: "jugement" },
      { title: "La gloire", symbol: "✦", image: "gloire", value: "gloire", description: "Entrer dans la légende.", result: "Loïc hoche la tête. — Les bardes auront peut-être bientôt une nouvelle chanson à écrire.", next: "jugement" },
      { title: "Le savoir", symbol: "◇", image: "savoir", value: "savoir", description: "Découvrir les secrets du monde.", result: "Loïc se penche légèrement. — La connaissance est une arme redoutable. Encore faut-il savoir la manier.", next: "jugement" }
    ]
  },
  jugement: {
    title: "L'entretien — 2/3",
    text: "Loïc marque une pause, puis reprend. — Imaginez que, sur votre route, une immense créature à l'apparence terrifiante vous barre le passage. Elle ne vous attaque pas, mais refuse de vous laisser avancer. Quelle serait votre réaction ?",
    prompt: "Choisissez votre réponse",
    profileKey: "jugement",
    choices: [
      { title: "Affronter", symbol: "⚔", image: "affronter", value: "affronter", description: "Éliminer l'obstacle.", result: "Loïc hausse un sourcil. — Une épée résout bien des problèmes. Elle en crée parfois davantage.", next: "tresor" },
      { title: "Observer", symbol: "◉", image: "examiner", value: "observer", description: "Comprendre son comportement.", result: "Loïc acquiesce. — Prendre le temps de réfléchir pourrait bien nous sauver la vie.", next: "tresor" },
      { title: "Dialoguer", symbol: "✧", image: "dialoguer", value: "dialoguer", description: "Chercher à comprendre ses intentions.", result: "Loïc réprime un sourire. — Vous avez donc l'intention de discuter avec nos ennemis ? Voilà qui promet d'être intéressant.", next: "tresor" }
    ]
  },
  tresor: {
    title: "L'entretien — 3/3",
    text: "Le voyageur reprend sa chope, en boit une gorgée et la repose. — Supposons que vous découvriez un coffre contenant une richesse inestimable. Vos compagnons sont momentanément absents. Personne n'est là pour vous observer. Que faites-vous ?",
    prompt: "Choisissez votre réponse",
    profileKey: "tresor",
    choices: [
      { title: "Opportunisme", symbol: "✷", image: "opportunisme", value: "opportunisme", description: "Je récupère ma part.", result: "Loïc pose une main sur sa bourse. — Je vois… Je garderai un œil sur ma bourse.", next: "recruitment" },
      { title: "Prudence", symbol: "◇", image: "prudence", value: "prudence", description: "J'examine le coffre.", result: "Loïc hoche lentement la tête. — Sage décision. Les trésors ne sont pas toujours ce qu'ils paraissent.", next: "recruitment" },
      { title: "Loyauté", symbol: "✦", image: "loyaute", value: "loyaute", description: "J'attends mes compagnons.", result: "Loïc esquisse un sourire sincère. — Voilà une qualité que j'apprécie particulièrement chez mes compagnons de route.", next: "recruitment" }
    ]
  },
  recruitment: {
    title: "Vous êtes engagé",
    text: "Le voyageur garde le silence quelques secondes. Il tire un parchemin, saisit une plume et inscrit votre nom. — Très bien. Je pense que nous pourrions faire affaire. Prenez une chope à mes frais et installez-vous à cette table. Il me reste encore une personne à recruter. Nous discuterons de la mission lorsque notre compagnie sera au complet.",
    prompt: "",
    choices: [],
    next: "assembly"
  },
  recruitmentSecond: {
    title: "La compagnie est au complet",
    text: "Le voyageur garde le silence quelques secondes. Il tire un parchemin, saisit une plume et inscrit votre nom. — Très bien. Je pense que nous pourrions faire affaire. Il désigne alors l'aventurier installé à une table voisine. — Voici votre futur compagnon de route. Suivez-moi, certaines affaires méritent de ne pas être entendues par toutes les oreilles de cette auberge.",
    prompt: "",
    choices: [],
    next: "mission"
  },
  assembly: {
    title: "Deux aventuriers",
    text: "Depuis votre table, vous voyez le voyageur accueillir un dernier candidat. Vous n'entendez pas leurs réponses, couvertes par les rires et la musique. Quelques instants plus tard, ils vous rejoignent. — Bien ! Il semblerait que nous soyons enfin au complet. Suivez-moi, nous allons poursuivre cette conversation dans un endroit plus discret.",
    prompt: "",
    choices: [],
    next: "mission"
  },
  mission: {
    title: "Le marché du voyageur",
    text: "À l'abri des regards, Loïc déroule une carte sur la table. « Je vais aller droit au but. Je cherche à pénétrer dans la demeure d'un dragon et à m'emparer de son trésor. Deux fragments d'un artefact ancien permettent d'en ouvrir les portes. Le premier se trouve dans un sanctuaire forestier, le second dans une forteresse abandonnée au-delà des terres du Nord. »",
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
