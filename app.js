const subjects = {
  all: { label: "Toutes", color: "#237263" },
  droit: { label: "Droit", color: "#237263" },
  economie: { label: "Économie", color: "#3167a8" },
  msgn: { label: "Management", color: "#d3a52c" },
};

const questions = [
  {
    id: "droit-01",
    subject: "droit",
    topic: "Contrat",
    question: "Quelles sont les conditions de validité d’un contrat ?",
    choices: [
      "Bonne foi, capacité juridique, contenu licite et certain, consentement",
      "Prix bas, publicité, signature électronique et délai de livraison",
      "Pouvoir disciplinaire, lien de subordination et période d’essai",
      "Libre concurrence, parts de marché et chiffre d’affaires",
    ],
    correct: 0,
    explanation: "Ta fiche liste quatre conditions : la bonne foi, la capacité juridique, un contenu licite et certain, et le consentement.",
  },
  {
    id: "droit-02",
    subject: "droit",
    topic: "Contrat",
    question: "Un contrat est avant tout...",
    choices: [
      "Une sanction prononcée par un tribunal",
      "Un accord de volonté entre deux ou plusieurs parties créant, modifiant ou éteignant des obligations",
      "Une obligation uniquement morale entre deux personnes",
      "Un document réservé aux relations de travail",
    ],
    correct: 1,
    explanation: "Le contrat repose sur un accord de volonté entre des parties et produit des obligations juridiques.",
  },
  {
    id: "droit-03",
    subject: "droit",
    topic: "Consentement",
    question: "Quels sont les trois vices du consentement dans ta fiche ?",
    choices: [
      "Erreur, dol et violence",
      "Retard, oubli et négligence",
      "Démission, retraite et licenciement",
      "Faute, dommage et lien de causalité",
    ],
    correct: 0,
    explanation: "Les vices du consentement sont l’erreur, le dol et la violence. Ils peuvent remettre en cause la validité du contrat.",
  },
  {
    id: "droit-04",
    subject: "droit",
    topic: "Consentement",
    question: "Dans les vices du consentement, le dol correspond à...",
    choices: [
      "Une erreur involontaire",
      "Une tromperie volontaire",
      "Une sanction pénale",
      "Une clause de mobilité",
    ],
    correct: 1,
    explanation: "Le dol est volontaire : une partie trompe l’autre pour obtenir son consentement.",
  },
  {
    id: "droit-05",
    subject: "droit",
    topic: "Responsabilités",
    question: "À quoi sert la responsabilité civile ?",
    choices: [
      "À punir une infraction par une amende ou une peine de prison",
      "À réparer un dommage causé à autrui, souvent par des dommages et intérêts",
      "À autoriser une mutation du salarié",
      "À organiser une politique de relance",
    ],
    correct: 1,
    explanation: "La responsabilité civile vise la réparation du dommage subi par la victime.",
  },
  {
    id: "droit-06",
    subject: "droit",
    topic: "Responsabilités",
    question: "La responsabilité pénale est engagée lorsqu’un individu...",
    choices: [
      "Cause uniquement un désaccord commercial",
      "Commet une infraction",
      "Signe un contrat de travail",
      "Se trompe sans conséquence",
    ],
    correct: 1,
    explanation: "La responsabilité pénale concerne l’infraction et peut entraîner une amende ou une peine de prison.",
  },
  {
    id: "droit-07",
    subject: "droit",
    topic: "Responsabilités",
    question: "Responsabilité civile et responsabilité pénale peuvent-elles être engagées en même temps ?",
    choices: ["Oui", "Non", "Seulement en droit du travail", "Seulement entre entreprises"],
    correct: 0,
    explanation: "Oui : une même situation peut à la fois causer un dommage à réparer et constituer une infraction.",
  },
  {
    id: "droit-08",
    subject: "droit",
    topic: "Responsabilité contractuelle",
    question: "La responsabilité civile contractuelle concerne...",
    choices: [
      "Les dommages liés à l’inexécution ou à la mauvaise exécution d’une obligation née d’un contrat",
      "Tous les dommages sans aucun lien avec un contrat",
      "Les sanctions pénales après une infraction",
      "La fixation du taux directeur par la BCE",
    ],
    correct: 0,
    explanation: "Elle est contractuelle parce que le dommage vient d’une obligation prévue par un contrat.",
  },
  {
    id: "droit-09",
    subject: "droit",
    topic: "Responsabilité extracontractuelle",
    question: "La responsabilité civile extracontractuelle permet de réparer...",
    choices: [
      "Uniquement les ruptures de CDI",
      "Les dommages qui ne résultent pas de l’inexécution d’un contrat",
      "Les dettes publiques",
      "Les erreurs de calcul du PIB",
    ],
    correct: 1,
    explanation: "Elle s’applique hors contrat : fait personnel, fait d’autrui, fait des choses, etc.",
  },
  {
    id: "droit-10",
    subject: "droit",
    topic: "Contrat de travail",
    question: "Quel élément est essentiel pour reconnaître un contrat de travail ?",
    choices: [
      "Le lien de subordination",
      "La balance des biens et services",
      "La valeur boursière",
      "Le taux de chômage",
    ],
    correct: 0,
    explanation: "Le salarié fournit un travail contre rémunération et se trouve sous l’autorité de l’employeur : c’est le lien de subordination.",
  },
  {
    id: "droit-11",
    subject: "droit",
    topic: "Employeur",
    question: "Quels sont les trois grands pouvoirs de l’employeur ?",
    choices: [
      "Direction, réglementaire et disciplinaire",
      "Relance, stabilité et redistribution",
      "Spécialisation, diversification et focalisation",
      "Assurance, assistance et mondialisation",
    ],
    correct: 0,
    explanation: "L’employeur organise le travail, fixe des règles internes et peut sanctionner.",
  },
  {
    id: "droit-12",
    subject: "droit",
    topic: "Clause de mobilité",
    question: "Une clause de mobilité prévoit...",
    choices: [
      "Une mutation possible du salarié dans un autre lieu de travail",
      "Une interdiction définitive de travailler après le CDI",
      "Une hausse automatique du salaire",
      "Une rupture conventionnelle obligatoire",
    ],
    correct: 0,
    explanation: "La clause de mobilité anticipe une mutation, mais elle doit respecter des conditions.",
  },
  {
    id: "droit-13",
    subject: "droit",
    topic: "Clause de mobilité",
    question: "Laquelle de ces conditions correspond à la clause de mobilité ?",
    choices: [
      "Le lieu doit être connu et la mutation justifiée",
      "La mutation peut être imposée sans prévenir le salarié",
      "La vie personnelle du salarié ne compte jamais",
      "La clause remplace toute rémunération",
    ],
    correct: 0,
    explanation: "Ta fiche précise notamment : lieu connu, mutation justifiée, situation personnelle prise en compte et salarié prévenu.",
  },
  {
    id: "droit-14",
    subject: "droit",
    topic: "Clause de non-concurrence",
    question: "Une clause de non-concurrence interdit au salarié...",
    choices: [
      "De se faire embaucher par un concurrent après la rupture du contrat",
      "De faire grève pendant le contrat",
      "De recevoir une contrepartie financière",
      "De quitter l’entreprise par démission",
    ],
    correct: 0,
    explanation: "Elle protège l’entreprise après la rupture, mais doit être limitée et compensée financièrement.",
  },
  {
    id: "droit-15",
    subject: "droit",
    topic: "Rupture du CDI",
    question: "Quelle rupture du CDI se fait d’un commun accord ?",
    choices: ["La démission", "La retraite", "La rupture conventionnelle", "Le licenciement économique"],
    correct: 2,
    explanation: "La rupture conventionnelle est conclue par accord entre le salarié et l’employeur.",
  },
  {
    id: "droit-16",
    subject: "droit",
    topic: "Libre concurrence",
    question: "La libre concurrence autorise une entreprise à...",
    choices: [
      "Attirer la clientèle de ses concurrents par des moyens loyaux",
      "Former une entente illicite",
      "Abuser d’une position dominante",
      "Nuire à l’intérêt général",
    ],
    correct: 0,
    explanation: "La concurrence est libre, mais elle ne doit pas devenir illicite ou contraire à l’intérêt général.",
  },
  {
    id: "droit-17",
    subject: "droit",
    topic: "Droits du salarié",
    question: "Quel droit du salarié apparaît dans ta fiche ?",
    choices: [
      "Le droit à la déconnexion",
      "Le droit de fixer le taux directeur",
      "Le droit de supprimer les importations",
      "Le droit de choisir seul la stratégie globale",
    ],
    correct: 0,
    explanation: "Ta fiche cite notamment la liberté d’expression, la vie privée, la déconnexion, le secret des correspondances et le droit de grève.",
  },
  {
    id: "droit-18",
    subject: "droit",
    topic: "Méthode juridique",
    question: "La structure d’une argumentation juridique est...",
    choices: [
      "Selon, Or, Donc",
      "Exportations, Importations, Solde",
      "Forces, Faiblesses, Menaces",
      "CA, Charges, Résultat",
    ],
    correct: 0,
    explanation: "En droit, on part de la règle de droit avec « Selon », on l’applique aux faits avec « Or », puis on conclut avec « Donc ».",
  },
  {
    id: "eco-01",
    subject: "economie",
    topic: "Finances publiques",
    question: "Il y a déficit public lorsque, sur une année, l’État...",
    choices: [
      "A plus de dépenses que de recettes",
      "A plus de recettes que de dépenses",
      "Emprunte uniquement aux ménages",
      "Baisse son taux directeur",
    ],
    correct: 0,
    explanation: "Le déficit public correspond à un résultat négatif : les dépenses dépassent les recettes.",
  },
  {
    id: "eco-02",
    subject: "economie",
    topic: "Finances publiques",
    question: "La dette publique désigne...",
    choices: [
      "L’ensemble des emprunts réalisés par l’État",
      "La somme des salaires privés",
      "La production annuelle du pays",
      "Le solde exportations moins importations",
    ],
    correct: 0,
    explanation: "La dette publique regroupe les emprunts accumulés par l’État.",
  },
  {
    id: "eco-03",
    subject: "economie",
    topic: "Rôle de l’État",
    question: "Un État gendarme est un État qui...",
    choices: [
      "Intervient beaucoup dans l’économie",
      "Se limite surtout aux fonctions régaliennes comme la sécurité et la justice",
      "Finance toutes les entreprises privées",
      "Fixe directement tous les prix",
    ],
    correct: 1,
    explanation: "L’État gendarme est plutôt libéral : il intervient peu dans l’économie et exerce les fonctions régaliennes.",
  },
  {
    id: "eco-04",
    subject: "economie",
    topic: "Rôle de l’État",
    question: "Un État providence est...",
    choices: [
      "Un État interventionniste",
      "Un État qui n’intervient jamais",
      "Une firme multinationale",
      "Une politique uniquement monétaire",
    ],
    correct: 0,
    explanation: "L’État providence intervient fortement dans l’économie et dans la protection sociale.",
  },
  {
    id: "eco-05",
    subject: "economie",
    topic: "Politique budgétaire",
    question: "La politique budgétaire consiste pour l’État à agir sur...",
    choices: [
      "Son budget, donc ses recettes et ses dépenses",
      "Le prix de l’action en bourse",
      "La motivation interne des salariés",
      "La clause de mobilité",
    ],
    correct: 0,
    explanation: "C’est une politique conjoncturelle : l’État utilise ses recettes et ses dépenses pour influencer l’économie.",
  },
  {
    id: "eco-06",
    subject: "economie",
    topic: "Politique budgétaire",
    question: "Une politique de relance consiste à...",
    choices: [
      "Augmenter les dépenses et/ou baisser les recettes",
      "Baisser les dépenses et/ou augmenter les recettes",
      "Supprimer toute protection sociale",
      "Limiter les échanges par des quotas",
    ],
    correct: 0,
    explanation: "La relance cherche à stimuler l’activité économique, souvent en dépensant plus ou en prélevant moins.",
  },
  {
    id: "eco-07",
    subject: "economie",
    topic: "Politique budgétaire",
    question: "Une politique de stabilité cherche surtout à...",
    choices: [
      "Baisser la dette publique",
      "Augmenter le chômage frictionnel",
      "Créer une clause de non-concurrence",
      "Changer les finalités de l’entreprise",
    ],
    correct: 0,
    explanation: "Dans ta fiche, la stabilité passe par moins de dépenses et/ou plus de recettes pour réduire la dette.",
  },
  {
    id: "eco-08",
    subject: "economie",
    topic: "Défaillances du marché",
    question: "Laquelle fait partie des quatre défaillances du marché ?",
    choices: [
      "L’asymétrie d’information",
      "Le lien de subordination",
      "La valeur perçue",
      "La rupture conventionnelle",
    ],
    correct: 0,
    explanation: "Ta fiche cite : biens publics, externalités négatives, asymétrie d’information et concurrence imparfaite.",
  },
  {
    id: "eco-09",
    subject: "economie",
    topic: "Défaillances du marché",
    question: "Un bien public est...",
    choices: [
      "Non rival et non exclusif",
      "Toujours réservé à une entreprise privée",
      "Un bien vendu uniquement par abonnement",
      "Un produit low-cost",
    ],
    correct: 0,
    explanation: "Un bien public est non rival et non exclusif : la consommation par une personne n’empêche pas celle des autres et on ne peut pas facilement exclure quelqu’un.",
  },
  {
    id: "eco-10",
    subject: "economie",
    topic: "Politique monétaire",
    question: "La politique monétaire est menée par...",
    choices: [
      "La Banque centrale européenne, via le taux d’intérêt directeur",
      "Chaque salarié, via son contrat de travail",
      "L’OMC, via les droits de grève",
      "Les entreprises, via leur seuil de rentabilité",
    ],
    correct: 0,
    explanation: "Ta fiche indique que la BCE agit sur le taux directeur pour influencer l’inflation.",
  },
  {
    id: "eco-11",
    subject: "economie",
    topic: "Politique monétaire",
    question: "Quand le taux directeur baisse, ta fiche indique que...",
    choices: [
      "Les investissements augmentent et l’inflation peut augmenter",
      "Les investissements baissent forcément",
      "La protection sociale disparaît",
      "Les importations deviennent interdites",
    ],
    correct: 0,
    explanation: "Un taux plus bas facilite le financement, ce qui encourage investissements et consommation, avec un effet possible sur l’inflation.",
  },
  {
    id: "eco-12",
    subject: "economie",
    topic: "Protection sociale",
    question: "La protection sociale couvre les individus contre...",
    choices: [
      "Les risques sociaux comme chômage, maladie ou invalidité",
      "Les stratégies de différenciation",
      "Les clauses de mobilité",
      "La concurrence loyale",
    ],
    correct: 0,
    explanation: "La protection sociale regroupe les mécanismes qui couvrent les risques sociaux.",
  },
  {
    id: "eco-13",
    subject: "economie",
    topic: "Redistribution",
    question: "La redistribution horizontale correspond à une logique...",
    choices: ["D’assurance", "D’assistance", "De domination par les coûts", "De concurrence déloyale"],
    correct: 0,
    explanation: "Tout le monde cotise et peut recevoir une aide si le risque survient : c’est une logique d’assurance.",
  },
  {
    id: "eco-14",
    subject: "economie",
    topic: "Redistribution",
    question: "La redistribution verticale profite surtout...",
    choices: [
      "Aux moins aisés",
      "Aux seuls exportateurs",
      "Aux firmes multinationales",
      "Aux salariés démissionnaires",
    ],
    correct: 0,
    explanation: "L’État prélève davantage chez les plus aisés et redistribue aux moins aisés : logique d’assistance.",
  },
  {
    id: "eco-15",
    subject: "economie",
    topic: "Emploi",
    question: "La population active correspond à...",
    choices: [
      "La population active occupée plus les chômeurs",
      "Tous les étudiants et retraités",
      "Uniquement les salariés en CDI",
      "Toutes les personnes vivant dans un pays",
    ],
    correct: 0,
    explanation: "La population active regroupe ceux qui travaillent et ceux qui recherchent un emploi.",
  },
  {
    id: "eco-16",
    subject: "economie",
    topic: "Chômage",
    question: "Un chômeur est une personne en âge de travailler, sans emploi, disponible rapidement et...",
    choices: [
      "Qui recherche un emploi",
      "Qui refuse toute activité",
      "Qui est obligatoirement retraitée",
      "Qui possède une entreprise à l’étranger",
    ],
    correct: 0,
    explanation: "La recherche active d’un emploi fait partie de la définition du chômage.",
  },
  {
    id: "eco-17",
    subject: "economie",
    topic: "Impôts",
    question: "Un impôt progressif est un impôt dont le taux...",
    choices: [
      "Augmente en fonction des revenus",
      "Reste fixe quels que soient les revenus",
      "Est toujours égal à zéro",
      "Dépend du taux de chômage",
    ],
    correct: 0,
    explanation: "L’impôt progressif contribue à lutter contre les inégalités car les revenus plus élevés paient un taux plus élevé.",
  },
  {
    id: "eco-18",
    subject: "economie",
    topic: "Chômage",
    question: "Le chômage conjoncturel est lié...",
    choices: [
      "À une baisse de l’activité économique, souvent de court terme",
      "À un changement d’emploi entre deux postes",
      "À une clause de non-concurrence",
      "À la valeur boursière d’une entreprise",
    ],
    correct: 0,
    explanation: "Il dépend de la conjoncture, par exemple une crise économique qui ralentit l’activité.",
  },
  {
    id: "eco-19",
    subject: "economie",
    topic: "Chômage",
    question: "Le chômage frictionnel correspond...",
    choices: [
      "Au chômage entre deux emplois",
      "Au chômage de long terme lié aux défaillances du système",
      "À une hausse du PIB",
      "À une externalité négative",
    ],
    correct: 0,
    explanation: "Il apparaît lors d’une transition entre deux emplois.",
  },
  {
    id: "eco-20",
    subject: "economie",
    topic: "Indicateurs",
    question: "La formule du taux de chômage est...",
    choices: [
      "Chômeurs / population active × 100",
      "Population active / population totale × 100",
      "Exportations − importations",
      "CA − consommations intermédiaires",
    ],
    correct: 0,
    explanation: "Le taux de chômage mesure la part des chômeurs dans la population active.",
  },
  {
    id: "eco-21",
    subject: "economie",
    topic: "Mondialisation",
    question: "La mondialisation désigne...",
    choices: [
      "Le développement des échanges à travers le monde",
      "La baisse du taux directeur uniquement",
      "La fermeture de toutes les frontières commerciales",
      "La réparation d’un dommage civil",
    ],
    correct: 0,
    explanation: "Ta fiche insiste sur le développement des échanges et la suppression des barrières à l’échange.",
  },
  {
    id: "eco-22",
    subject: "economie",
    topic: "Emploi",
    question: "Une politique active de l’emploi vise à...",
    choices: [
      "Aider les individus à retrouver un emploi",
      "Réduire uniquement les conséquences du chômage",
      "Limiter les importations par des quotas",
      "Calculer la valeur perçue",
    ],
    correct: 0,
    explanation: "Formations, accompagnement, prime d’activité : l’objectif est le retour à l’emploi.",
  },
  {
    id: "eco-23",
    subject: "economie",
    topic: "Commerce extérieur",
    question: "Le solde de la balance des biens et services se calcule par...",
    choices: [
      "Exportations − Importations",
      "Importations − PIB",
      "Dépenses − recettes",
      "FRNG − BFR",
    ],
    correct: 0,
    explanation: "Si le résultat est positif, le solde est excédentaire ; s’il est négatif, il est déficitaire.",
  },
  {
    id: "eco-24",
    subject: "economie",
    topic: "International",
    question: "Un IDE est...",
    choices: [
      "Un investissement direct à l’étranger réalisé notamment par une FMN",
      "Un indicateur de développement humain",
      "Une dette publique annuelle",
      "Une règle de responsabilité pénale",
    ],
    correct: 0,
    explanation: "L’IDE peut servir à créer une entreprise à l’étranger ou prendre une participation dans une entreprise étrangère.",
  },
  {
    id: "eco-25",
    subject: "economie",
    topic: "Commerce international",
    question: "Le protectionnisme vise à...",
    choices: [
      "Favoriser l’économie nationale en limitant les importations",
      "Supprimer toutes les barrières à l’échange",
      "Garantir une concurrence parfaitement libre",
      "Augmenter automatiquement l’IDH",
    ],
    correct: 0,
    explanation: "Il peut passer par des mesures tarifaires comme les droits de douane ou non tarifaires comme quotas et normes.",
  },
  {
    id: "eco-26",
    subject: "economie",
    topic: "Croissance",
    question: "Le PIB correspond...",
    choices: [
      "À la richesse créée par un pays",
      "Au nombre de chômeurs",
      "À la valeur boursière d’une entreprise",
      "À la contrepartie financière d’une clause",
    ],
    correct: 0,
    explanation: "Le produit intérieur brut mesure la richesse produite dans le pays.",
  },
  {
    id: "eco-27",
    subject: "economie",
    topic: "Développement",
    question: "L’IDH permet d’évaluer...",
    choices: [
      "La qualité de vie dans un pays",
      "La validité d’un contrat",
      "La marge d’une entreprise",
      "La mobilité du salarié",
    ],
    correct: 0,
    explanation: "Plus le score de l’IDH est proche de 1, meilleure est la qualité de vie selon ta fiche.",
  },
  {
    id: "eco-28",
    subject: "economie",
    topic: "Pauvreté",
    question: "La pauvreté relative concerne les personnes vivant avec moins de...",
    choices: [
      "60 % du niveau de vie médian",
      "1 % du PIB vert",
      "2 % d’inflation",
      "100 % du taux d’activité",
    ],
    correct: 0,
    explanation: "Ta fiche définit la pauvreté relative par rapport au niveau de vie médian.",
  },
  {
    id: "msgn-01",
    subject: "msgn",
    topic: "Ressources",
    question: "Les ressources tangibles regroupent notamment...",
    choices: [
      "Les ressources humaines, matérielles et financières",
      "La notoriété, les brevets et le logo uniquement",
      "Les finalités sociales et sociétales",
      "Les externalités négatives",
    ],
    correct: 0,
    explanation: "Elles sont concrètes : salariés, locaux, machines, chiffre d’affaires, résultat, etc.",
  },
  {
    id: "msgn-02",
    subject: "msgn",
    topic: "Ressources",
    question: "Une ressource intangible est une ressource...",
    choices: [
      "Immatérielle, comme la notoriété, un site internet, un logo ou un brevet",
      "Uniquement financière",
      "Toujours visible dans les stocks",
      "Liée au taux de chômage",
    ],
    correct: 0,
    explanation: "Les ressources intangibles ne sont pas matérielles, mais peuvent créer beaucoup de valeur.",
  },
  {
    id: "msgn-03",
    subject: "msgn",
    topic: "Finalités",
    question: "La finalité lucrative d’une entreprise consiste à...",
    choices: [
      "Faire du profit",
      "Agir seulement pour l’environnement",
      "Consulter toujours les salariés",
      "Réduire le taux directeur",
    ],
    correct: 0,
    explanation: "La finalité lucrative est la recherche de profit.",
  },
  {
    id: "msgn-04",
    subject: "msgn",
    topic: "RSE",
    question: "Dans ta fiche, la RSE regroupe les finalités...",
    choices: [
      "Sociale, sociétale et environnementale",
      "Lucrative, boursière et financière",
      "Contractuelle, pénale et civile",
      "Active, passive et frictionnelle",
    ],
    correct: 0,
    explanation: "La RSE correspond aux actions envers les salariés, la société et l’environnement.",
  },
  {
    id: "msgn-05",
    subject: "msgn",
    topic: "Diagnostic",
    question: "Le diagnostic interne analyse...",
    choices: [
      "Les forces et les faiblesses",
      "Les opportunités et les menaces",
      "Les exportations et importations",
      "Les taux directeurs",
    ],
    correct: 0,
    explanation: "L’interne regarde ce qui vient de l’organisation : ses forces et ses faiblesses.",
  },
  {
    id: "msgn-06",
    subject: "msgn",
    topic: "Stratégie",
    question: "La spécialisation consiste à...",
    choices: [
      "Se concentrer sur une seule activité",
      "Se développer sur plusieurs activités",
      "Se concentrer sur un segment",
      "Se différencier de la concurrence",
    ],
    correct: 0,
    explanation: "La spécialisation est une stratégie globale : l’entreprise reste centrée sur une activité.",
  },
  {
    id: "msgn-07",
    subject: "msgn",
    topic: "Stratégie",
    question: "La domination par les coûts correspond à...",
    choices: [
      "Une stratégie low-cost",
      "Une collaboration client-entreprise",
      "Une rupture du CDI",
      "Une redistribution verticale",
    ],
    correct: 0,
    explanation: "L’entreprise cherche à proposer des prix bas en maîtrisant ses coûts.",
  },
  {
    id: "msgn-08",
    subject: "msgn",
    topic: "Modèles économiques",
    question: "Le modèle freemium correspond à...",
    choices: [
      "Une offre gratuite avec un service payant",
      "Une offre uniquement financée par abonnement",
      "Une offre réservée aux producteurs",
      "Une offre interdite aux consommateurs",
    ],
    correct: 0,
    explanation: "Comme Spotify dans ta fiche : une base gratuite et des options ou services payants.",
  },
  {
    id: "msgn-09",
    subject: "msgn",
    topic: "Marketing",
    question: "L’approche réactive satisfait...",
    choices: [
      "Un besoin existant et exprimé",
      "Un besoin nouveau, non existant et non exprimé",
      "Un besoin lié uniquement aux salariés",
      "Une infraction pénale",
    ],
    correct: 0,
    explanation: "L’offre répond à une demande déjà présente et exprimée par les clients.",
  },
  {
    id: "msgn-10",
    subject: "msgn",
    topic: "Marketing",
    question: "L’approche créatrice correspond à une offre qui satisfait...",
    choices: [
      "Un besoin nouveau, pas existant et pas exprimé",
      "Un besoin existant et exprimé",
      "Un besoin existant mais pas exprimé",
      "Un besoin de redistribution horizontale",
    ],
    correct: 0,
    explanation: "L’entreprise crée une offre pour un besoin qui n’était pas encore clairement présent.",
  },
  {
    id: "msgn-11",
    subject: "msgn",
    topic: "Finance",
    question: "La formule du BFR est...",
    choices: [
      "Actif circulant − Passif circulant",
      "FRNG − BFR",
      "CA − consommations intermédiaires",
      "Charges fixes / TMSCV",
    ],
    correct: 0,
    explanation: "Le besoin en fonds de roulement mesure le besoin lié au cycle d’exploitation.",
  },
  {
    id: "msgn-12",
    subject: "msgn",
    topic: "Finance",
    question: "La trésorerie nette se calcule par...",
    choices: [
      "FRNG − BFR",
      "Actif circulant − Passif circulant",
      "Population active − chômeurs",
      "Exportations − importations",
    ],
    correct: 0,
    explanation: "Dans ta fiche : Trésorerie nette = FRNG − BFR.",
  },
  {
    id: "msgn-13",
    subject: "msgn",
    topic: "Valeur ajoutée",
    question: "La valeur ajoutée est égale à...",
    choices: [
      "Chiffre d’affaires − consommations intermédiaires",
      "Exportations − importations",
      "Ressources stables − emplois stables",
      "Chômeurs / population active × 100",
    ],
    correct: 0,
    explanation: "La valeur ajoutée mesure la richesse créée par l’entreprise.",
  },
  {
    id: "msgn-14",
    subject: "msgn",
    topic: "Coordination",
    question: "La supervision directe signifie que...",
    choices: [
      "Un supérieur hiérarchique donne les ordres",
      "Les salariés communiquent uniquement de manière informelle",
      "Les objectifs de performance sont supprimés",
      "Les tâches sont toujours réparties au hasard",
    ],
    correct: 0,
    explanation: "C’est un mécanisme de coordination fondé sur l’autorité hiérarchique.",
  },
  {
    id: "msgn-15",
    subject: "msgn",
    topic: "Production",
    question: "Le flux tendu consiste à...",
    choices: [
      "Lancer la production uniquement après la commande du client",
      "Produire avant les commandes à partir de prévisions",
      "Produire 24h/24 sans interruption",
      "Produire uniquement des journaux en grande série",
    ],
    correct: 0,
    explanation: "Le flux tendu limite les stocks : on produit quand la commande arrive.",
  },
  {
    id: "msgn-16",
    subject: "msgn",
    topic: "Motivation",
    question: "La motivation interne signifie que le salarié agit...",
    choices: [
      "Pour son plaisir, sans attendre forcément une récompense",
      "Uniquement sous l’effet d’une prime",
      "Seulement par peur d’une sanction",
      "Pour réduire la dette publique",
    ],
    correct: 0,
    explanation: "Elle vient de l’intérieur : plaisir, conscience professionnelle, intérêt pour le travail.",
  },
  {
    id: "msgn-17",
    subject: "msgn",
    topic: "Direction",
    question: "Dans un style participatif, le dirigeant...",
    choices: [
      "Consulte toujours les salariés, qui sont autonomes et responsables",
      "Ne laisse aucune autonomie aux salariés",
      "Reste autoritaire mais proche des salariés",
      "Ne consulte jamais les salariés",
    ],
    correct: 0,
    explanation: "Le style participatif donne une vraie place aux salariés dans la décision.",
  },
  {
    id: "msgn-18",
    subject: "msgn",
    topic: "Croissance",
    question: "La croissance externe correspond à...",
    choices: [
      "Se développer en rachetant une autre entreprise",
      "Se développer par ses propres moyens",
      "S’implanter dans d’autres pays",
      "Collaborer sans rachat avec une autre entreprise",
    ],
    correct: 0,
    explanation: "Elle passe par une acquisition ou un rachat, contrairement à la croissance interne.",
  },
  {
    id: "msgn-19",
    subject: "msgn",
    topic: "Communication",
    question: "La communication interne vise...",
    choices: [
      "Les parties prenantes internes comme les salariés et la direction",
      "Les clients uniquement",
      "Les fournisseurs uniquement",
      "Les importateurs étrangers uniquement",
    ],
    correct: 0,
    explanation: "Elle s’adresse à ceux qui sont à l’intérieur de l’organisation.",
  },
  {
    id: "msgn-20",
    subject: "msgn",
    topic: "Seuil de rentabilité",
    question: "Le seuil de rentabilité est...",
    choices: [
      "Le chiffre d’affaires nécessaire pour que le résultat soit égal à zéro",
      "La richesse créée par un pays",
      "Le taux fixe de TVA",
      "La somme des emprunts de l’État",
    ],
    correct: 0,
    explanation: "Au seuil de rentabilité, l’entreprise ne fait ni bénéfice ni perte.",
  },
  {
    id: "msgn-21",
    subject: "msgn",
    topic: "Chaîne de valeur",
    question: "La chaîne de valeur permet d’identifier...",
    choices: [
      "Les activités principales et les activités de soutien",
      "Les vices du consentement",
      "Les chômeurs et les inactifs",
      "Les dépenses et recettes de l’État",
    ],
    correct: 0,
    explanation: "C’est un outil pour comprendre où l’entreprise crée de la valeur.",
  },
  {
    id: "msgn-22",
    subject: "msgn",
    topic: "Financement",
    question: "Lequel est un mode de financement externe ?",
    choices: [
      "L’emprunt",
      "L’autofinancement",
      "L’augmentation de capital",
      "La spécialisation",
    ],
    correct: 0,
    explanation: "Ta fiche classe l’emprunt, le crédit-bail, le financement participatif et les subventions dans le financement externe.",
  },
  {
    id: "msgn-23",
    subject: "msgn",
    topic: "Performance",
    question: "La performance globale regroupe...",
    choices: [
      "Les performances commerciale, financière, sociale et environnementale",
      "Uniquement le chiffre d’affaires",
      "Seulement les émissions de CO2",
      "Uniquement la marge",
    ],
    correct: 0,
    explanation: "La performance globale ne se limite pas au résultat financier.",
  },
  {
    id: "msgn-24",
    subject: "msgn",
    topic: "Management",
    question: "Une décision stratégique...",
    choices: [
      "Engage sur le long terme, est prise par les dirigeants et nécessite souvent un lourd investissement",
      "Est toujours courte, réversible et prise par n’importe quel salarié",
      "Correspond uniquement à une commande client",
      "Est une formule de trésorerie",
    ],
    correct: 0,
    explanation: "Le management stratégique concerne les décisions lourdes, longues et structurantes.",
  },
  {
    id: "msgn-25",
    subject: "msgn",
    topic: "GEPP",
    question: "La GEPP sert à gérer les ressources humaines...",
    choices: [
      "Sur les plans quantitatif et qualitatif",
      "Uniquement en fixant les prix",
      "Seulement par la politique monétaire",
      "Sans tenir compte des formations",
    ],
    correct: 0,
    explanation: "Elle anticipe les besoins en recrutement, départs, formations, tutorat, etc.",
  },
  {
    id: "msgn-26",
    subject: "msgn",
    topic: "Valeurs",
    question: "La valeur perçue correspond à...",
    choices: [
      "La valeur d’un bien ou service dans l’esprit d’un consommateur",
      "La cote de l’action en bourse",
      "La richesse créée par un pays",
      "Le montant d’un emprunt d’État",
    ],
    correct: 0,
    explanation: "Elle dépend de la perception du client, pas seulement des coûts ou du prix.",
  },
];

const harderQuestionChoices = {
  "droit-01": {
    choices: [
      "Bonne foi, capacité juridique, contenu licite et certain, consentement",
      "Consentement, preuve écrite obligatoire, prix déterminé et délai de rétractation",
      "Capacité juridique, lien de subordination, rémunération et règlement intérieur",
      "Bonne foi, objet social, pouvoir disciplinaire et contrepartie financière",
    ],
    correct: 0,
  },
  "droit-02": {
    choices: [
      "Un accord de volonté entre deux ou plusieurs parties créant, modifiant, transmettant ou éteignant des obligations",
      "Un écrit obligatoire qui sert uniquement à prouver une relation commerciale",
      "Une règle générale imposée par l’État sans accord entre les personnes",
      "Un engagement moral qui ne produit d’effet juridique qu’en droit du travail",
    ],
    correct: 0,
  },
  "droit-03": {
    choices: [
      "Erreur, dol et violence",
      "Erreur, négligence et inexécution",
      "Dol, abus de position dominante et clause abusive",
      "Violence, faute personnelle et dommage matériel",
    ],
    correct: 0,
  },
  "droit-04": {
    choices: [
      "Une tromperie volontaire destinée à obtenir le consentement",
      "Une représentation inexacte et involontaire de la réalité",
      "Une pression physique ou morale exercée sur une partie",
      "Une mauvaise exécution d’une obligation contractuelle",
    ],
    correct: 0,
  },
  "droit-05": {
    choices: [
      "À réparer un dommage causé à autrui, souvent par des dommages et intérêts",
      "À sanctionner une infraction par une amende ou une peine de prison",
      "À annuler automatiquement un contrat en cas de simple désaccord",
      "À protéger seulement l’employeur contre les fautes du salarié",
    ],
    correct: 0,
  },
  "droit-06": {
    choices: [
      "Commet une infraction",
      "Cause un dommage sans qu’aucune règle pénale ne soit violée",
      "N’exécute pas correctement une obligation née d’un contrat",
      "Refuse une clause qui n’est pas indispensable à l’entreprise",
    ],
    correct: 0,
  },
  "droit-07": {
    choices: [
      "Oui, si le même fait cause un dommage à réparer et constitue aussi une infraction",
      "Non, une situation juridique relève toujours d’une seule responsabilité",
      "Oui, mais seulement dans les litiges entre salariés et employeurs",
      "Non, la responsabilité pénale remplace automatiquement la responsabilité civile",
    ],
    correct: 0,
  },
  "droit-08": {
    choices: [
      "Les dommages liés à l’inexécution ou à la mauvaise exécution d’une obligation née d’un contrat",
      "Les dommages causés hors contrat par le fait personnel, d’autrui ou des choses",
      "Les infractions sanctionnées par une amende ou une peine de prison",
      "Les litiges liés uniquement à la concurrence entre deux entreprises",
    ],
    correct: 0,
  },
  "droit-09": {
    choices: [
      "Les dommages qui ne résultent pas de l’inexécution d’un contrat",
      "Les dommages causés par la mauvaise exécution d’une clause contractuelle",
      "Les infractions commises par une personne physique uniquement",
      "Les conséquences financières d’une rupture conventionnelle",
    ],
    correct: 0,
  },
  "droit-10": {
    choices: [
      "Le lien de subordination",
      "La présence d’une clause de mobilité",
      "La durée indéterminée du contrat",
      "La contrepartie financière d’une clause de non-concurrence",
    ],
    correct: 0,
  },
  "droit-11": {
    choices: [
      "Direction, réglementaire et disciplinaire",
      "Direction, mobilité et non-concurrence",
      "Réglementaire, contractuel et pénal",
      "Disciplinaire, conventionnel et judiciaire",
    ],
    correct: 0,
  },
  "droit-12": {
    choices: [
      "Une mutation possible du salarié dans un autre lieu de travail",
      "Une interdiction de rejoindre un concurrent après la rupture du contrat",
      "Une rupture du CDI décidée d’un commun accord",
      "Une sanction prévue par le règlement intérieur",
    ],
    correct: 0,
  },
  "droit-13": {
    choices: [
      "Le lieu doit être connu, la mutation justifiée et le salarié prévenu en avance",
      "La mutation est valable dès qu’elle améliore l’organisation de l’entreprise",
      "La clause est valable si elle prévoit une contrepartie financière obligatoire",
      "Le salarié doit accepter chaque mutation même si la zone n’était pas prévue",
    ],
    correct: 0,
  },
  "droit-14": {
    choices: [
      "De se faire embaucher par un concurrent après la rupture du contrat",
      "De changer de lieu de travail pendant l’exécution du contrat",
      "D’exercer son droit de grève pendant un conflit collectif",
      "De mettre fin au CDI par une rupture conventionnelle",
    ],
    correct: 0,
  },
  "droit-15": {
    choices: [
      "La rupture conventionnelle",
      "La démission",
      "Le licenciement pour motif personnel",
      "Le départ à la retraite",
    ],
    correct: 0,
  },
  "droit-16": {
    choices: [
      "Attirer la clientèle de ses concurrents par des moyens loyaux",
      "S’entendre avec ses concurrents pour fixer les prix",
      "Utiliser une position dominante pour exclure les autres entreprises",
      "Dénigrer un concurrent pour détourner sa clientèle",
    ],
    correct: 0,
  },
  "droit-17": {
    choices: [
      "Le droit à la déconnexion",
      "Le droit d’exiger une mutation sans condition",
      "Le droit d’être dispensé de tout pouvoir disciplinaire",
      "Le droit d’interdire à l’employeur tout règlement intérieur",
    ],
    correct: 0,
  },
  "droit-18": {
    choices: [
      "Selon, Or, Donc",
      "Faits, parties, suites",
      "Affirmation, explication, illustration",
      "Règle, sanction, réparation",
    ],
    correct: 0,
  },
  "eco-01": {
    choices: [
      "A plus de dépenses que de recettes",
      "A plus de recettes que de dépenses",
      "Accumule l’ensemble de ses emprunts passés",
      "Augmente son taux directeur pour limiter l’inflation",
    ],
    correct: 0,
  },
  "eco-02": {
    choices: [
      "L’ensemble des emprunts réalisés par l’État",
      "Le résultat négatif du budget de l’État sur une année",
      "La différence annuelle entre exportations et importations",
      "La somme des prélèvements obligatoires et des cotisations sociales",
    ],
    correct: 0,
  },
  "eco-03": {
    choices: [
      "Se limite surtout aux fonctions régaliennes comme la sécurité et la justice",
      "Intervient fortement dans la protection sociale et la redistribution",
      "Relance l’activité par une hausse durable des dépenses publiques",
      "Fixe directement les prix pour supprimer les défaillances du marché",
    ],
    correct: 0,
  },
  "eco-04": {
    choices: [
      "Un État interventionniste qui intervient beaucoup dans l’économie",
      "Un État libéral qui se limite aux fonctions régaliennes",
      "Un État qui agit uniquement par la politique monétaire",
      "Un État qui limite les importations par des mesures protectionnistes",
    ],
    correct: 0,
  },
  "eco-05": {
    choices: [
      "Son budget, donc ses recettes et ses dépenses",
      "Le taux d’intérêt directeur fixé par la banque centrale",
      "Les échanges internationaux par les droits de douane et les quotas",
      "La répartition des tâches dans les entreprises publiques",
    ],
    correct: 0,
  },
  "eco-06": {
    choices: [
      "Augmenter les dépenses et/ou baisser les recettes pour soutenir l’activité",
      "Baisser les dépenses et/ou augmenter les recettes pour réduire la dette",
      "Augmenter le taux directeur pour ralentir l’inflation",
      "Limiter les importations pour favoriser la production nationale",
    ],
    correct: 0,
  },
  "eco-07": {
    choices: [
      "Baisser la dette publique",
      "Augmenter l’inflation par une baisse du taux directeur",
      "Relancer la consommation par une hausse des dépenses",
      "Favoriser uniquement les exportations nationales",
    ],
    correct: 0,
  },
  "eco-08": {
    choices: [
      "L’asymétrie d’information",
      "La redistribution horizontale",
      "La politique budgétaire de relance",
      "Le chômage frictionnel",
    ],
    correct: 0,
  },
  "eco-09": {
    choices: [
      "Non rival et non exclusif",
      "Rival mais non exclusif",
      "Exclusif mais non rival",
      "Rival et exclusif",
    ],
    correct: 0,
  },
  "eco-10": {
    choices: [
      "La Banque centrale européenne, via le taux d’intérêt directeur",
      "L’État, via ses recettes et ses dépenses publiques",
      "L’OMC, via les règles du commerce mondial",
      "Les FMN, via leurs investissements directs à l’étranger",
    ],
    correct: 0,
  },
  "eco-11": {
    choices: [
      "Les investissements augmentent et l’inflation peut augmenter",
      "Les investissements diminuent et l’inflation peut baisser",
      "La dette publique baisse automatiquement",
      "Les importations sont limitées par des quotas",
    ],
    correct: 0,
  },
  "eco-12": {
    choices: [
      "Les risques sociaux comme chômage, maladie ou invalidité",
      "Les risques liés aux variations du taux directeur uniquement",
      "Les risques de concurrence imparfaite entre entreprises",
      "Les risques liés aux exportations et importations",
    ],
    correct: 0,
  },
  "eco-13": {
    choices: [
      "D’assurance",
      "D’assistance",
      "De relance",
      "De protectionnisme",
    ],
    correct: 0,
  },
  "eco-14": {
    choices: [
      "Aux moins aisés",
      "À tous les cotisants si un risque social se produit",
      "Aux entreprises qui investissent à l’étranger",
      "Aux ménages uniquement quand le taux directeur baisse",
    ],
    correct: 0,
  },
  "eco-15": {
    choices: [
      "La population active occupée plus les chômeurs",
      "La population active occupée moins les chômeurs",
      "La population en âge de travailler plus les inactifs",
      "La population totale moins les retraités",
    ],
    correct: 0,
  },
  "eco-16": {
    choices: [
      "Qui recherche un emploi",
      "Qui ne recherche pas d’emploi mais reste disponible",
      "Qui travaille à temps partiel et souhaite travailler plus",
      "Qui est étudiant, retraité ou au foyer",
    ],
    correct: 0,
  },
  "eco-17": {
    choices: [
      "Augmente en fonction des revenus",
      "Reste fixe quels que soient les revenus",
      "Diminue quand les revenus augmentent",
      "S’applique seulement aux consommations",
    ],
    correct: 0,
  },
  "eco-18": {
    choices: [
      "À une baisse de l’activité économique, souvent de court terme",
      "À une inadéquation durable entre compétences et emplois disponibles",
      "Au délai normal entre deux emplois",
      "À la hausse des importations par le libre-échange uniquement",
    ],
    correct: 0,
  },
  "eco-19": {
    choices: [
      "Au chômage entre deux emplois",
      "Au chômage lié à une crise économique",
      "Au chômage durable causé par des mutations du système productif",
      "Au chômage réduit par les allocations de politique passive",
    ],
    correct: 0,
  },
  "eco-20": {
    choices: [
      "Chômeurs / population active × 100",
      "Population active / population totale en âge de travailler × 100",
      "Population active occupée / population totale en âge de travailler × 100",
      "Chômeurs / population totale × 100",
    ],
    correct: 0,
  },
  "eco-21": {
    choices: [
      "Le développement des échanges à travers le monde",
      "La limitation des échanges par droits de douane, quotas et normes",
      "La redistribution des revenus entre les plus aisés et les moins aisés",
      "La hausse annuelle de la production de biens et services",
    ],
    correct: 0,
  },
  "eco-22": {
    choices: [
      "Aider les individus à retrouver un emploi",
      "Réduire les conséquences négatives du chômage par des allocations",
      "Baisser les importations pour protéger l’économie nationale",
      "Augmenter les recettes publiques pour réduire la dette",
    ],
    correct: 0,
  },
  "eco-23": {
    choices: [
      "Exportations − Importations",
      "Importations − Exportations",
      "Recettes publiques − Dépenses publiques",
      "Population active occupée − Chômeurs",
    ],
    correct: 0,
  },
  "eco-24": {
    choices: [
      "Un investissement direct à l’étranger réalisé notamment par une FMN",
      "Un indicateur qui mesure la qualité de vie dans un pays",
      "Un organisme qui développe les échanges mondiaux",
      "Une taxe sur les produits importés",
    ],
    correct: 0,
  },
  "eco-25": {
    choices: [
      "Favoriser l’économie nationale en limitant les importations",
      "Supprimer les barrières à l’échange pour développer les échanges mondiaux",
      "Mesurer le solde entre exportations et importations",
      "Augmenter les IDE pour prouver l’attractivité du pays",
    ],
    correct: 0,
  },
  "eco-26": {
    choices: [
      "À la richesse créée par un pays",
      "À l’augmentation annuelle de cette richesse en pourcentage",
      "À la qualité de vie moyenne mesurée par un score proche de 1",
      "À la pression exercée par l’humain sur les ressources naturelles",
    ],
    correct: 0,
  },
  "eco-27": {
    choices: [
      "La qualité de vie dans un pays",
      "La pression de l’humain sur les ressources naturelles",
      "La richesse créée par un pays sur une année",
      "La richesse en tenant compte de l’aspect environnemental",
    ],
    correct: 0,
  },
  "eco-28": {
    choices: [
      "60 % du niveau de vie médian",
      "1,90 dollar par jour",
      "Le seuil de rentabilité national",
      "Le PIB moyen par habitant",
    ],
    correct: 0,
  },
  "msgn-01": {
    choices: [
      "Les ressources humaines, matérielles et financières",
      "La notoriété, les brevets, le logo et le site internet",
      "Les finalités sociale, sociétale et environnementale",
      "Les forces, faiblesses, opportunités et menaces",
    ],
    correct: 0,
  },
  "msgn-02": {
    choices: [
      "Immatérielle, comme la notoriété, un site internet, un logo ou un brevet",
      "Matérielle, comme les locaux, les outils ou les machines",
      "Financière, comme le chiffre d’affaires, le résultat ou la valeur ajoutée",
      "Humaine, comme le nombre de salariés et leurs compétences disponibles",
    ],
    correct: 0,
  },
  "msgn-03": {
    choices: [
      "Faire du profit",
      "Améliorer les conditions de travail des salariés",
      "Agir pour la société au sens large",
      "Réduire l’impact de l’entreprise sur l’environnement",
    ],
    correct: 0,
  },
  "msgn-04": {
    choices: [
      "Sociale, sociétale et environnementale",
      "Lucrative, sociale et financière",
      "Commerciale, financière et sociale",
      "Interne, externe et globale",
    ],
    correct: 0,
  },
  "msgn-05": {
    choices: [
      "Les forces et les faiblesses",
      "Les opportunités et les menaces",
      "Les finalités et les ressources intangibles uniquement",
      "Les activités principales et les activités de soutien",
    ],
    correct: 0,
  },
  "msgn-06": {
    choices: [
      "Se concentrer sur une seule activité",
      "Se développer sur plusieurs activités",
      "Se concentrer sur un segment précis",
      "Se distinguer des concurrents par une offre différente",
    ],
    correct: 0,
  },
  "msgn-07": {
    choices: [
      "Une stratégie low-cost fondée sur la maîtrise des coûts",
      "Une stratégie qui cherche à rendre l’offre unique aux yeux du client",
      "Une stratégie qui cible seulement un segment de marché",
      "Une stratégie globale qui développe plusieurs activités",
    ],
    correct: 0,
  },
  "msgn-08": {
    choices: [
      "Une offre gratuite avec un service payant",
      "Une offre gratuite financée principalement par la publicité",
      "Une offre payante qui fonctionne par abonnement régulier",
      "Une offre qui met en relation producteurs et clients finaux",
    ],
    correct: 0,
  },
  "msgn-09": {
    choices: [
      "Un besoin existant et exprimé",
      "Un besoin existant mais pas exprimé",
      "Un besoin nouveau, pas existant et pas exprimé",
      "Un besoin construit avec le client par collaboration",
    ],
    correct: 0,
  },
  "msgn-10": {
    choices: [
      "Un besoin nouveau, pas existant et pas exprimé",
      "Un besoin existant et exprimé",
      "Un besoin existant mais pas exprimé",
      "Un besoin co-construit avec le client",
    ],
    correct: 0,
  },
  "msgn-11": {
    choices: [
      "Actif circulant − Passif circulant",
      "Ressources stables − Emplois stables",
      "FRNG − BFR",
      "Charges fixes / TMSCV",
    ],
    correct: 0,
  },
  "msgn-12": {
    choices: [
      "FRNG − BFR",
      "Actif circulant − Passif circulant",
      "Ressources stables − Emplois stables",
      "Chiffre d’affaires − Consommations intermédiaires",
    ],
    correct: 0,
  },
  "msgn-13": {
    choices: [
      "Chiffre d’affaires − Consommations intermédiaires",
      "FRNG − BFR",
      "Ressources stables − Emplois stables",
      "Charges fixes / TMSCV",
    ],
    correct: 0,
  },
  "msgn-14": {
    choices: [
      "Un supérieur hiérarchique donne les ordres",
      "Les salariés se coordonnent par communication informelle",
      "Les procédures de travail sont définies avec précision",
      "Les tâches sont réparties selon les compétences et qualifications",
    ],
    correct: 0,
  },
  "msgn-15": {
    choices: [
      "Lancer la production uniquement après la commande du client",
      "Produire avant les commandes à partir de prévisions",
      "Produire sans interruption, souvent 24h/24",
      "Produire un bien unique ou très personnalisé",
    ],
    correct: 0,
  },
  "msgn-16": {
    choices: [
      "Pour son plaisir, sans attendre forcément une récompense",
      "Sous l’influence d’éléments extérieurs comme une prime ou le salaire",
      "Parce qu’un supérieur hiérarchique donne directement les ordres",
      "Parce que les résultats attendus sont standardisés",
    ],
    correct: 0,
  },
  "msgn-17": {
    choices: [
      "Consulte toujours les salariés, qui sont autonomes et responsables",
      "Consulte souvent les salariés mais garde seul la décision finale",
      "Reste autoritaire tout en gardant une certaine proximité avec les salariés",
      "Ne laisse aucune autonomie ni responsabilité aux salariés",
    ],
    correct: 0,
  },
  "msgn-18": {
    choices: [
      "Se développer en rachetant une autre entreprise",
      "Se développer par ses propres moyens",
      "Se développer en s’implantant dans d’autres pays",
      "Se développer en collaborant avec d’autres entreprises",
    ],
    correct: 0,
  },
  "msgn-19": {
    choices: [
      "Les parties prenantes internes comme les salariés et la direction",
      "Les parties prenantes externes comme clients, fournisseurs ou médias",
      "La promotion directe d’un produit ou service auprès des clients",
      "L’image globale de l’entreprise auprès de son environnement",
    ],
    correct: 0,
  },
  "msgn-20": {
    choices: [
      "Le chiffre d’affaires nécessaire pour que le résultat soit égal à zéro",
      "La richesse créée par l’entreprise après consommations intermédiaires",
      "Le niveau de trésorerie obtenu en faisant FRNG − BFR",
      "Le chiffre d’affaires diminué des charges variables",
    ],
    correct: 0,
  },
  "msgn-21": {
    choices: [
      "Les activités principales et les activités de soutien",
      "Les ressources tangibles et intangibles",
      "Les forces, faiblesses, opportunités et menaces",
      "Les performances commerciale, financière, sociale et environnementale",
    ],
    correct: 0,
  },
  "msgn-22": {
    choices: [
      "L’emprunt",
      "L’autofinancement",
      "L’augmentation de capital",
      "La valeur ajoutée",
    ],
    correct: 0,
  },
  "msgn-23": {
    choices: [
      "Les performances commerciale, financière, sociale et environnementale",
      "Les performances commerciale et financière uniquement",
      "Les performances sociale et environnementale uniquement",
      "Les valeurs financière, boursière, partenariale et perçue",
    ],
    correct: 0,
  },
  "msgn-24": {
    choices: [
      "Engage sur le long terme, est prise par les dirigeants et nécessite souvent un lourd investissement",
      "Concerne le court terme, reste facilement réversible et organise le travail quotidien",
      "Relève uniquement de la motivation externe des salariés",
      "Correspond à une décision imposée par les clients au moment de la commande",
    ],
    correct: 0,
  },
  "msgn-25": {
    choices: [
      "Sur les plans quantitatif et qualitatif",
      "Uniquement sur le nombre de produits fabriqués",
      "Uniquement sur les indicateurs financiers",
      "Sur les opportunités et menaces du diagnostic externe",
    ],
    correct: 0,
  },
  "msgn-26": {
    choices: [
      "La valeur d’un bien ou service dans l’esprit d’un consommateur",
      "L’estimation de ce que vaut une entreprise sur le marché",
      "La cote de l’action sur le marché boursier",
      "La qualité des relations durables avec les partenaires",
    ],
    correct: 0,
  },
};

questions.forEach((question) => {
  const harderChoices = harderQuestionChoices[question.id];
  if (harderChoices) {
    question.choices = harderChoices.choices;
    question.correct = harderChoices.correct;
  }
});

const qaCards = [
  {
    subject: "droit",
    topic: "Contrat",
    question: "Qu’est-ce qu’un contrat ?",
    answer: "C’est un accord de volonté entre deux ou plusieurs parties, destiné à créer, modifier, transmettre ou éteindre des obligations.",
  },
  {
    subject: "droit",
    topic: "Contrat",
    question: "Quelles sont les conditions de validité d’un contrat ?",
    answer: "Bonne foi, capacité juridique, contenu licite et certain, consentement.",
  },
  {
    subject: "droit",
    topic: "Responsabilités",
    question: "Quelle différence entre responsabilité civile et responsabilité pénale ?",
    answer: "La civile répare un dommage causé à autrui ; la pénale sanctionne une infraction par une amende et/ou une peine de prison.",
  },
  {
    subject: "droit",
    topic: "Travail",
    question: "Qu’est-ce qu’un contrat de travail ?",
    answer: "Un salarié fournit une prestation de travail contre rémunération, avec un lien de subordination envers l’employeur.",
  },
  {
    subject: "droit",
    topic: "Employeur",
    question: "Quels sont les pouvoirs de l’employeur ?",
    answer: "Pouvoir de direction, pouvoir réglementaire et pouvoir disciplinaire.",
  },
  {
    subject: "droit",
    topic: "Clauses",
    question: "À quoi sert une clause de non-concurrence ?",
    answer: "Elle empêche le salarié de travailler chez un concurrent après la rupture du contrat, si elle est limitée, justifiée et compensée financièrement.",
  },
  {
    subject: "droit",
    topic: "Méthode",
    question: "Comment structurer une argumentation juridique ?",
    answer: "Selon : la règle de droit. Or : les faits de la situation. Donc : la conclusion juridique.",
  },
  {
    subject: "economie",
    topic: "État",
    question: "Quelle différence entre État gendarme et État providence ?",
    answer: "L’État gendarme intervient peu et assure surtout les fonctions régaliennes. L’État providence intervient beaucoup dans l’économie et le social.",
  },
  {
    subject: "economie",
    topic: "Budget",
    question: "Quelle différence entre déficit public et dette publique ?",
    answer: "Le déficit est le manque sur une année quand les dépenses dépassent les recettes. La dette est l’ensemble des emprunts accumulés.",
  },
  {
    subject: "economie",
    topic: "Politiques économiques",
    question: "Quelle différence entre relance et stabilité ?",
    answer: "La relance augmente les dépenses ou baisse les recettes pour soutenir l’activité. La stabilité fait l’inverse pour réduire la dette.",
  },
  {
    subject: "economie",
    topic: "Monétaire",
    question: "Que fait la BCE avec le taux directeur ?",
    answer: "Elle agit sur le taux d’intérêt directeur pour influencer l’investissement et l’inflation, avec un objectif d’inflation autour de 2 %.",
  },
  {
    subject: "economie",
    topic: "Emploi",
    question: "Comment calculer le taux de chômage ?",
    answer: "Chômeurs / population active × 100.",
  },
  {
    subject: "economie",
    topic: "International",
    question: "Comment calculer le solde de la balance des biens et services ?",
    answer: "Exportations − importations. Positif : excédentaire ; négatif : déficitaire.",
  },
  {
    subject: "economie",
    topic: "Développement",
    question: "À quoi servent l’IDH, l’empreinte écologique et le PIB vert ?",
    answer: "L’IDH mesure la qualité de vie, l’empreinte écologique mesure la pression sur les ressources naturelles, et le PIB vert prend en compte l’environnement.",
  },
  {
    subject: "msgn",
    topic: "Finalités",
    question: "Quelles finalités composent la RSE ?",
    answer: "La finalité sociale, la finalité sociétale et la finalité environnementale.",
  },
  {
    subject: "msgn",
    topic: "Diagnostic",
    question: "Quelle différence entre diagnostic interne et externe ?",
    answer: "L’interne analyse forces et faiblesses. L’externe analyse opportunités et menaces.",
  },
  {
    subject: "msgn",
    topic: "Stratégies",
    question: "Quelle différence entre spécialisation et diversification ?",
    answer: "La spécialisation concentre l’entreprise sur une seule activité. La diversification la développe sur plusieurs activités.",
  },
  {
    subject: "msgn",
    topic: "Marketing",
    question: "Quelles sont les approches marketing de ta fiche ?",
    answer: "Réactive, anticipatrice, créatrice et médiatrice.",
  },
  {
    subject: "msgn",
    topic: "Finance",
    question: "Quelles sont les trois formules à retenir sur BFR, FRNG et trésorerie ?",
    answer: "BFR = actif circulant − passif circulant. FRNG = ressources stables − emplois stables. Trésorerie nette = FRNG − BFR.",
  },
  {
    subject: "msgn",
    topic: "Production",
    question: "Quelle différence entre flux poussé et flux tendu ?",
    answer: "Le flux poussé produit avant la commande grâce aux prévisions. Le flux tendu lance la production après la commande client.",
  },
  {
    subject: "msgn",
    topic: "Management",
    question: "Qu’est-ce qu’une décision stratégique ?",
    answer: "Une décision de long terme, prise par les dirigeants, souvent coûteuse, importante et difficilement réversible.",
  },
  {
    subject: "msgn",
    topic: "Performance",
    question: "Qu’est-ce que la performance globale ?",
    answer: "La combinaison des performances commerciale, financière, sociale et environnementale.",
  },
];

const STORAGE_KEY = "bacRevisionApp:v1";

const state = {
  subject: "all",
  mode: "quiz",
  currentQuestion: null,
  currentChoices: [],
  currentCorrectIndex: -1,
  answeredCurrent: false,
  lastQuestionIds: [],
  player: "Élève",
  data: {
    players: {},
    mistakes: {},
  },
};

const els = {
  playerForm: document.querySelector("#playerForm"),
  playerName: document.querySelector("#playerName"),
  scoreValue: document.querySelector("#scoreValue"),
  streakValue: document.querySelector("#streakValue"),
  accuracyValue: document.querySelector("#accuracyValue"),
  answeredValue: document.querySelector("#answeredValue"),
  resetPlayerButton: document.querySelector("#resetPlayerButton"),
  subjectList: document.querySelector("#subjectList"),
  leaderboardList: document.querySelector("#leaderboardList"),
  modeTabs: document.querySelectorAll(".mode-tab"),
  activeSubjectLabel: document.querySelector("#activeSubjectLabel"),
  modeTitle: document.querySelector("#modeTitle"),
  questionCount: document.querySelector("#questionCount"),
  quizPanel: document.querySelector("#quizPanel"),
  cardsPanel: document.querySelector("#cardsPanel"),
  mistakesPanel: document.querySelector("#mistakesPanel"),
  questionSubject: document.querySelector("#questionSubject"),
  questionTopic: document.querySelector("#questionTopic"),
  questionText: document.querySelector("#questionText"),
  answerList: document.querySelector("#answerList"),
  feedbackBox: document.querySelector("#feedbackBox"),
  feedbackTitle: document.querySelector("#feedbackTitle"),
  feedbackText: document.querySelector("#feedbackText"),
  nextQuestionButton: document.querySelector("#nextQuestionButton"),
  reviewMistakesButton: document.querySelector("#reviewMistakesButton"),
  cardsGrid: document.querySelector("#cardsGrid"),
  mistakesEmpty: document.querySelector("#mistakesEmpty"),
  mistakesList: document.querySelector("#mistakesList"),
};

function loadData() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored && typeof stored === "object") {
      state.data = {
        players: stored.players || {},
        mistakes: stored.mistakes || {},
      };
      state.player = stored.activePlayer || "Élève";
    }
  } catch {
    state.data = { players: {}, mistakes: {} };
  }
  ensurePlayer(state.player);
  els.playerName.value = state.player;
}

function saveData() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      activePlayer: state.player,
      players: state.data.players,
      mistakes: state.data.mistakes,
    })
  );
}

function ensurePlayer(name) {
  const cleanName = normalizePlayerName(name);
  if (!state.data.players[cleanName]) {
    state.data.players[cleanName] = {
      score: 0,
      streak: 0,
      bestStreak: 0,
      answered: 0,
      correct: 0,
      lastSeen: Date.now(),
    };
  }
  if (!state.data.mistakes[cleanName]) {
    state.data.mistakes[cleanName] = [];
  }
  state.player = cleanName;
  return state.data.players[cleanName];
}

function normalizePlayerName(name) {
  const clean = String(name || "").trim().replace(/\s+/g, " ");
  return clean || "Élève";
}

function getPlayerStats() {
  return ensurePlayer(state.player);
}

function getPlayerMistakes() {
  ensurePlayer(state.player);
  return state.data.mistakes[state.player];
}

function getFilteredQuestions() {
  if (state.subject === "all") return questions;
  return questions.filter((question) => question.subject === state.subject);
}

function getFilteredCards() {
  if (state.subject === "all") return qaCards;
  return qaCards.filter((card) => card.subject === state.subject);
}

function pickQuestion(fromMistakes = false) {
  let pool = getFilteredQuestions();

  if (fromMistakes) {
    const mistakeIds = new Set(getPlayerMistakes());
    pool = pool.filter((question) => mistakeIds.has(question.id));
  }

  if (!pool.length) {
    pool = getFilteredQuestions();
  }

  const freshPool = pool.filter((question) => !state.lastQuestionIds.includes(question.id));
  const finalPool = freshPool.length ? freshPool : pool;
  const next = finalPool[Math.floor(Math.random() * finalPool.length)];

  state.currentQuestion = next;
  state.answeredCurrent = false;
  state.lastQuestionIds = [next.id, ...state.lastQuestionIds].slice(0, 8);
  renderQuestion();
}

function renderQuestion() {
  const question = state.currentQuestion || getFilteredQuestions()[0];
  if (!question) return;
  const shuffled = shuffleChoices(question.choices, question.correct);

  state.currentChoices = shuffled.choices;
  state.currentCorrectIndex = shuffled.correct;

  els.questionSubject.textContent = subjects[question.subject].label;
  els.questionTopic.textContent = question.topic;
  els.questionText.textContent = question.question;
  els.answerList.innerHTML = "";
  els.feedbackBox.hidden = true;
  els.feedbackBox.className = "feedback";

  state.currentChoices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => answerQuestion(index));
    els.answerList.appendChild(button);
  });
}

function answerQuestion(index) {
  if (state.answeredCurrent || !state.currentQuestion) return;
  state.answeredCurrent = true;

  const question = state.currentQuestion;
  const choices = state.currentChoices.length ? state.currentChoices : question.choices;
  const correctIndex = state.currentCorrectIndex >= 0 ? state.currentCorrectIndex : question.correct;
  const correct = index === correctIndex;
  const stats = getPlayerStats();
  let pointsEarned = 0;

  stats.answered += 1;
  stats.lastSeen = Date.now();

  if (correct) {
    stats.correct += 1;
    stats.streak += 1;
    stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
    const streakBonus = stats.streak >= 3 ? 5 : 0;
    pointsEarned = 10 + streakBonus;
    stats.score += pointsEarned;
    removeMistake(question.id);
  } else {
    stats.streak = 0;
    addMistake(question.id);
  }

  [...els.answerList.children].forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === correctIndex) button.classList.add("correct");
    if (buttonIndex === index && !correct) button.classList.add("wrong");
  });

  els.feedbackBox.hidden = false;
  els.feedbackBox.classList.add(correct ? "success" : "error");
  els.feedbackTitle.textContent = correct ? `Bien joué : +${pointsEarned} points` : "À revoir";
  els.feedbackText.textContent = correct
    ? `${question.explanation}${stats.streak >= 3 ? " Bonus de série : +5 points." : ""}`
    : `Bonne réponse : ${choices[correctIndex]}. ${question.explanation}`;

  saveData();
  renderDashboard();
  renderMistakes();
}

function addMistake(questionId) {
  const mistakes = getPlayerMistakes();
  if (!mistakes.includes(questionId)) {
    mistakes.unshift(questionId);
  }
}

function removeMistake(questionId) {
  const mistakes = getPlayerMistakes();
  const index = mistakes.indexOf(questionId);
  if (index >= 0) mistakes.splice(index, 1);
}

function shuffleChoices(choices, correctIndex) {
  const entries = choices.map((choice, index) => ({
    choice,
    correct: index === correctIndex,
  }));

  for (let index = entries.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [entries[index], entries[swapIndex]] = [entries[swapIndex], entries[index]];
  }

  return {
    choices: entries.map((entry) => entry.choice),
    correct: entries.findIndex((entry) => entry.correct),
  };
}

function renderSubjects() {
  els.subjectList.innerHTML = "";
  Object.entries(subjects).forEach(([key, subject]) => {
    const count = key === "all" ? questions.length : questions.filter((question) => question.subject === key).length;
    const button = document.createElement("button");
    button.className = `subject-button${state.subject === key ? " active" : ""}`;
    button.type = "button";
    button.innerHTML = `
      <span class="subject-dot" style="background:${subject.color}"></span>
      <span>${subject.label}</span>
      <small>${count}</small>
    `;
    button.addEventListener("click", () => {
      state.subject = key;
      renderAll();
      pickQuestion();
    });
    els.subjectList.appendChild(button);
  });
}

function renderDashboard() {
  const stats = getPlayerStats();
  const accuracy = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : 0;

  els.scoreValue.textContent = stats.score;
  els.streakValue.textContent = stats.streak;
  els.accuracyValue.textContent = `${accuracy}%`;
  els.answeredValue.textContent = stats.answered;

  const ranked = Object.entries(state.data.players)
    .map(([name, player]) => ({ name, ...player }))
    .sort((a, b) => b.score - a.score || b.bestStreak - a.bestStreak || b.correct - a.correct)
    .slice(0, 6);

  els.leaderboardList.innerHTML = "";
  if (!ranked.length) {
    els.leaderboardList.innerHTML = "<li><strong>Élève</strong><span>0 point</span></li>";
    return;
  }

  ranked.forEach((player) => {
    const item = document.createElement("li");
    const accuracyLabel = player.answered ? `${Math.round((player.correct / player.answered) * 100)}%` : "0%";
    item.innerHTML = `<strong>${escapeHtml(player.name)}</strong><span>${player.score} pts · ${accuracyLabel} réussite · série max ${player.bestStreak}</span>`;
    els.leaderboardList.appendChild(item);
  });
}

function renderMode() {
  els.modeTabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.mode === state.mode));

  els.quizPanel.classList.toggle("active", state.mode === "quiz");
  els.cardsPanel.classList.toggle("active", state.mode === "cards");
  els.mistakesPanel.classList.toggle("active", state.mode === "mistakes");

  const titles = {
    quiz: "Mode quiz",
    cards: "Questions-réponses",
    mistakes: "Mes erreurs",
  };

  els.modeTitle.textContent = titles[state.mode];
}

function renderStudyStrip() {
  const subjectLabel = subjects[state.subject].label;
  const questionCount = getFilteredQuestions().length;
  els.activeSubjectLabel.textContent = state.subject === "all" ? "Toutes les matières" : subjectLabel;
  els.questionCount.textContent = `${questionCount} question${questionCount > 1 ? "s" : ""}`;
}

function renderCards() {
  const cards = getFilteredCards();
  els.cardsGrid.innerHTML = "";

  cards.forEach((card) => {
    const details = document.createElement("details");
    details.className = "qa-card";
    details.innerHTML = `
      <summary>
        ${escapeHtml(card.question)}
        <span>${escapeHtml(subjects[card.subject].label)} · ${escapeHtml(card.topic)}</span>
      </summary>
      <div class="card-answer">
        <p>${escapeHtml(card.answer)}</p>
      </div>
    `;
    els.cardsGrid.appendChild(details);
  });
}

function renderMistakes() {
  const mistakeIds = getPlayerMistakes();
  const mistakeQuestions = mistakeIds
    .map((id) => questions.find((question) => question.id === id))
    .filter(Boolean)
    .filter((question) => state.subject === "all" || question.subject === state.subject);

  els.mistakesEmpty.hidden = mistakeQuestions.length > 0;
  els.mistakesList.innerHTML = "";

  mistakeQuestions.forEach((question) => {
    const card = document.createElement("article");
    card.className = "mistake-card";
    card.innerHTML = `
      <p class="eyebrow">${escapeHtml(subjects[question.subject].label)} · ${escapeHtml(question.topic)}</p>
      <h3>${escapeHtml(question.question)}</h3>
      <div class="correct-answer">${escapeHtml(question.choices[question.correct])}</div>
      <p>${escapeHtml(question.explanation)}</p>
    `;
    els.mistakesList.appendChild(card);
  });
}

function renderAll() {
  renderSubjects();
  renderDashboard();
  renderMode();
  renderStudyStrip();
  renderCards();
  renderMistakes();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

els.playerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = normalizePlayerName(els.playerName.value);
  ensurePlayer(name);
  saveData();
  renderAll();
});

els.resetPlayerButton.addEventListener("click", () => {
  state.data.players[state.player] = {
    score: 0,
    streak: 0,
    bestStreak: 0,
    answered: 0,
    correct: 0,
    lastSeen: Date.now(),
  };
  state.data.mistakes[state.player] = [];
  saveData();
  renderAll();
});

els.modeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    state.mode = tab.dataset.mode;
    renderAll();
  });
});

els.nextQuestionButton.addEventListener("click", () => pickQuestion());

els.reviewMistakesButton.addEventListener("click", () => {
  state.mode = "quiz";
  renderAll();
  pickQuestion(true);
});

loadData();
renderAll();
pickQuestion();
