const { PrismaClient } = require("../src/generated/prisma");
const prisma = new PrismaClient();

const faqs = [
    // Processus d’admission
    {
        question: "Est-ce que je peux me retirer du COOP à n’importe quel moment ?",
        reponse: "Comme pour les cours ordinaires, le retrait du mode COOP est soumis à des dates limites. Si tu te retires du mode coopératif à l’intérieur des 10 jours ouvrables de la session, tu seras remboursé les frais pour la session en cours, mais pas ceux des sessions antérieures. Il est possible de consulter les dates limites ici.",
        categorie: "Processus d’admission",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Comment postuler au COOP ?",
        reponse: "Pour postuler au mode COOP, tu dois remplir le formulaire d’inscription au travers de la plateforme La Cité Emplois tout en respectant les dates limites. L’inscription doit être faite au moins 2 trimestres avant le placement COOP.",
        categorie: "Processus d’admission",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Est-ce que le COOP est un service de jumelage ?",
        reponse: "Non. Tu es responsable de trouver ton propre placement COOP, mais tu es appuyé par notre service.",
        categorie: "Processus d’admission",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Qu’est-ce qui arrive si je me retire du mode coopératif ?",
        reponse: "Tu seras transféré dans ton programme d’étude régulier sans mention COOP et pourra diplômer lorsque tu auras complété les exigences nécessaires.",
        categorie: "Processus d’admission",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Si je retire un cours pour passer une reconnaissance des acquis, est-ce que cela affecte mes conditions d’admissions ?",
        reponse: "Non, le fait de retirer un cours et de le remplacer par une note obtenue lors d’une reconnaissance des acquis n’affecte pas les conditions d’admissions.",
        categorie: "Processus d’admission",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Puis-je faire reconnaitre de l’expérience passée ?",
        reponse: "Malheureusement, non, il faut acquérir l’expérience au trimestre identifié dans le cheminement scolaire.",
        categorie: "Processus d’admission",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Quelles sont les conditions générales du COOP ?",
        reponse: "Tous les étudiant.e.s COOP doivent adhérer aux conditions générales qui ont été mises sur place pour profiter pleinement du programme coopératif.",
        categorie: "Processus d’admission",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Ais-je la garantie un placement COOP ?",
        reponse: "Non. Le processus COOP est compétitif et très similaire à un processus d’embauche régulier.",
        categorie: "Processus d’admission",
        moderateur_id: 1,
        type_reponse: "standard"
    },

    // Trimestre de préparation
    {
        question: "Si mon niveau d’anglais est débutant, est-ce que je peux obtenir un COOP ?",
        reponse: "Si ton niveau d’anglais est débutant, il faut d’abord investir du temps, et ce dès maintenant pour développer ton anglais d’ici ton placement COOP. À part de tes cours d’anglais dans ton programme, il te faut trouver des moyens de pratiquer. Plus tu développes tes compétences en anglais avant ton COOP, moins tu seras limité dans les offres de postes. Tu peux noter dans ton CV que tu as un niveau anglais intermédiaire si tu es en mesure de tenir une entrevue uniquement en anglais pendant au moins 30 minutes. Pour pratiquer, visite La Cité emplois dans la colonne de gauche il y a une boîte à outils. Tu trouveras un document avec des trucs pour pratiquer ton anglais.",
        categorie: "Trimestre de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Comment savoir qui et ma conseillère ?",
        reponse: "Tu peux consulter la trousse d’accueil qui contient les informations ou voir l’information dans l’atelier eCité.",
        categorie: "Trimestre de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Ou sont les bureaux de l’équipe COOP, comment prendre un rendez-vous ?",
        reponse: "Nos bureaux sont présentement situés au B1015 et au C1080. Pour prendre un rendez-vous avec ta conseillère, il est préférable de communiquer directement avec elle, car elle n’est pas toujours présente au campus.",
        categorie: "Trimestre de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "J’ai terminé mon atelier de préparation, maintenant je fais quoi ?",
        reponse: "Une fois l’atelier de préparation terminée tu as en main les outils en mains pour débuter ta recherche : un bon cv, lettre de présentation, stratégie de recherche de placement, faire une bonne entrevue d’embauche et les comportements professionnels en milieu de travail. Tu peux commencer à faire de la recherche auprès d’organisations qui t’intéressent pour faire ton placement COOP. Une session avant ton placement COOP, nous avons toujours une période de blitz avec des affichages ou tu dois postuler sur les différentes offres.",
        categorie: "Trimestre de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Quand est mon stage ?",
        reponse: "Tu peux te brancher sur La Cité Emplois – sous COOP, pour consulter ton tableau de bord et voir ton cheminement COOP. Tu peux aussi consulter le site web suivant : https://www.collegelacite.ca/informations-pour-etudiants#Sequence-etude-travail",
        categorie: "Trimestre de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Où chercher des lieux de stage ?",
        reponse: "Il est possible d’effectuer la recherche sur La Cité Emplois – il y a des offres exclusives pour toi. Il est également possible de faire tes propres recherches en ligne sur les sites des organisations, et d’autres sites de recherche d’emploi.",
        categorie: "Trimestre de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Puis-je faire mon stage au trimestre que je désire ?",
        reponse: "Non, tu dois respecter ton cheminement établi pour tes placements COOP.",
        categorie: "Trimestre de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },

    // Atelier de préparation
    {
        question: "Qu’arrive-t-il si je ne complète pas l’atelier à la date d’échéance ?",
        reponse: "Tu seras retiré du mode coopératif et transféré dans ton programme d’étude régulier.",
        categorie: "Atelier de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Comment savoir si j’ai validé l’atelier ?",
        reponse: "L’atelier est considéré comme validé lorsque les six modules sont complétés, peu importe les notes obtenues.",
        categorie: "Atelier de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "J’ai soumis mon CV dans le pigeonnier et après correction je dois le reprendre. Quand je le reprends je le re soumets dans le pigeonnier ?",
        reponse: "Oui, la conseillère va vérifier le CV à deux reprises.",
        categorie: "Atelier de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Ou est-ce que je dois déposer mon CV ?",
        reponse: "Le pigeonnier deviendra disponible lorsque les tâches préalables auront été accomplies (consultation du contenu et liste de vérification).",
        categorie: "Atelier de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Je vais dans le pigeonnier et je ne vois rien, est-ce normal ?",
        reponse: "Oui, pour libérer le pigeonnier, il faut suivre les étapes et consulter tout le contenu du module.",
        categorie: "Atelier de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "J’ai reçu la rétroaction pour mon CV – j’ai apporté les corrections nécessaires et soumis à nouveau et je n’ai pas de nouvelles depuis 1 semaine, est-ce normal ?",
        reponse: "Bien que le personnel fait de son mieux pour tout revoir le plus rapidement possible (48 h ouvrables), il est possible que le délai de correction se prolonge lorsque nous avons plusieurs activités (ex. Foire de l’emploi). Le délai ne dépassera pas 2 semaines, à moins que la soumission aille lieu avant la fermeture du collège pour le temps des fêtes.",
        categorie: "Atelier de préparation",
        moderateur_id: 1,
        type_reponse: "standard"
    },

    // Recherche de placement COOP
    {
        question: "Qui trouve le placement COOP ?",
        reponse: "C’est principalement l’étudiant.e qui fait les recherches. Nous fournissons les outils pour planifier et préparer la recherche de placement COOP (l’atelier). L’équipe COOP fait de nombreux contacts avec des employeurs durant l’année et organise des événements pour aider l’étudiant.e à faire des rencontres avec des entreprises. L’équipe COOP cherche des postes COOP et des employeurs potentiels qui sont affichés dans la plateforme La Cité emplois qui sont exclusivement disponible pour les étudiant.e.s COOP. L’étudiant doit chercher dans La Cité Emplois ainsi qu’à l’extérieur du collège pour un placement rémunéré.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Est-ce que je peux faire un placement COOP à l’extérieur d’Ottawa ?",
        reponse: "Oui, il est possible de faire un placement COOP à l’extérieur d’Ottawa, voir n’importe où au Canada, mais le placement doit être approuvé par la conseillère au préalable.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Est-ce qu’il y a des placements COOP possibles au collège ?",
        reponse: "Oui, cela est possible dans certains secteurs.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Est-ce que le placement est bénévole ou rémunéré ? Si rémunéré, quel est le salaire ?",
        reponse: "Un placement COOP doit absolument être rémunéré pour être accepté. Le salaire varie selon les employeurs, mais doit être au moins le salaire minimum.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Est-ce normal qu’un employeur ne communique pas avec moi ?",
        reponse: "Oui, si tu n’es pas retenu pour une entrevue, l’employeur n’a pas d’obligation de communiquer avec toi pour t’en aviser.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Combien de contacts faut-il faire avec des employeurs pour obtenir un COOP ?",
        reponse: "Pour avoir du succès dans ta recherche COOP, il faut d’abord que tu utilises les bons outils. Il te faudra une 20e de contacts pour obtenir 2-3 entrevues pour avoir une offre COOP potentielle.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Est-ce possible de faire mon placement COOP à l’extérieur de Canada ?",
        reponse: "Oui, cela peut être possible, cependant il faut que cela soit bien communiqué au préalable pour assurer certains suivis supplémentaires.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "J’occupe présentement un emploi dans mon domaine d’études, est-ce que cela peut compter comme un placement COOP ?",
        reponse: "Oui, cela est possible si l’emploi est à temps plein et répond aux exigences du programme. Il faut faire approuver au préalable le poste par ta conseillère.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Quelle est la durée minimale d’un stage COOP ?",
        reponse: "La durée minimale d’un stage COOP doit être de 420 heures afin d’être reconnu.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "J’ai trouvé ma propre offre pour un placement, que dois-je faire pour le faire approuver ?",
        reponse: "Aller remplir le formulaire « Déclarer un placement COOP » dans La Cité Emplois en remplissant les champs obligatoires – attention le fait de remplir le formulaire ne confirme pas que ton placement est accepté. Ta conseillère communiquera avec toi pour valider le tout.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Je ne vois pas d’affichages de poste dans la plateforme La Cité Emplois, est-ce normal ?",
        reponse: "Oui, cela peut être normal si tu n’as pas complété ton atelier de préparation au placement COOP, les affichages sont bloqués.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Est-ce que je peux accepter un poste qui me paye 100 % à commission ?",
        reponse: "Les étudiant.e.s COOP ne peuvent pas accepter un poste qui rémunère strictement à commission. Les étudiant.e.s doivent recevoir un salaire approprié, qui est au moins le salaire minimum.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "Est-ce que je peux continuer ma recherche de COOP une fois que j’ai accepté un poste ?",
        reponse: "Non. Lorsque tu as accepté un poste COOP, tu dois arrêter ta recherche.",
        categorie: "Recherche de placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },

    // Pendant mon placement COOP
    {
        question: "Dois-je absolument suivre la séquence stage/étude prescrite par le bureau COOP ?",
        reponse: "Oui, cependant nous pouvons permettre des exceptions pour des raisons exceptionnelles qui doivent être validées au préalable.",
        categorie: "Pendant mon placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },
    {
        question: "J’ai un voyage de planifié pendant la période où a lieu mon placement et je veux faire COOP. Qu’est-ce que je fais ?",
        reponse: "Pour qu’un placement COOP soit réussi, tu dois faire un minimum de 420 heures pendant la période identifiée au cheminement scolaire. Si le voyage que tu as prévu t’empêche, d’atteindre les heures, le COOP ne t’es pas recommandé.",
        categorie: "Pendant mon placement COOP",
        moderateur_id: 1,
        type_reponse: "standard"
    },

    // // Frais COOP
    // {
    //     question: "Comment payer les frais de 350 $ ?",
    //     reponse: "Si tu étais inscrit au mode coopératif directement lors de ton admission au collège, les frais accessoires t’ont été facturés à ce moment-là et tu les as déjà payés. Si tu t’es inscrit via notre formulaire d’inscription, le bureau des admissions te facturera les frais et tu dois les payer sur ton portail étudiant.",
    //     categorie: "Frais COOP",
    //     moderateur_id: 1,
    //     type_reponse: "standard"
    // },
    // {
    //     question: "Comment savoir si j’ai payé mes frais COOP ?",
    //     reponse: "Lorsque le bureau des admissions appliquera les frais COOP, tu pourras voir le solde à payer sur la page d’accueil de ton portail étudiant. Tu peux vérifier les détails dans ton état financier en te branchant à ton portail, sous APPS, Dossier étudiant, libre-service, finances, interrogation comptes ou tu peux consulter l’onglet activité et frais exigibles. En cas de doute, tu peux consulter le bureau des admissions.",
    //     categorie: "Frais COOP",
    //     moderateur_id: 1,
    //     type_reponse: "standard"
    // },

    // // Étudiant.e.s internationaux
    // {
    //     question: "Si je suis étudiant.e international.e, est-ce que je peux me trouver un COOP ?",
    //     reponse: "Oui, absolument. Beaucoup l’ont déjà fait. Cependant, tu verras que beaucoup de postes au gouvernement provincial et fédéral ne sont pas accessibles aux étudiants internationaux. La raison est qu’un poste étudiant demande déjà un processus d’évaluation de la sécurité et seuls les processus pour les résidents permanents et citoyens canadiens sont possibles quelques mois avant le placement Coop. Si tu es étudiant international, vise surtout les entreprises privées et les organismes communautaires.",
    //     categorie: "Étudiant.e.s internationaux",
    //     moderateur_id: 1,
    //     type_reponse: "standard"
    // },
    // {
    //     question: "J’ai un permis d’études et un permis de travail, je dois demander un permis de stage ?",
    //     reponse: "Oui, un placement COOP est considéré comme un cours, donc le permis de travail ne suffit pas, il faut demander un permis de stage auprès de l’IRCC.",
    //     categorie: "Étudiant.e.s internationaux",
    //     moderateur_id: 1,
    //     type_reponse: "standard"
    // },

    // Contacts génériques
    {
        question: "Les contacts génériques en cas de besoins :",
        reponse: "Voici un courriel générique : emploi-coop@collegelacite.ca\nService de placement en emploi, pièce B1015\nTéléphone : 613 742-2483, poste 2477\nTélécopieur : 613 742-2474",
        categorie: "Contacts",
        moderateur_id: 1,
        type_reponse: "standard"
    }
];

async function main() {
    for (const faq of faqs) {
        await prisma.repertoireFAQ.create({ data: faq });
    }
    console.log('Seed completed!');
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });