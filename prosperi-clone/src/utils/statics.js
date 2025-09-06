export const QUESTION_TYPES = {
    BOOLEAN: "BOOLEAN",
    GAP_FILL: "GAP_FILL",
    SINGLE_MEDIA: "SINGLE_MEDIA",
    SINGLE_TEXT: "SINGLE_TEXT"
}

export const DB_COLLECTIONS = {
    // user infos document
    users: "users",
    // user quiz data document
    questionnaire: "questionnaire",
    // user progress tracking document
    progress: "progress",
    // crypto and stocks assets document
    assets: "assets",
    // crypto and stocks last price and history of prices
    assets_prices: "assets_prices",
    // user assets holdings (crypto & stocks)
    holdings: "holdings",
    // digests (news)
    digests: "digests",
    // brokers (affiliate link)
    brokers: "brokers",
    // visitors tracking
    visitors: "visitors",
    // users who clicked the broker link
    broker_visitors: "broker_visitors"
}

/**
 * News Section Data (keywords, supported languages)
 */
export const NEWS_KEYWORDS = [
    'bitcoin',
    'stock',
    'blockchain',
    'crypto',
    'nft',
    'trading',
    'business',
    'forex',
    'stock market'
];

// all news supported country codes
export const NEWS_SUPPORTED_LANGS = ['en', 'ar', 'fr', 'es', 'it', 'nl', 'de', 'no'];
// from language to country code
export const LANGUAGE_TO_KEY = {
    'english': 'en',
    'french': 'fr',
    'arabic': 'ar',
    'spanish': 'es',
    'italian': 'it',
    'dutch': 'nl',
    'deutsch': 'de',
    'norwegian': 'no'
};
// supported languages on the plateforme
// used for logique purposes
export const LANGUAGES = {
    en: "english",
    fr: "french",
    ar: 'arabic',
    es: 'spanish',
    it: 'italian',
    nl: 'dutch',
    de: 'deutsch',
    no: 'norwegian'
}

// random colors hexadecimals
export const RANDOM_COLORS = ["#62bf9d", "#ff9900", "#34c759", "#1e1acc", "#ff453a", "#146d4d"];

// supported languages on the plateforme
// used for design purposes
export const SUPPORTED_LANGUAGES = [
    {
        id: 1,
        name: "English",
        lang: LANGUAGES.en,
        image: "/flags/eng_lang.svg"
    },
    {
        id: 2,
        name: "French",
        lang: LANGUAGES.fr,
        image: "/flags/fre_lang.svg"
    },
    {
        id: 3,
        name: "Arabic",
        lang: LANGUAGES.ar,
        image: "/flags/saudi-arabia.png"
    },
    {
        id: 4,
        name: "Spanish",
        lang: LANGUAGES.es,
        image: "/flags/spain.png"
    },
    {
        id: 5,
        name: "Italian",
        lang: LANGUAGES.it,
        image: "/flags/italy.png"
    },
    {
        id: 6,
        name: "Dutch",
        lang: LANGUAGES.nl,
        image: "/flags/netherlands.png"
    },
    {
        id: 7,
        name: "Deutsch",
        lang: LANGUAGES.de,
        image: "/flags/germany.png"
    },
    {
        id: 8,
        name: "Norwegian",
        lang: LANGUAGES.no,
        image: "/flags/norway.png"
    }
];


export const YEAR_MONTHS = [
    'january',
    'february',
    'march',
    'april',
    'may',
    'june',
    'july',
    'august',
    'september',
    'october',
    'november',
    'december'
];