/**
 * $: this char will be replaced by "male" or "female"
**/

export const TYPES = {
    // 2 items per row
    grid: "grid",
    gridEmoji: "gridEmoji",
    // one item per row
    row: "column",
    // 2 elements on the first line & 3rd one taking full width
    gridTwoOne: "gridTwoOne",
    // one left image and list of answers on the right
    imgFullHeightLeft: "imgFullHeightLeft",
    // normal grid with an image at bottom
    gridImgEnd: "gridImgEnd",
    // multi select grid 3 items per row
    multiSelect: "multiSelect",
    // rating design from bad to excellent
    rating: "rating",
}

export const questionnaireDataV2_en = [
    {
        isStoppage: false,
        type: TYPES.grid,
        question: "What is your goal?",
        subQuestion: "Please select your first priority.",
        possibleAnswers: [
            {
                text: "Passive income",
                imageUrl: "/assets/goal/$/18-25/1.png"
            },
            {
                text: "Side hustle",
                imageUrl: "/assets/goal/$/18-25/2.png"
            },
            {
                text: "Multiply savings",
                imageUrl: "/assets/goal/$/18-25/3.png"
            },
            {
                text: "Other",
                imageUrl: "/assets/goal/$/18-25/4.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "Are you satisfied with your current income?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Yes",
                imageUrl: "/assets/income-level/high.svg"
            },
            {
                text: "Somewhat",
                imageUrl: "/assets/income-level/middle.svg"
            },
            {
                text: "No, I am not satisfied",
                imageUrl: "/assets/income-level/low.svg"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "How much more would you like to earn annually?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "$50,000 - $10,000",
                imageUrl: ""
            },
            {
                text: "$100,000 - $250,000",
                imageUrl: ""
            },
            {
                text: "More than $250,000",
                imageUrl: ""
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.gridTwoOne,
        question: "What is your current income source?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Full time job",
                imageUrl: "/assets/income-source/1.png"
            },
            {
                text: "Part-time job",
                imageUrl: "/assets/income-source/2.png"
            },
            {
                text: "Passive income from investing",
                imageUrl: "/assets/income-source/3.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.imgFullHeightLeft,
        question: "Have you ever had the experience of living paycheck to paycheck?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Yes",
                imageUrl: "/assets/afford/$/18-25/background.png"
            },
            {
                text: "Sometimes",
                imageUrl: "/assets/afford/$/18-25/background.png"
            },
            {
                text: "No",
                imageUrl: "/assets/afford/$/18-25/background.png"
            },
            {
                text: "I prefer not to answer",
                imageUrl: "/assets/afford/$/18-25/background.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "How much do you know about financial planning?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "A lot",
                imageUrl: ""
            },
            {
                text: "A little",
                imageUrl: ""
            },
            {
                text: "Nothing",
                imageUrl: ""
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.imgFullHeightLeft,
        question: "Do you have savings in case of an emergency?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Yes",
                imageUrl: "/assets/credit-card/$/18-25/background.png"
            },
            {
                text: "Somewhat, but not enough",
                imageUrl: "/assets/credit-card/$/18-25/background.png"
            },
            {
                text: "No",
                imageUrl: "/assets/credit-card/$/18-25/background.png"
            },
            {
                text: "Not sure",
                imageUrl: "/assets/credit-card/$/18-25/background.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "Do you have any debts or loans?",
        subQuestion: "Please specify the debt type.",
        possibleAnswers: [
            {
                text: "Mortgage",
                imageUrl: "/assets/debt/1.png"
            },
            {
                text: "Auto loan",
                imageUrl: "/assets/debt/2.png"
            },
            {
                text: "Student loan",
                imageUrl: "/assets/debt/3.png"
            },
            {
                text: "Credit card debt",
                imageUrl: "/assets/debt/4.png"
            },
            {
                text: "I don't have any debts",
                imageUrl: ""
            },
        ]
    },
    {
        isStoppage: false,
        type: TYPES.gridEmoji,
        question: "How often do you feel stressed about your financial situation?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Very often I'm always worried about bills",
                imageUrl: "/assets/stress/1.png"
            },
            {
                text: "Sometimes due to unexpected expenses",
                imageUrl: "/assets/stress/2.png"
            },
            {
                text: "Rarely, I try not to stress about money",
                imageUrl: "/assets/stress/3.png"
            },
            {
                text: "Never, I'm completely comfortable",
                imageUrl: "/assets/stress/4.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.imgFullHeightLeft,
        question: "How often do you feel exhausted or burnt out from working long hours?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Always",
                imageUrl: "/assets/retirement/$/18-25/background.png"
            },
            {
                text: "Sometimes",
                imageUrl: "/assets/retirement/$/18-25/background.png"
            },
            {
                text: "Rarely or never",
                imageUrl: "/assets/retirement/$/18-25/background.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.gridEmoji,
        question: "How much do you value your free time and personal life?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "I prioritize personal life over work",
                imageUrl: "/assets/saving-money/1.png"
            },
            {
                text: "I try to balance my work and personal life",
                imageUrl: "/assets/saving-money/2.png"
            },
            {
                text: "I sacrifice my free time to work more",
                imageUrl: "/assets/saving-money/3.png"
            },
            {
                text: "I don't have much free time due to work",
                imageUrl: "/assets/saving-money/4.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "Do you have a side hustle that provides you with a passive income stream?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Yes, I have a side hustle",
                imageUrl: ""
            },
            {
                text: "No, but I'm interested in starting one",
                imageUrl: ""
            },
            {
                text: "No, I'm not interested",
                imageUrl: ""
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.multiSelect,
        question: "Choose additional income sources you are interested in",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Investing",
                imageUrl: ""
            },
            {
                text: "Stocks",
                imageUrl: ""
            },
            {
                text: "Crypto",
                imageUrl: ""
            },
            {
                text: "Freelance",
                imageUrl: ""
            },
            {
                text: "Business",
                imageUrl: ""
            },
            {
                text: "Side hustle",
                imageUrl: ""
            },
            {
                text: "Passive income",
                imageUrl: ""
            },
            {
                text: "Part-time job",
                imageUrl: ""
            },
            {
                text: "Renting out",
                imageUrl: ""
            },
            {
                text: "Entrepreneurship",
                imageUrl: ""
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.multiSelect,
        question: "Choose companies you would have invested in to build wealth",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Microsoft",
                imageUrl: "/assets/companies/microsoft.svg"
            },
            {
                text: "Netflix",
                imageUrl: "/assets/companies/netflix.svg"
            },
            {
                text: "Apple",
                imageUrl: "/assets/companies/apple.svg"
            },
            {
                text: "Tesla",
                imageUrl: "/assets/companies/tesla.svg"
            },
            {
                text: "Shell",
                imageUrl: "/assets/companies/shell.svg"
            },
            {
                text: "Bitcoin",
                imageUrl: "/assets/companies/bitcoin.svg"
            },
            {
                text: "Amazon",
                imageUrl: "/assets/companies/amazon.svg"
            },
            {
                text: "MacDonals",
                imageUrl: "/assets/companies/mcdonalds.svg"
            },
            {
                text: "Google",
                imageUrl: "/assets/companies/google.svg"
            },
            {
                text: "Exxon",
                imageUrl: "/assets/companies/exxon.svg"
            },
            {
                text: "Pfizer",
                imageUrl: "/assets/companies/pfizer.svg"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.rating,
        question: "How important is financial freedom to you?",
        subQuestion: "",
        leftText: "Not important",
        rightText: "Very important",
        possibleAnswers: [
            {
                text: "Not important",
                imageUrl: "/assets/icons/thumb-down.png"
            },
            {
                text: "Maybe important",
                imageUrl: "/assets/icons/thumb-down.png"
            },
            {
                text: "Important",
                imageUrl: "/assets/icons/person.png"
            },
            {
                text: "Often important",
                imageUrl: "/assets/icons/thumb-up.png"
            },
            {
                text: "Very important",
                imageUrl: "/assets/icons/thumb-up.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.rating,
        question: "Rate your knowledge to create passive income by investing",
        subQuestion: "",
        leftText: "I need more information",
        rightText: "I am totally prepared",
        possibleAnswers: [
            {
                text: "I need more information",
                imageUrl: "/assets/icons/thumb-down.png"
            },
            {
                text: "I need little information",
                imageUrl: "/assets/icons/thumb-down.png"
            },
            {
                text: "I am half prepared",
                imageUrl: "/assets/icons/person.png"
            },
            {
                text: "I am near to be prepared",
                imageUrl: "/assets/icons/thumb-up.png"
            },
            {
                text: "I am totally prepared",
                imageUrl: "/assets/icons/thumb-up.png"
            }
        ]
    },
    {
        isStoppage: true,
        stoppageNumber: 1
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "Is there something you have dreamed about but cannot afford right now?",
        subQuestion: "You're more likely to reach your goal if you have something important to aim for",
        possibleAnswers: [
            {
                text: "Buy a house",
                imageUrl: "/assets/accumulate/$/1.png"
            },
            {
                text: "Wedding",
                imageUrl: "/assets/accumulate/$/2.png"
            },
            {
                text: "See the world",
                imageUrl: "/assets/accumulate/$/3.png"
            },
            {
                text: "Buy a car",
                imageUrl: "/assets/accumulate/$/4.png"
            },
            {
                text: "Retirement",
                imageUrl: "/assets/accumulate/$/5.png"
            },
            {
                text: "Other",
                imageUrl: ""
            },
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "When do you need it by?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "As soon as possible",
                imageUrl: ""
            },
            {
                text: "Over the next 3 months",
                imageUrl: ""
            },
            {
                text: "In the coming year",
                imageUrl: ""
            },
            {
                text: "I have not decided yet",
                imageUrl: ""
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "How much time are you ready to spend to achieve your goal?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "5 min/day",
                imageUrl: ""
            },
            {
                text: "10 min/day",
                imageUrl: ""
            },
            {
                text: "15 min/day",
                imageUrl: ""
            },
            {
                text: "20 min/day",
                imageUrl: ""
            }
        ]
    },
    {
        isStoppage: true,
        stoppageNumber: 2
    },
    {
        isStoppage: true,
        stoppageNumber: 3
    }, 
    {
        isStoppage: true,
        stoppageNumber: 4
    },
    {
        isStoppage: true,
        stoppageNumber: 5
    },
    {
        isStoppage: true,
        stoppageNumber: 6
    }
];

export const questionnaireDataV2_fr = [
    {
        isStoppage: false,
        type: TYPES.grid,
        question: "Quel est votre objectif ?",
        subQuestion: "Sélectionnez votre priorité principale.",
        possibleAnswers: [
            {
                text: "Revenu passif",
                imageUrl: "/assets/goal/$/18-25/1.png"
            },
            {
                text: "Activité secondaire",
                imageUrl: "/assets/goal/$/18-25/2.png"
            },
            {
                text: "Multiplier les économies",
                imageUrl: "/assets/goal/$/18-25/3.png"
            },
            {
                text: "Autre",
                imageUrl: "/assets/goal/$/18-25/4.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "Êtes-vous satisfait de votre revenu actuel ?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Oui",
                imageUrl: "/assets/income-level/high.svg"
            },
            {
                text: "Un peu",
                imageUrl: "/assets/income-level/middle.svg"
            },
            {
                text: "Non, je ne suis pas satisfait",
                imageUrl: "/assets/income-level/low.svg"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "De combien aimeriez-vous augmenter vos revenus annuels ?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "50 000 $ - 100 000 $",
                imageUrl: ""
            },
            {
                text: "100 000 $ - 250 000 $",
                imageUrl: ""
            },
            {
                text: "Plus de 250 000 $",
                imageUrl: ""
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.gridTwoOne,
        question: "Quelle est votre source de revenus actuelle ?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Emploi à temps plein",
                imageUrl: "/assets/income-source/1.png"
            },
            {
                text: "Emploi à temps partiel",
                imageUrl: "/assets/income-source/2.png"
            },
            {
                text: "Revenus passifs provenant de l'investissement",
                imageUrl: "/assets/income-source/3.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.imgFullHeightLeft,
        question: "Avez-vous déjà vécu d'un salaire à l'autre ?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Oui",
                imageUrl: "/assets/afford/$/18-25/background.png"
            },
            {
                text: "Parfois",
                imageUrl: "/assets/afford/$/18-25/background.png"
            },
            {
                text: "Non",
                imageUrl: "/assets/afford/$/18-25/background.png"
            },
            {
                text: "Je préfère ne pas répondre",
                imageUrl: "/assets/afford/$/18-25/background.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "Comment vous estimez vos connaissances en matière de planification financière?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Beaucoup",
                imageUrl: ""
            },
            {
                text: "Un peu",
                imageUrl: ""
            },
            {
                text: "Rien",
                imageUrl: ""
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.imgFullHeightLeft,
        question: "Avez-vous des économies en cas d'urgence?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Oui",
                imageUrl: "/assets/credit-card/$/18-25/background.png"
            },
            {
                text: "Un peu, mais pas assez",
                imageUrl: "/assets/credit-card/$/18-25/background.png"
            },
            {
                text: "Non",
                imageUrl: "/assets/credit-card/$/18-25/background.png"
            },
            {
                text: "Je ne suis pas sûr(e)",
                imageUrl: "/assets/credit-card/$/18-25/background.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "Avez-vous des dettes ou des prêts en cours?",
        subQuestion: "Veuillez préciser le type de dette.",
        possibleAnswers: [
            {
                text: "Hypothèque",
                imageUrl: "/assets/debt/1.png"
            },
            {
                text: "Prêt auto",
                imageUrl: "/assets/debt/2.png"
            },
            {
                text: "Prêt étudiant",
                imageUrl: "/assets/debt/3.png"
            },
            {
                text: "Dette de carte de crédit",
                imageUrl: "/assets/debt/4.png"
            },
            {
                text: "Je n'ai aucune dette",
                imageUrl: ""
            },
        ]
    },
    {
        isStoppage: false,
        type: TYPES.gridEmoji,
        question: "À quelle fréquence vous sentez-vous stressé(e) par votre situation financière?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Très souvent, je suis toujours inquiet(ète) pour les factures",
                imageUrl: "/assets/stress/1.png"
            },
            {
                text: "Parfois, en raison de dépenses imprévues",
                imageUrl: "/assets/stress/2.png"
            },
            {
                text: "Rarement, j'essaie de ne pas stresser à propos de l'argent",
                imageUrl: "/assets/stress/3.png"
            },
            {
                text: "Jamais, je suis totalement à l'aise",
                imageUrl: "/assets/stress/4.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.imgFullHeightLeft,
        question: "À quelle fréquence vous sentez-vous épuisé(e) ou surchargé(e) de travail en raison de longues heures?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Toujours",
                imageUrl: "/assets/retirement/$/18-25/background.png"
            },
            {
                text: "Parfois",
                imageUrl: "/assets/retirement/$/18-25/background.png"
            },
            {
                text: "Rarement ou jamais",
                imageUrl: "/assets/retirement/$/18-25/background.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.gridEmoji,
        question: "Combien valorisez-vous votre temps libre et votre vie personnelle?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Je privilégie ma vie personnelle plutôt que mon travail",
                imageUrl: "/assets/saving-money/1.png"
            },
            {
                text: "J'essaie d'équilibrer mon travail et ma vie personnelle",
                imageUrl: "/assets/saving-money/2.png"
            },
            {
                text: "Je sacrifie mon temps libre pour travailler plus",
                imageUrl: "/assets/saving-money/3.png"
            },
            {
                text: "Je n'ai pas beaucoup de temps libre à cause du travail",
                imageUrl: "/assets/saving-money/4.png"
            }
        ]
    },
    {
            isStoppage: false,
            type: TYPES.row,
            question: "Avez-vous une activité secondaire qui vous fournit un revenu passif?",
            subQuestion: "",
            possibleAnswers: [
                {
                    text: "Oui, j'ai une activité secondaire",
                    imageUrl: ""
                },
                {
                    text: "Non, mais cela m'intéresse d'en commencer une",
                    imageUrl: ""
                },
                {
                    text: "Non, cela ne m'intéresse pas",
                    imageUrl: ""
                }
            ]
    },
    {
            isStoppage: false,
            type: TYPES.multiSelect,
            question: "Choisissez des sources de revenus supplémentaires qui vous intéressent",
            subQuestion: "",
            possibleAnswers: [
                {
                    text: "Investir",
                    imageUrl: ""
                },
                {
                    text: "Actions",
                    imageUrl: ""
                },
                {
                    text: "Crypto",
                    imageUrl: ""
                },
                {
                    text: "Indépendant",
                    imageUrl: ""
                },
                {
                    text: "Entreprise",
                    imageUrl: ""
                },
                {
                    text: "Activité secondaire",
                    imageUrl: ""
                },
                {
                    text: "Revenu passif",
                    imageUrl: ""
                },
                {
                    text: "Travail à temps partiel",
                    imageUrl: ""
                },
                {
                    text: "Location",
                    imageUrl: ""
                },
                {
                    text: "Entrepreneuriat",
                    imageUrl: ""
                }
            ]
    },
    {
        isStoppage: false,
        type: TYPES.multiSelect,
        question: "Choisissez des entreprises dans lesquelles vous auriez investi pour créer de la richesse",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Microsoft",
                imageUrl: "/assets/companies/microsoft.svg"
            },
            {
                text: "Netflix",
                imageUrl: "/assets/companies/netflix.svg"
            },
            {
                text: "Apple",
                imageUrl: "/assets/companies/apple.svg"
            },
            {
                text: "Tesla",
                imageUrl: "/assets/companies/tesla.svg"
            },
            {
                text: "Shell",
                imageUrl: "/assets/companies/shell.svg"
            },
            {
                text: "Bitcoin",
                imageUrl: "/assets/companies/bitcoin.svg"
            },
            {
                text: "Amazon",
                imageUrl: "/assets/companies/amazon.svg"
            },
            {
                text: "MacDonals",
                imageUrl: "/assets/companies/mcdonalds.svg"
            },
            {
                text: "Google",
                imageUrl: "/assets/companies/google.svg"
            },
            {
                text: "Exxon",
                imageUrl: "/assets/companies/exxon.svg"
            },
            {
                text: "Pfizer",
                imageUrl: "/assets/companies/pfizer.svg"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.rating,
        question: "À quel point la liberté financière est-elle importante pour vous?",
        subQuestion: "",
        leftText: "Pas important",
        rightText: "Très important",
        possibleAnswers: [
            {
                text: "Pas important",
                imageUrl: "/assets/icons/thumb-down.png"
            },
            {
                text: "Peut-être important",
                imageUrl: "/assets/icons/thumb-down.png"
            },
            {
                text: "Important",
                imageUrl: "/assets/icons/person.png"
            },
            {
                text: "Souvent important",
                imageUrl: "/assets/icons/thumb-up.png"
            },
            {
                text: "Très important",
                imageUrl: "/assets/icons/thumb-up.png"
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.rating,
        question: "Évaluez vos connaissances pour créer un revenu passif en investissant",
        subQuestion: "",
        leftText: "J'ai besoin de plus d'informations",
        rightText: "Je suis totalement prêt",
        possibleAnswers: [
            {
                text: "J'ai besoin de plus d'informations",
                imageUrl: "/assets/icons/thumb-down.png"
            },
            {
                text: "J'ai besoin de peu d'informations",
                imageUrl: "/assets/icons/thumb-down.png"
            },
            {
                text: "Je suis à moitié prêt",
                imageUrl: "/assets/icons/person.png"
            },
            {
                text: "Je suis presque prêt",
                imageUrl: "/assets/icons/thumb-up.png"
            },
            {
                text: "Je suis totalement prêt",
                imageUrl: "/assets/icons/thumb-up.png"
            }
        ]
    },
    {
        isStoppage: true,
        stoppageNumber: 1
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "Y a-t-il quelque chose que vous avez rêvé mais que vous ne pouvez pas vous permettre en ce moment?",
        subQuestion: "Vous êtes plus susceptible d'atteindre votre objectif si vous avez quelque chose d'important à viser",
        possibleAnswers: [
            {
                text: "Acheter une maison",
                imageUrl: "/assets/accumulate/$/1.png"
            },
            {
                text: "Mariage",
                imageUrl: "/assets/accumulate/$/2.png"
            },
            {
                text: "Voir le monde",
                imageUrl: "/assets/accumulate/$/3.png"
            },
            {
                text: "Acheter une voiture",
                imageUrl: "/assets/accumulate/$/4.png"
            },
            {
                text: "Retraite",
                imageUrl: "/assets/accumulate/$/5.png"
            },
            {
                text: "Autre",
                imageUrl: ""
            },
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "Quand en avez-vous besoin?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "Dès que possible",
                imageUrl: ""
            },
            {
                text: "Au cours des 3 prochains mois",
                imageUrl: ""
            },
            {
                text: "Dans l'année à venir",
                imageUrl: ""
            },
            {
                text: "Je n'ai pas encore décidé",
                imageUrl: ""
            }
        ]
    },
    {
        isStoppage: false,
        type: TYPES.row,
        question: "Combien de temps êtes-vous prêt à passer pour atteindre votre objectif?",
        subQuestion: "",
        possibleAnswers: [
            {
                text: "5 min/jour",
                imageUrl: ""
            },
            {
                text: "10 min/jour",
                imageUrl: ""
            },
            {
                text: "15 min/jour",
                imageUrl: ""
            },
            {
                text: "20 min/jour",
                imageUrl: ""
            }
        ]
    },
    {
        isStoppage: true,
        stoppageNumber: 2
    },
    {
        isStoppage: true,
        stoppageNumber: 3
    }, 
    {
        isStoppage: true,
        stoppageNumber: 4
    },
    {
        isStoppage: true,
        stoppageNumber: 5
    },
    {
        isStoppage: true,
        stoppageNumber: 6
    }
];

export const questionnaireDataV2_ar = [
    {
      "isStoppage": false,
      "type": TYPES.grid,
      "question": "ما هو هدفك؟",
      "subQuestion": "الرجاء تحديد أولويتك الأولى.",
      "possibleAnswers": [
        {
          "text": "الدخل السلبي",
          "imageUrl": "/assets/goal/$/18-25/1.png"
        },
        {
          "text": "صخب جانبي",
          "imageUrl": "/assets/goal/$/18-25/2.png"
        },
        {
          "text": "اضرب المدخرات",
          "imageUrl": "/assets/goal/$/18-25/3.png"
        },
        {
          "text": "آخر",
          "imageUrl": "/assets/goal/$/18-25/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "هل أنت راضٍ عن دخلك الحالي؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "نعم",
          "imageUrl": "/assets/income-level/high.svg"
        },
        {
          "text": "قليلا",
          "imageUrl": "/assets/income-level/middle.svg"
        },
        {
          "text": "لا ، أنا لست راضيا",
          "imageUrl": "/assets/income-level/low.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "كم تود أن تكسب سنويا؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "50،000 دولار - 10،000 دولار",
          "imageUrl": ""
        },
        {
          "text": "100،000 دولار - 250،000 دولار",
          "imageUrl": ""
        },
        {
          "text": "أكثر من 250،000 دولار",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridTwoOne,
      "question": "ما هو مصدر دخلك الحالي؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "وظيفة بدوام كامل",
          "imageUrl": "/assets/income-source/1.png"
        },
        {
          "text": "وظيفة بدوام جزئي",
          "imageUrl": "/assets/income-source/2.png"
        },
        {
          "text": "دخل سلبي من الاستثمار",
          "imageUrl": "/assets/income-source/3.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "هل سبق لك أن حصلت على تجربة راتب الحية إلى الراتب؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "نعم",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "أحيانا",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "لا",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "أنا أفضل عدم الإجابة",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "كم تعرف عن التخطيط المالي؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "كثيراً",
          "imageUrl": ""
        },
        {
          "text": "القليل",
          "imageUrl": ""
        },
        {
          "text": "لا شئ",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "هل لديك مدخرات في حالة الطوارئ؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "نعم",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "إلى حد ما ، ولكن ليس بما يكفي",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "لا",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "غير متأكد",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "هل لديك أي ديون أو قروض؟",
      "subQuestion": "يرجى تحديد نوع الدين.",
      "possibleAnswers": [
        {
          "text": "القرض العقاري",
          "imageUrl": "/assets/debt/1.png"
        },
        {
          "text": "قرض السيارات",
          "imageUrl": "/assets/debt/2.png"
        },
        {
          "text": "قرض الطالب",
          "imageUrl": "/assets/debt/3.png"
        },
        {
          "text": "ديون بطاقات الائتمان",
          "imageUrl": "/assets/debt/4.png"
        },
        {
          "text": "ليس لدي أي ديون",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "كم مرة تشعر بالتوتر حيال وضعك المالي؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "في كثير من الأحيان أشعر بالقلق دائمًا بشأن الفواتير",
          "imageUrl": "/assets/stress/1.png"
        },
        {
          "text": "في بعض الأحيان بسبب النفقات غير المتوقعة",
          "imageUrl": "/assets/stress/2.png"
        },
        {
          "text": "نادرًا ما أحاول عدم التأكيد على المال",
          "imageUrl": "/assets/stress/3.png"
        },
        {
          "text": "أبدا ، أنا مرتاح تماما",
          "imageUrl": "/assets/stress/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "كم مرة تشعر بالإرهاق أو المحترقة من العمل لساعات طويلة؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "دائماً",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "أحيانا",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "نادرا أو أبدا",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "كم تقدر وقت فراغك وحياتك الشخصية؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "أعطي الأولوية للحياة الشخصية على العمل",
          "imageUrl": "/assets/saving-money/1.png"
        },
        {
          "text": "أحاول موازنة عملي وحياتي الشخصية",
          "imageUrl": "/assets/saving-money/2.png"
        },
        {
          "text": "أنا أضحية وقت فراغي للعمل أكثر",
          "imageUrl": "/assets/saving-money/3.png"
        },
        {
          "text": "ليس لدي الكثير من وقت الفراغ بسبب العمل",
          "imageUrl": "/assets/saving-money/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "هل لديك صخب جانبي يوفر لك دفق دخل سلبي؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "نعم ، لدي صخب جانبي",
          "imageUrl": ""
        },
        {
          "text": "لا ، لكنني مهتم ببدء واحدة",
          "imageUrl": ""
        },
        {
          "text": "لا أنا لست مهتما",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "اختر مصادر دخل إضافية تهتم بها",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "الاستثمار",
          "imageUrl": ""
        },
        {
          "text": "مخازن",
          "imageUrl": ""
        },
        {
          "text": "تشفير",
          "imageUrl": ""
        },
        {
          "text": "حسابهم الخاص",
          "imageUrl": ""
        },
        {
          "text": "عمل",
          "imageUrl": ""
        },
        {
          "text": "صخب جانبي",
          "imageUrl": ""
        },
        {
          "text": "الدخل السلبي",
          "imageUrl": ""
        },
        {
          "text": "وظيفة بدوام جزئي",
          "imageUrl": ""
        },
        {
          "text": "تأجير",
          "imageUrl": ""
        },
        {
          "text": "ريادة الأعمال",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "اختر الشركات التي كنت قد استثمرتها لبناء الثروة",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "مايكروسوفت",
          "imageUrl": "/assets/companies/microsoft.svg"
        },
        {
          "text": "Netflix",
          "imageUrl": "/assets/companies/netflix.svg"
        },
        {
          "text": "تفاحة",
          "imageUrl": "/assets/companies/apple.svg"
        },
        {
          "text": "تسلا",
          "imageUrl": "/assets/companies/tesla.svg"
        },
        {
          "text": "صدَفَة",
          "imageUrl": "/assets/companies/shell.svg"
        },
        {
          "text": "بيتكوين",
          "imageUrl": "/assets/companies/bitcoin.svg"
        },
        {
          "text": "أمازون",
          "imageUrl": "/assets/companies/amazon.svg"
        },
        {
          "text": "ماكدونالدز",
          "imageUrl": "/assets/companies/mcdonalds.svg"
        },
        {
          "text": "جوجل",
          "imageUrl": "/assets/companies/google.svg"
        },
        {
          "text": "إكسون",
          "imageUrl": "/assets/companies/exxon.svg"
        },
        {
          "text": "فايزر",
          "imageUrl": "/assets/companies/pfizer.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "ما مدى أهمية الحرية المالية لك؟",
      "subQuestion": "",
      "leftText": "Not important",
      "rightText": "Very important",
      "possibleAnswers": [
        {
          "text": "غير مهم",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "ربما مهم",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "مهم",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "في كثير من الأحيان مهمة",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "مهم جدا",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "قيم معرفتك لإنشاء دخل سلبي من خلال الاستثمار",
      "subQuestion": "",
      "leftText": "I need more information",
      "rightText": "I am totally prepared",
      "possibleAnswers": [
        {
          "text": "أحتاج إلى مزيد من المعلومات",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "أحتاج إلى القليل من المعلومات",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "أنا مستعد نصف",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "أنا قريب من الاستعداد",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "أنا مستعد تماما",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 1
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "هل هناك شيء حلمت به ولكن لا يمكنك تحمله الآن؟",
      "subQuestion": "من المرجح أن تصل إلى هدفك إذا كان لديك شيء مهم تهدف إليه",
      "possibleAnswers": [
        {
          "text": "اشتر منزلا",
          "imageUrl": "/assets/accumulate/$/1.png"
        },
        {
          "text": "قِرَان",
          "imageUrl": "/assets/accumulate/$/2.png"
        },
        {
          "text": "انظر العالم",
          "imageUrl": "/assets/accumulate/$/3.png"
        },
        {
          "text": "شراء سيارة",
          "imageUrl": "/assets/accumulate/$/4.png"
        },
        {
          "text": "التقاعد",
          "imageUrl": "/assets/accumulate/$/5.png"
        },
        {
          "text": "آخر",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "متى تحتاج إليها؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "في أسرع وقت ممكن",
          "imageUrl": ""
        },
        {
          "text": "خلال الأشهر الثلاثة القادمة",
          "imageUrl": ""
        },
        {
          "text": "في العام المقبل",
          "imageUrl": ""
        },
        {
          "text": "انا لم اقرر بعد",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "كم من الوقت أنت مستعد لإنفاقه لتحقيق هدفك؟",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "5 دقائق في اليوم",
          "imageUrl": ""
        },
        {
          "text": "10 دقيقة في اليوم",
          "imageUrl": ""
        },
        {
          "text": "15 دقيقة في اليوم",
          "imageUrl": ""
        },
        {
          "text": "20 دقيقة في اليوم",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 2
    },
    {
      "isStoppage": true,
      "stoppageNumber": 3
    },
    {
      "isStoppage": true,
      "stoppageNumber": 4
    },
    {
      "isStoppage": true,
      "stoppageNumber": 5
    },
    {
      "isStoppage": true,
      "stoppageNumber": 6
    }
];

export const questionnaireDataV2_es = [
    {
      "isStoppage": false,
      "type": TYPES.grid,
      "question": "¿Cuál es tu objetivo?",
      "subQuestion": "Seleccione su primera prioridad.",
      "possibleAnswers": [
        {
          "text": "Ingresos pasivos",
          "imageUrl": "/assets/goal/$/18-25/1.png"
        },
        {
          "text": "Segundo trabajo",
          "imageUrl": "/assets/goal/$/18-25/2.png"
        },
        {
          "text": "Multiplicar ahorros",
          "imageUrl": "/assets/goal/$/18-25/3.png"
        },
        {
          "text": "Otra",
          "imageUrl": "/assets/goal/$/18-25/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "¿Está satisfecho con sus ingresos actuales?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Sí",
          "imageUrl": "/assets/income-level/high.svg"
        },
        {
          "text": "Un poco",
          "imageUrl": "/assets/income-level/middle.svg"
        },
        {
          "text": "No, no estoy satisfecho",
          "imageUrl": "/assets/income-level/low.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "¿Cuánto más le gustaría ganar anualmente?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "$ 50,000 - $ 10,000",
          "imageUrl": ""
        },
        {
          "text": "$ 100,000 - $ 250,000",
          "imageUrl": ""
        },
        {
          "text": "Más de $ 250,000",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridTwoOne,
      "question": "¿Cuál es su fuente de ingresos actual?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Trabajo de tiempo completo",
          "imageUrl": "/assets/income-source/1.png"
        },
        {
          "text": "Trabajo de medio tiempo",
          "imageUrl": "/assets/income-source/2.png"
        },
        {
          "text": "Ingresos pasivos de la inversión",
          "imageUrl": "/assets/income-source/3.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "¿Alguna vez ha tenido la experiencia de vivir el cheque de pago en el cheque?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Sí",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "A veces",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "No",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "Prefiero no contestar",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "¿Cuánto sabes sobre la planificación financiera?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Mucho",
          "imageUrl": ""
        },
        {
          "text": "Un poco",
          "imageUrl": ""
        },
        {
          "text": "Nada",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "¿Tiene ahorros en caso de emergencia?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Sí",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "Algo, pero no lo suficiente",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "No",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "No estoy seguro",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "¿Tiene alguna deuda o préstamo?",
      "subQuestion": "Especifique el tipo de deuda.",
      "possibleAnswers": [
        {
          "text": "Hipoteca",
          "imageUrl": "/assets/debt/1.png"
        },
        {
          "text": "Auto préstamo",
          "imageUrl": "/assets/debt/2.png"
        },
        {
          "text": "Préstamo estudiantil",
          "imageUrl": "/assets/debt/3.png"
        },
        {
          "text": "Deuda de tarjeta de crédito",
          "imageUrl": "/assets/debt/4.png"
        },
        {
          "text": "No tengo ninguna deuda",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "¿Con qué frecuencia se siente estresado por su situación financiera?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Muy a menudo siempre me preocupa las facturas",
          "imageUrl": "/assets/stress/1.png"
        },
        {
          "text": "A veces debido a gastos inesperados",
          "imageUrl": "/assets/stress/2.png"
        },
        {
          "text": "Raramente, trato de no estresarme por el dinero",
          "imageUrl": "/assets/stress/3.png"
        },
        {
          "text": "Nunca, estoy completamente cómodo",
          "imageUrl": "/assets/stress/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "¿Con qué frecuencia se siente agotado o quemado al trabajar largas horas?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Siempre",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "A veces",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "Rara vez o nunca",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "¿Cuánto valoras tu tiempo libre y tu vida personal?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Priorizo la vida personal sobre el trabajo",
          "imageUrl": "/assets/saving-money/1.png"
        },
        {
          "text": "Intento equilibrar mi trabajo y mi vida personal",
          "imageUrl": "/assets/saving-money/2.png"
        },
        {
          "text": "Sacrifico mi tiempo libre para trabajar más",
          "imageUrl": "/assets/saving-money/3.png"
        },
        {
          "text": "No tengo mucho tiempo libre debido al trabajo",
          "imageUrl": "/assets/saving-money/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "¿Tiene un ajetreo lateral que le proporcione un flujo de ingresos pasivos?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Sí, tengo un ajetreo lateral",
          "imageUrl": ""
        },
        {
          "text": "No, pero estoy interesado en comenzar uno",
          "imageUrl": ""
        },
        {
          "text": "No, no estoy interesado",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "Elija fuentes de ingresos adicionales que le interese",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Inversión",
          "imageUrl": ""
        },
        {
          "text": "Cepo",
          "imageUrl": ""
        },
        {
          "text": "Cripto",
          "imageUrl": ""
        },
        {
          "text": "Lanza libre",
          "imageUrl": ""
        },
        {
          "text": "Negocio",
          "imageUrl": ""
        },
        {
          "text": "Segundo trabajo",
          "imageUrl": ""
        },
        {
          "text": "Ingresos pasivos",
          "imageUrl": ""
        },
        {
          "text": "Trabajo de medio tiempo",
          "imageUrl": ""
        },
        {
          "text": "Alquilar",
          "imageUrl": ""
        },
        {
          "text": "Emprendimiento",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "Elija empresas en las que hubiera invertido para generar riqueza",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Microsoft",
          "imageUrl": "/assets/companies/microsoft.svg"
        },
        {
          "text": "Netflix",
          "imageUrl": "/assets/companies/netflix.svg"
        },
        {
          "text": "Manzana",
          "imageUrl": "/assets/companies/apple.svg"
        },
        {
          "text": "Tesla",
          "imageUrl": "/assets/companies/tesla.svg"
        },
        {
          "text": "Caparazón",
          "imageUrl": "/assets/companies/shell.svg"
        },
        {
          "text": "Bitcoin",
          "imageUrl": "/assets/companies/bitcoin.svg"
        },
        {
          "text": "Amazonas",
          "imageUrl": "/assets/companies/amazon.svg"
        },
        {
          "text": "McDonald's",
          "imageUrl": "/assets/companies/mcdonalds.svg"
        },
        {
          "text": "Google",
          "imageUrl": "/assets/companies/google.svg"
        },
        {
          "text": "Exxon",
          "imageUrl": "/assets/companies/exxon.svg"
        },
        {
          "text": "Pfizer",
          "imageUrl": "/assets/companies/pfizer.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "¿Qué tan importante es la libertad financiera para usted?",
      "subQuestion": "",
      "leftText": "Not important",
      "rightText": "Very important",
      "possibleAnswers": [
        {
          "text": "No importante",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Tal vez importante",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Importante",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "A menudo importante",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "Muy importante",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "Califique su conocimiento para crear ingresos pasivos invirtiendo",
      "subQuestion": "",
      "leftText": "I need more information",
      "rightText": "I am totally prepared",
      "possibleAnswers": [
        {
          "text": "Necesito más información",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Necesito poca información",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Estoy medio preparado",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "Estoy cerca de estar preparado",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "Estoy totalmente preparado",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 1
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "¿Hay algo con lo que hayas soñado pero que no puedas pagar en este momento?",
      "subQuestion": "Es más probable que alcance su objetivo si tiene algo importante para apuntar",
      "possibleAnswers": [
        {
          "text": "Compra una casa",
          "imageUrl": "/assets/accumulate/$/1.png"
        },
        {
          "text": "Boda",
          "imageUrl": "/assets/accumulate/$/2.png"
        },
        {
          "text": "Ver el mundo",
          "imageUrl": "/assets/accumulate/$/3.png"
        },
        {
          "text": "Comprar un carro",
          "imageUrl": "/assets/accumulate/$/4.png"
        },
        {
          "text": "Jubilación",
          "imageUrl": "/assets/accumulate/$/5.png"
        },
        {
          "text": "Otra",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Para cuando lo necesitas?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Lo antes posible",
          "imageUrl": ""
        },
        {
          "text": "Durante los próximos 3 meses",
          "imageUrl": ""
        },
        {
          "text": "En el próximo año",
          "imageUrl": ""
        },
        {
          "text": "no he decidido aún",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "¿Cuánto tiempo estás listo para gastar para lograr tu objetivo?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "5 min/día",
          "imageUrl": ""
        },
        {
          "text": "10 min/día",
          "imageUrl": ""
        },
        {
          "text": "15 min/día",
          "imageUrl": ""
        },
        {
          "text": "20 min/día",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 2
    },
    {
      "isStoppage": true,
      "stoppageNumber": 3
    },
    {
      "isStoppage": true,
      "stoppageNumber": 4
    },
    {
      "isStoppage": true,
      "stoppageNumber": 5
    },
    {
      "isStoppage": true,
      "stoppageNumber": 6
    }
];

export const questionnaireDataV2_it = [
    {
      "isStoppage": false,
      "type": TYPES.grid,
      "question": "Qual è il tuo obiettivo?",
      "subQuestion": "Seleziona la tua prima priorità.",
      "possibleAnswers": [
        {
          "text": "Reddito passivo",
          "imageUrl": "/assets/goal/$/18-25/1.png"
        },
        {
          "text": "Trambusto laterale",
          "imageUrl": "/assets/goal/$/18-25/2.png"
        },
        {
          "text": "Moltiplicare il risparmio",
          "imageUrl": "/assets/goal/$/18-25/3.png"
        },
        {
          "text": "Altra",
          "imageUrl": "/assets/goal/$/18-25/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Sei soddisfatto del tuo reddito attuale?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "SÌ",
          "imageUrl": "/assets/income-level/high.svg"
        },
        {
          "text": "Un po '",
          "imageUrl": "/assets/income-level/middle.svg"
        },
        {
          "text": "No, non sono soddisfatto",
          "imageUrl": "/assets/income-level/low.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Quanto di più vorresti guadagnare ogni anno?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "$ 50.000 - $ 10.000",
          "imageUrl": ""
        },
        {
          "text": "$ 100.000 - $ 250.000",
          "imageUrl": ""
        },
        {
          "text": "Più di $ 250.000",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridTwoOne,
      "question": "Qual è la tua attuale fonte di reddito?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Lavoro a tempo pieno",
          "imageUrl": "/assets/income-source/1.png"
        },
        {
          "text": "Lavoro part-time",
          "imageUrl": "/assets/income-source/2.png"
        },
        {
          "text": "Reddito passivo dagli investimenti",
          "imageUrl": "/assets/income-source/3.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Hai mai avuto l'esperienza di Living Paycheck per la busta paga?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "SÌ",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "A volte",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "NO",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "Preferisco non rispondere",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Quanto sai sulla pianificazione finanziaria?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Molto",
          "imageUrl": ""
        },
        {
          "text": "Un po",
          "imageUrl": ""
        },
        {
          "text": "Niente",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Hai risparmio in caso di emergenza?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "SÌ",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "Un po ', ma non abbastanza",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "NO",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "Non è sicuro",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Hai debiti o prestiti?",
      "subQuestion": "Si prega di specificare il tipo di debito.",
      "possibleAnswers": [
        {
          "text": "Mutuo",
          "imageUrl": "/assets/debt/1.png"
        },
        {
          "text": "Prestito auto",
          "imageUrl": "/assets/debt/2.png"
        },
        {
          "text": "Prestito studente",
          "imageUrl": "/assets/debt/3.png"
        },
        {
          "text": "Debito con carta di credito",
          "imageUrl": "/assets/debt/4.png"
        },
        {
          "text": "Non ho debiti",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "Quante volte ti senti stressato per la tua situazione finanziaria?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Molto spesso sono sempre preoccupato per le bollette",
          "imageUrl": "/assets/stress/1.png"
        },
        {
          "text": "A volte a causa di spese inaspettate",
          "imageUrl": "/assets/stress/2.png"
        },
        {
          "text": "Raramente, cerco di non stressarti sul denaro",
          "imageUrl": "/assets/stress/3.png"
        },
        {
          "text": "Mai, mi sento completamente a mio agio",
          "imageUrl": "/assets/stress/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Quante volte ti senti esausto o bruciato dal lavoro per lunghe ore?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Sempre",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "A volte",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "Raramente o mai",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "Quanto apprezzi il tuo tempo libero e la vita personale?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Desidero dare la priorità alla vita personale rispetto al lavoro",
          "imageUrl": "/assets/saving-money/1.png"
        },
        {
          "text": "Cerco di bilanciare il mio lavoro e la vita personale",
          "imageUrl": "/assets/saving-money/2.png"
        },
        {
          "text": "Sacrifico il mio tempo libero per lavorare di più",
          "imageUrl": "/assets/saving-money/3.png"
        },
        {
          "text": "Non ho molto tempo libero a causa del lavoro",
          "imageUrl": "/assets/saving-money/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Hai un trambusto che ti fornisce un flusso di reddito passivo?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Sì, ho un trambusto laterale",
          "imageUrl": ""
        },
        {
          "text": "No, ma sono interessato ad avviarne uno",
          "imageUrl": ""
        },
        {
          "text": "No, non mi interessa",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "Scegli fonti di reddito aggiuntive a cui sei interessato",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Investimento",
          "imageUrl": ""
        },
        {
          "text": "Stock",
          "imageUrl": ""
        },
        {
          "text": "Cripto",
          "imageUrl": ""
        },
        {
          "text": "Libero professionista",
          "imageUrl": ""
        },
        {
          "text": "Attività commerciale",
          "imageUrl": ""
        },
        {
          "text": "Trambusto laterale",
          "imageUrl": ""
        },
        {
          "text": "Reddito passivo",
          "imageUrl": ""
        },
        {
          "text": "Lavoro part-time",
          "imageUrl": ""
        },
        {
          "text": "Affittare",
          "imageUrl": ""
        },
        {
          "text": "Imprenditoria",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "Scegli le aziende in cui avresti investito per costruire ricchezza",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Microsoft",
          "imageUrl": "/assets/companies/microsoft.svg"
        },
        {
          "text": "Netflix",
          "imageUrl": "/assets/companies/netflix.svg"
        },
        {
          "text": "Mela",
          "imageUrl": "/assets/companies/apple.svg"
        },
        {
          "text": "Tesla",
          "imageUrl": "/assets/companies/tesla.svg"
        },
        {
          "text": "Conchiglia",
          "imageUrl": "/assets/companies/shell.svg"
        },
        {
          "text": "Bitcoin",
          "imageUrl": "/assets/companies/bitcoin.svg"
        },
        {
          "text": "Amazon",
          "imageUrl": "/assets/companies/amazon.svg"
        },
        {
          "text": "McDonald's",
          "imageUrl": "/assets/companies/mcdonalds.svg"
        },
        {
          "text": "Google",
          "imageUrl": "/assets/companies/google.svg"
        },
        {
          "text": "Exxon",
          "imageUrl": "/assets/companies/exxon.svg"
        },
        {
          "text": "Pfizer",
          "imageUrl": "/assets/companies/pfizer.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "Quanto è importante per te la libertà finanziaria?",
      "subQuestion": "",
      "leftText": "Not important",
      "rightText": "Very important",
      "possibleAnswers": [
        {
          "text": "Non importante",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Forse importante",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Importante",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "Spesso importante",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "Molto importante",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "Valuta le tue conoscenze per creare un reddito passivo investendo",
      "subQuestion": "",
      "leftText": "I need more information",
      "rightText": "I am totally prepared",
      "possibleAnswers": [
        {
          "text": "Ho bisogno di maggiori informazioni",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Ho bisogno di poche informazioni",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Sono preparato per metà",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "Sono vicino per essere preparato",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "Sono totalmente preparato",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 1
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "C'è qualcosa che hai sognato ma non puoi permetterti adesso?",
      "subQuestion": "È più probabile raggiungere il tuo obiettivo se hai qualcosa di importante a cui mirare",
      "possibleAnswers": [
        {
          "text": "Compra una casa",
          "imageUrl": "/assets/accumulate/$/1.png"
        },
        {
          "text": "Nozze",
          "imageUrl": "/assets/accumulate/$/2.png"
        },
        {
          "text": "Vedere il mondo",
          "imageUrl": "/assets/accumulate/$/3.png"
        },
        {
          "text": "Comprare una macchina",
          "imageUrl": "/assets/accumulate/$/4.png"
        },
        {
          "text": "La pensione",
          "imageUrl": "/assets/accumulate/$/5.png"
        },
        {
          "text": "Altra",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Quando ne hai bisogno?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Appena possibile",
          "imageUrl": ""
        },
        {
          "text": "Nei prossimi 3 mesi",
          "imageUrl": ""
        },
        {
          "text": "Nel prossimo anno",
          "imageUrl": ""
        },
        {
          "text": "non ho ancora deciso",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Quanto tempo sei pronto a spendere per raggiungere il tuo obiettivo?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "5 min/giorno",
          "imageUrl": ""
        },
        {
          "text": "10 min/giorno",
          "imageUrl": ""
        },
        {
          "text": "15 min/giorno",
          "imageUrl": ""
        },
        {
          "text": "20 min/giorno",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 2
    },
    {
      "isStoppage": true,
      "stoppageNumber": 3
    },
    {
      "isStoppage": true,
      "stoppageNumber": 4
    },
    {
      "isStoppage": true,
      "stoppageNumber": 5
    },
    {
      "isStoppage": true,
      "stoppageNumber": 6
    }
];

export const questionnaireDataV2_nl = [
    {
      "isStoppage": false,
      "type": TYPES.grid,
      "question": "Wat is jouw doel?",
      "subQuestion": "Selecteer uw eerste prioriteit.",
      "possibleAnswers": [
        {
          "text": "Passief inkomen",
          "imageUrl": "/assets/goal/$/18-25/1.png"
        },
        {
          "text": "Zijkant",
          "imageUrl": "/assets/goal/$/18-25/2.png"
        },
        {
          "text": "Vermenigvuldig spaargeld",
          "imageUrl": "/assets/goal/$/18-25/3.png"
        },
        {
          "text": "Ander",
          "imageUrl": "/assets/goal/$/18-25/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Bent u tevreden met uw huidige inkomen?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja",
          "imageUrl": "/assets/income-level/high.svg"
        },
        {
          "text": "Iets",
          "imageUrl": "/assets/income-level/middle.svg"
        },
        {
          "text": "Nee, ik ben niet tevreden",
          "imageUrl": "/assets/income-level/low.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Hoeveel meer zou je jaarlijks willen verdienen?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "$ 50.000 - $ 10.000",
          "imageUrl": ""
        },
        {
          "text": "$ 100.000 - $ 250.000",
          "imageUrl": ""
        },
        {
          "text": "Meer dan $ 250.000",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridTwoOne,
      "question": "Wat is uw huidige inkomensbron?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Voltijdbaan",
          "imageUrl": "/assets/income-source/1.png"
        },
        {
          "text": "Deeltijdse job",
          "imageUrl": "/assets/income-source/2.png"
        },
        {
          "text": "Passief inkomsten uit beleggen",
          "imageUrl": "/assets/income-source/3.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Heb je ooit de ervaring gehad met het leven van salaris naar salaris?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "Soms",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "Nee",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "Ik geef er de voorkeur aan om niet te antwoorden",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Hoeveel weet u over financiële planning?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Veel",
          "imageUrl": ""
        },
        {
          "text": "Een beetje",
          "imageUrl": ""
        },
        {
          "text": "Niets",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Heeft u besparingen in geval van nood?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "Enigszins, maar niet genoeg",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "Nee",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "Niet zeker",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Heeft u schulden of leningen?",
      "subQuestion": "Geef het schuldtype op.",
      "possibleAnswers": [
        {
          "text": "Hypotheek",
          "imageUrl": "/assets/debt/1.png"
        },
        {
          "text": "Autolening",
          "imageUrl": "/assets/debt/2.png"
        },
        {
          "text": "Studenten lening",
          "imageUrl": "/assets/debt/3.png"
        },
        {
          "text": "Creditcardschuld",
          "imageUrl": "/assets/debt/4.png"
        },
        {
          "text": "Ik heb geen schulden",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "Hoe vaak voelt u zich gestrest over uw financiële situatie?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Heel vaak maak ik me altijd zorgen over rekeningen",
          "imageUrl": "/assets/stress/1.png"
        },
        {
          "text": "Soms vanwege onverwachte kosten",
          "imageUrl": "/assets/stress/2.png"
        },
        {
          "text": "Zelden probeer ik niet te benadrukken over geld",
          "imageUrl": "/assets/stress/3.png"
        },
        {
          "text": "Nooit, ik voel me helemaal comfortabel",
          "imageUrl": "/assets/stress/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Hoe vaak voelt u zich uitgeput of opgebrand door lange uren?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Altijd",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "Soms",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "Zelden of nooit",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "Hoeveel waardeert u uw vrije tijd en persoonlijke leven?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ik geef prioriteit aan het persoonlijke leven boven werk",
          "imageUrl": "/assets/saving-money/1.png"
        },
        {
          "text": "Ik probeer mijn werk en persoonlijk leven in evenwicht te brengen",
          "imageUrl": "/assets/saving-money/2.png"
        },
        {
          "text": "Ik offer mijn vrije tijd op om meer te werken",
          "imageUrl": "/assets/saving-money/3.png"
        },
        {
          "text": "Ik heb niet veel vrije tijd vanwege werk",
          "imageUrl": "/assets/saving-money/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Heeft u een zij druk die u een passieve inkomstenstroom biedt?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja, ik heb een zijde drukte",
          "imageUrl": ""
        },
        {
          "text": "Nee, maar ik ben geïnteresseerd om er een te starten",
          "imageUrl": ""
        },
        {
          "text": "Nee, ik ben niet geïnteresseerd",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "Kies extra inkomstenbronnen waarin u geïnteresseerd bent",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Investeren",
          "imageUrl": ""
        },
        {
          "text": "Aandelen",
          "imageUrl": ""
        },
        {
          "text": "Crypto",
          "imageUrl": ""
        },
        {
          "text": "Freelance",
          "imageUrl": ""
        },
        {
          "text": "Bedrijf",
          "imageUrl": ""
        },
        {
          "text": "Zijkant",
          "imageUrl": ""
        },
        {
          "text": "Passief inkomen",
          "imageUrl": ""
        },
        {
          "text": "Deeltijdse job",
          "imageUrl": ""
        },
        {
          "text": "Verhuren",
          "imageUrl": ""
        },
        {
          "text": "Ondernemerschap",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "Kies bedrijven waarin u zou hebben geïnvesteerd om rijkdom op te bouwen",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Microsoft",
          "imageUrl": "/assets/companies/microsoft.svg"
        },
        {
          "text": "Netflix",
          "imageUrl": "/assets/companies/netflix.svg"
        },
        {
          "text": "Appel",
          "imageUrl": "/assets/companies/apple.svg"
        },
        {
          "text": "Tesla",
          "imageUrl": "/assets/companies/tesla.svg"
        },
        {
          "text": "Schelp",
          "imageUrl": "/assets/companies/shell.svg"
        },
        {
          "text": "Bitcoin",
          "imageUrl": "/assets/companies/bitcoin.svg"
        },
        {
          "text": "Amazone",
          "imageUrl": "/assets/companies/amazon.svg"
        },
        {
          "text": "McDonald's",
          "imageUrl": "/assets/companies/mcdonalds.svg"
        },
        {
          "text": "Google",
          "imageUrl": "/assets/companies/google.svg"
        },
        {
          "text": "Exxon",
          "imageUrl": "/assets/companies/exxon.svg"
        },
        {
          "text": "Pfizer",
          "imageUrl": "/assets/companies/pfizer.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "Hoe belangrijk is financiële vrijheid voor u?",
      "subQuestion": "",
      "leftText": "Not important",
      "rightText": "Very important",
      "possibleAnswers": [
        {
          "text": "Niet belangrijk",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Misschien belangrijk",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Belangrijk",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "Vaak belangrijk",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "Erg belangrijk",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "Beoordeel uw kennis om passief inkomen te creëren door te beleggen",
      "subQuestion": "",
      "leftText": "I need more information",
      "rightText": "I am totally prepared",
      "possibleAnswers": [
        {
          "text": "Ik heb meer informatie nodig",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Ik heb weinig informatie nodig",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Ik ben half voorbereid",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "Ik ben dichtbij voorbereid",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "Ik ben helemaal voorbereid",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 1
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Is er iets waar je over hebt gedroomd, maar dat je je nu niet kunt veroorloven?",
      "subQuestion": "Je hebt meer kans om je doel te bereiken als je iets belangrijks hebt om naar te streven",
      "possibleAnswers": [
        {
          "text": "Koop een huis",
          "imageUrl": "/assets/accumulate/$/1.png"
        },
        {
          "text": "Bruiloft",
          "imageUrl": "/assets/accumulate/$/2.png"
        },
        {
          "text": "Zie de wereld",
          "imageUrl": "/assets/accumulate/$/3.png"
        },
        {
          "text": "Koop een auto",
          "imageUrl": "/assets/accumulate/$/4.png"
        },
        {
          "text": "Pensioen",
          "imageUrl": "/assets/accumulate/$/5.png"
        },
        {
          "text": "Ander",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Wanneer heb je het nodig?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Zo spoedig mogelijk",
          "imageUrl": ""
        },
        {
          "text": "In de komende 3 maanden",
          "imageUrl": ""
        },
        {
          "text": "In het komende jaar",
          "imageUrl": ""
        },
        {
          "text": "Ik heb nog niet besloten",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Hoeveel tijd ben je klaar om te besteden om je doel te bereiken?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "5 minuten/dag",
          "imageUrl": ""
        },
        {
          "text": "10 min/dag",
          "imageUrl": ""
        },
        {
          "text": "15 minuten/dag",
          "imageUrl": ""
        },
        {
          "text": "20 minuten/dag",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 2
    },
    {
      "isStoppage": true,
      "stoppageNumber": 3
    },
    {
      "isStoppage": true,
      "stoppageNumber": 4
    },
    {
      "isStoppage": true,
      "stoppageNumber": 5
    },
    {
      "isStoppage": true,
      "stoppageNumber": 6
    }
];

export const questionnaireDataV2_no = [
    {
      "isStoppage": false,
      "type": TYPES.grid,
      "question": "Hva er ditt mål?",
      "subQuestion": "Velg første prioritet.",
      "possibleAnswers": [
        {
          "text": "Passiv inntekt",
          "imageUrl": "/assets/goal/$/18-25/1.png"
        },
        {
          "text": "Sidehust",
          "imageUrl": "/assets/goal/$/18-25/2.png"
        },
        {
          "text": "Multipliser sparing",
          "imageUrl": "/assets/goal/$/18-25/3.png"
        },
        {
          "text": "Annen",
          "imageUrl": "/assets/goal/$/18-25/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Er du fornøyd med din nåværende inntekt?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja",
          "imageUrl": "/assets/income-level/high.svg"
        },
        {
          "text": "Noe",
          "imageUrl": "/assets/income-level/middle.svg"
        },
        {
          "text": "Nei, jeg er ikke fornøyd",
          "imageUrl": "/assets/income-level/low.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Hvor mye mer vil du tjene årlig?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "$ 50.000 - $ 10.000",
          "imageUrl": ""
        },
        {
          "text": "$ 100 000 - $ 250 000",
          "imageUrl": ""
        },
        {
          "text": "Mer enn $ 250 000",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridTwoOne,
      "question": "Hva er din nåværende inntektskilde?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Fulltidsjobb",
          "imageUrl": "/assets/income-source/1.png"
        },
        {
          "text": "Deltidsjobb",
          "imageUrl": "/assets/income-source/2.png"
        },
        {
          "text": "Passiv inntekt fra å investere",
          "imageUrl": "/assets/income-source/3.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Har du noen gang hatt opplevelsen av å leve lønnsslipp til lønnsslipp?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "Noen ganger",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "Nei",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "Jeg foretrekker ikke å svare",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Hvor mye vet du om økonomisk planlegging?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Mye",
          "imageUrl": ""
        },
        {
          "text": "Litt",
          "imageUrl": ""
        },
        {
          "text": "Ingenting",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Har du besparelser i tilfelle en nødsituasjon?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "Noe, men ikke nok",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "Nei",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "Ikke sikker",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Har du gjeld eller lån?",
      "subQuestion": "Vennligst spesifiser gjeldstypen.",
      "possibleAnswers": [
        {
          "text": "Boliglån",
          "imageUrl": "/assets/debt/1.png"
        },
        {
          "text": "Auto lån",
          "imageUrl": "/assets/debt/2.png"
        },
        {
          "text": "Studielån",
          "imageUrl": "/assets/debt/3.png"
        },
        {
          "text": "Kredittkortgjeld",
          "imageUrl": "/assets/debt/4.png"
        },
        {
          "text": "Jeg har ingen gjeld",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "Hvor ofte føler du deg stresset over din økonomiske situasjon?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Svært ofte er jeg alltid bekymret for regninger",
          "imageUrl": "/assets/stress/1.png"
        },
        {
          "text": "Noen ganger på grunn av uventede utgifter",
          "imageUrl": "/assets/stress/2.png"
        },
        {
          "text": "Sjelden prøver jeg å ikke stresse med penger",
          "imageUrl": "/assets/stress/3.png"
        },
        {
          "text": "Aldri, jeg er helt komfortabel",
          "imageUrl": "/assets/stress/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Hvor ofte føler du deg utmattet eller utbrent fra å jobbe lange timer?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Alltid",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "Noen ganger",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "Sjelden eller aldri",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "Hvor mye verdsetter du fritiden og det personlige livet ditt?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Jeg prioriterer personlig liv fremfor arbeidet",
          "imageUrl": "/assets/saving-money/1.png"
        },
        {
          "text": "Jeg prøver å balansere arbeidet mitt og det personlige livet",
          "imageUrl": "/assets/saving-money/2.png"
        },
        {
          "text": "Jeg ofrer fritiden min til å jobbe mer",
          "imageUrl": "/assets/saving-money/3.png"
        },
        {
          "text": "Jeg har ikke mye fritid på grunn av jobb",
          "imageUrl": "/assets/saving-money/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Har du et sideskjust som gir deg en passiv inntektsstrøm?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja, jeg har et sidesving",
          "imageUrl": ""
        },
        {
          "text": "Nei, men jeg er interessert i å starte en",
          "imageUrl": ""
        },
        {
          "text": "Nei, jeg er ikke interessert",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "Velg ekstra inntektskilder du er interessert i",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Investering",
          "imageUrl": ""
        },
        {
          "text": "Aksjer",
          "imageUrl": ""
        },
        {
          "text": "Krypto",
          "imageUrl": ""
        },
        {
          "text": "Frilans",
          "imageUrl": ""
        },
        {
          "text": "Virksomhet",
          "imageUrl": ""
        },
        {
          "text": "Sidehust",
          "imageUrl": ""
        },
        {
          "text": "Passiv inntekt",
          "imageUrl": ""
        },
        {
          "text": "Deltidsjobb",
          "imageUrl": ""
        },
        {
          "text": "Leier ut",
          "imageUrl": ""
        },
        {
          "text": "Entreprenørskap",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "Velg selskaper du ville ha investert i for å bygge rikdom",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Microsoft",
          "imageUrl": "/assets/companies/microsoft.svg"
        },
        {
          "text": "Netflix",
          "imageUrl": "/assets/companies/netflix.svg"
        },
        {
          "text": "eple",
          "imageUrl": "/assets/companies/apple.svg"
        },
        {
          "text": "Tesla",
          "imageUrl": "/assets/companies/tesla.svg"
        },
        {
          "text": "Skall",
          "imageUrl": "/assets/companies/shell.svg"
        },
        {
          "text": "Bitcoin",
          "imageUrl": "/assets/companies/bitcoin.svg"
        },
        {
          "text": "Amazon",
          "imageUrl": "/assets/companies/amazon.svg"
        },
        {
          "text": "McDonald's",
          "imageUrl": "/assets/companies/mcdonalds.svg"
        },
        {
          "text": "Google",
          "imageUrl": "/assets/companies/google.svg"
        },
        {
          "text": "Exxon",
          "imageUrl": "/assets/companies/exxon.svg"
        },
        {
          "text": "Pfizer",
          "imageUrl": "/assets/companies/pfizer.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "Hvor viktig er økonomisk frihet for deg?",
      "subQuestion": "",
      "leftText": "Not important",
      "rightText": "Very important",
      "possibleAnswers": [
        {
          "text": "Ikke viktig",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Kanskje viktig",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Viktig",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "Ofte viktig",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "Veldig viktig",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "Vurder din kunnskap for å skape passiv inntekt ved å investere",
      "subQuestion": "",
      "leftText": "I need more information",
      "rightText": "I am totally prepared",
      "possibleAnswers": [
        {
          "text": "Jeg trenger mer informasjon",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Jeg trenger lite informasjon",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Jeg er halvt forberedt",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "Jeg er i nærheten av å være forberedt",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "Jeg er helt forberedt",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 1
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Er det noe du har drømt om, men ikke har råd til akkurat nå?",
      "subQuestion": "Det er mer sannsynlig at du når målet ditt hvis du har noe viktig å sikte mot",
      "possibleAnswers": [
        {
          "text": "Kjøp et hus",
          "imageUrl": "/assets/accumulate/$/1.png"
        },
        {
          "text": "Bryllup",
          "imageUrl": "/assets/accumulate/$/2.png"
        },
        {
          "text": "Se verden",
          "imageUrl": "/assets/accumulate/$/3.png"
        },
        {
          "text": "Kjøp en bil",
          "imageUrl": "/assets/accumulate/$/4.png"
        },
        {
          "text": "Pensjonisttilværelse",
          "imageUrl": "/assets/accumulate/$/5.png"
        },
        {
          "text": "Annen",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Når trenger du det av?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Så snart som mulig",
          "imageUrl": ""
        },
        {
          "text": "I løpet av de neste tre månedene",
          "imageUrl": ""
        },
        {
          "text": "I løpet av det kommende året",
          "imageUrl": ""
        },
        {
          "text": "jeg har ikke bestemt meg ennå",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Hvor mye tid er du klar til å bruke for å oppnå målet ditt?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "5 min/dag",
          "imageUrl": ""
        },
        {
          "text": "10 min/dag",
          "imageUrl": ""
        },
        {
          "text": "15 min/dag",
          "imageUrl": ""
        },
        {
          "text": "20 min/dag",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 2
    },
    {
      "isStoppage": true,
      "stoppageNumber": 3
    },
    {
      "isStoppage": true,
      "stoppageNumber": 4
    },
    {
      "isStoppage": true,
      "stoppageNumber": 5
    },
    {
      "isStoppage": true,
      "stoppageNumber": 6
    }
];

export const questionnaireDataV2_de = [
    {
      "isStoppage": false,
      "type": TYPES.grid,
      "question": "Was ist dein Ziel?",
      "subQuestion": "Bitte wählen Sie Ihre erste Priorität.",
      "possibleAnswers": [
        {
          "text": "Passives Einkommen",
          "imageUrl": "/assets/goal/$/18-25/1.png"
        },
        {
          "text": "Seitenhekt",
          "imageUrl": "/assets/goal/$/18-25/2.png"
        },
        {
          "text": "Einsparungen multiplizieren",
          "imageUrl": "/assets/goal/$/18-25/3.png"
        },
        {
          "text": "Andere",
          "imageUrl": "/assets/goal/$/18-25/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Sind Sie mit Ihrem aktuellen Einkommen zufrieden?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja",
          "imageUrl": "/assets/income-level/high.svg"
        },
        {
          "text": "Etwas",
          "imageUrl": "/assets/income-level/middle.svg"
        },
        {
          "text": "Nein, ich bin nicht zufrieden",
          "imageUrl": "/assets/income-level/low.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Wie viel mehr möchten Sie jährlich verdienen?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "50.000 - 10.000 US -Dollar",
          "imageUrl": ""
        },
        {
          "text": "100.000 - 250.000 US -Dollar",
          "imageUrl": ""
        },
        {
          "text": "Mehr als 250.000 US -Dollar",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridTwoOne,
      "question": "Was ist Ihre aktuelle Einkommensquelle?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Vollzeitstelle",
          "imageUrl": "/assets/income-source/1.png"
        },
        {
          "text": "Teilzeit-Job",
          "imageUrl": "/assets/income-source/2.png"
        },
        {
          "text": "Passives Einkommen aus der Investition",
          "imageUrl": "/assets/income-source/3.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Hatten Sie jemals die Erfahrung, Gehaltsscheck zu Gehaltsscheck zu leben?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "Manchmal",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "NEIN",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        },
        {
          "text": "Ich antworte lieber nicht",
          "imageUrl": "/assets/afford/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Wie viel wissen Sie über Finanzplanung?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Eine Menge",
          "imageUrl": ""
        },
        {
          "text": "Ein wenig",
          "imageUrl": ""
        },
        {
          "text": "Nichts",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Haben Sie im Notfall Einsparungen?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "Etwas, aber nicht genug",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "NEIN",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        },
        {
          "text": "Nicht sicher",
          "imageUrl": "/assets/credit-card/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Haben Sie Schulden oder Kredite?",
      "subQuestion": "Bitte geben Sie den Schuldenart an.",
      "possibleAnswers": [
        {
          "text": "Hypothek",
          "imageUrl": "/assets/debt/1.png"
        },
        {
          "text": "Autodarlehen",
          "imageUrl": "/assets/debt/2.png"
        },
        {
          "text": "Studiendarlehen",
          "imageUrl": "/assets/debt/3.png"
        },
        {
          "text": "Kreditkartenschulden",
          "imageUrl": "/assets/debt/4.png"
        },
        {
          "text": "Ich habe keine Schulden",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "Wie oft fühlen Sie sich über Ihre finanzielle Situation gestresst?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Sehr oft mache ich mir immer Sorgen um Rechnungen",
          "imageUrl": "/assets/stress/1.png"
        },
        {
          "text": "Manchmal aufgrund unerwarteter Ausgaben",
          "imageUrl": "/assets/stress/2.png"
        },
        {
          "text": "Selten versuche ich, Geld nicht zu betonen",
          "imageUrl": "/assets/stress/3.png"
        },
        {
          "text": "Niemals, ich fühle mich völlig wohl",
          "imageUrl": "/assets/stress/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.imgFullHeightLeft,
      "question": "Wie oft fühlen Sie sich erschöpft oder verbrannt von langen Arbeitszeiten?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Stets",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "Manchmal",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        },
        {
          "text": "Selten oder nie",
          "imageUrl": "/assets/retirement/$/18-25/background.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.gridEmoji,
      "question": "Wie viel schätzen Sie Ihre Freizeit und Ihr persönliches Leben?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ich priorisiere das persönliche Leben vor der Arbeit",
          "imageUrl": "/assets/saving-money/1.png"
        },
        {
          "text": "Ich versuche meine Arbeit und mein persönliches Leben in Einklang zu bringen",
          "imageUrl": "/assets/saving-money/2.png"
        },
        {
          "text": "Ich opfere meine Freizeit, um mehr zu arbeiten",
          "imageUrl": "/assets/saving-money/3.png"
        },
        {
          "text": "Ich habe aufgrund der Arbeit nicht viel Freizeit",
          "imageUrl": "/assets/saving-money/4.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Haben Sie eine Nebenbeschäftigung, die Ihnen einen passiven Einkommensstrom bietet?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Ja, ich habe eine Nebenbeschäftigung",
          "imageUrl": ""
        },
        {
          "text": "Nein, aber ich bin daran interessiert, einen zu beginnen",
          "imageUrl": ""
        },
        {
          "text": "Nein ich bin nicht interessiert",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "Wählen Sie zusätzliche Einkommensquellen, an denen Sie interessiert sind",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Investieren",
          "imageUrl": ""
        },
        {
          "text": "Aktien",
          "imageUrl": ""
        },
        {
          "text": "Krypto",
          "imageUrl": ""
        },
        {
          "text": "Freiberuflich",
          "imageUrl": ""
        },
        {
          "text": "Geschäft",
          "imageUrl": ""
        },
        {
          "text": "Seitenhekt",
          "imageUrl": ""
        },
        {
          "text": "Passives Einkommen",
          "imageUrl": ""
        },
        {
          "text": "Teilzeit-Job",
          "imageUrl": ""
        },
        {
          "text": "Vermieten",
          "imageUrl": ""
        },
        {
          "text": "Unternehmerschaft",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.multiSelect,
      "question": "Wählen Sie Unternehmen, in die Sie investiert hätten, um Wohlstand aufzubauen",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "Microsoft",
          "imageUrl": "/assets/companies/microsoft.svg"
        },
        {
          "text": "Netflix",
          "imageUrl": "/assets/companies/netflix.svg"
        },
        {
          "text": "Apfel",
          "imageUrl": "/assets/companies/apple.svg"
        },
        {
          "text": "Tesla",
          "imageUrl": "/assets/companies/tesla.svg"
        },
        {
          "text": "Hülse",
          "imageUrl": "/assets/companies/shell.svg"
        },
        {
          "text": "Bitcoin",
          "imageUrl": "/assets/companies/bitcoin.svg"
        },
        {
          "text": "Amazonas",
          "imageUrl": "/assets/companies/amazon.svg"
        },
        {
          "text": "MC Donalds",
          "imageUrl": "/assets/companies/mcdonalds.svg"
        },
        {
          "text": "Google",
          "imageUrl": "/assets/companies/google.svg"
        },
        {
          "text": "Exxon",
          "imageUrl": "/assets/companies/exxon.svg"
        },
        {
          "text": "Pfizer",
          "imageUrl": "/assets/companies/pfizer.svg"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "Wie wichtig ist die finanzielle Freiheit für Sie?",
      "subQuestion": "",
      "leftText": "Not important",
      "rightText": "Very important",
      "possibleAnswers": [
        {
          "text": "Nicht wichtig",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Vielleicht wichtig",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Wichtig",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "Oft wichtig",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "Sehr wichtig",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.rating,
      "question": "Bewerten Sie Ihr Wissen, um passives Einkommen durch Investition zu erzielen",
      "subQuestion": "",
      "leftText": "I need more information",
      "rightText": "I am totally prepared",
      "possibleAnswers": [
        {
          "text": "Ich brauche weitere Informationen",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Ich brauche kleine Informationen",
          "imageUrl": "/assets/icons/thumb-down.png"
        },
        {
          "text": "Ich bin halb vorbereitet",
          "imageUrl": "/assets/icons/person.png"
        },
        {
          "text": "Ich bin in der Nähe, um vorbereitet zu sein",
          "imageUrl": "/assets/icons/thumb-up.png"
        },
        {
          "text": "Ich bin total vorbereitet",
          "imageUrl": "/assets/icons/thumb-up.png"
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 1
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Gibt es etwas, von dem Sie geträumt haben, das Sie sich aber momentan nicht leisten können?",
      "subQuestion": "Es ist wahrscheinlicher, dass Sie Ihr Ziel erreichen, wenn Sie etwas Wichtiges zum Ziel haben",
      "possibleAnswers": [
        {
          "text": "Ein Haus kaufen",
          "imageUrl": "/assets/accumulate/$/1.png"
        },
        {
          "text": "Hochzeit",
          "imageUrl": "/assets/accumulate/$/2.png"
        },
        {
          "text": "Die Welt sehen",
          "imageUrl": "/assets/accumulate/$/3.png"
        },
        {
          "text": "Ein Auto kaufen",
          "imageUrl": "/assets/accumulate/$/4.png"
        },
        {
          "text": "Ruhestand",
          "imageUrl": "/assets/accumulate/$/5.png"
        },
        {
          "text": "Andere",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Wann brauchst du es?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "So schnell wie möglich",
          "imageUrl": ""
        },
        {
          "text": "In den nächsten 3 Monaten",
          "imageUrl": ""
        },
        {
          "text": "Im kommenden Jahr",
          "imageUrl": ""
        },
        {
          "text": "Ich habe mich bis jetzt noch nicht entschieden",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": false,
      "type": TYPES.row,
      "question": "Wie viel Zeit sind Sie bereit, um Ihr Ziel zu erreichen?",
      "subQuestion": "",
      "possibleAnswers": [
        {
          "text": "5 Minuten/Tag",
          "imageUrl": ""
        },
        {
          "text": "10 min/Tag",
          "imageUrl": ""
        },
        {
          "text": "15 Minuten/Tag",
          "imageUrl": ""
        },
        {
          "text": "20 Minuten/Tag",
          "imageUrl": ""
        }
      ]
    },
    {
      "isStoppage": true,
      "stoppageNumber": 2
    },
    {
      "isStoppage": true,
      "stoppageNumber": 3
    },
    {
      "isStoppage": true,
      "stoppageNumber": 4
    },
    {
      "isStoppage": true,
      "stoppageNumber": 5
    },
    {
      "isStoppage": true,
      "stoppageNumber": 6
    }
];