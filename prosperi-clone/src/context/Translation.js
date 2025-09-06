import { getCurrentLanguage } from "@/helpers/LanguageSwitcher";
const { createContext, useState, useContext, useEffect } = require("react");
import { en } from "../../locales/en";
import { fr } from "../../locales/fr";
import { ar } from "../../locales/ar";
import { de } from "../../locales/de";
import { es } from "../../locales/es";
import { it } from "../../locales/it";
import { nl } from "../../locales/nl";
import { no } from "../../locales/no";

// this context will contains the questions & answers
// done by a user passing the quiz
const TranslationContext = createContext();

// this context will contains data of answers
// until user give us his email
// if not the context get destroyed
// and no persistence will be done in tha database layer
export const TranslationProvider = ({children}) => {

    const [t, setT] = useState({});
    const [currentLang, setCurrentLang] = useState(null);
    const [direction, setDirection] = useState('ltr');

    useEffect(() => {
        switch (getCurrentLanguage()) {
            case 'english': { 
                setT(en); 
                setCurrentLang('english'); 
                setDirection('ltr');
                break;
            }
            case 'french': { 
                setT(fr); 
                setCurrentLang('french'); 
                setDirection('ltr');
                break;
            }
            case 'arabic': { 
                setT(ar); 
                setCurrentLang('arabic'); 
                setDirection('rtl');
                break;
            }
            case 'dutch': { 
                setT(nl); 
                setCurrentLang('dutch'); 
                setDirection('ltr');
                break;
            }
            case 'deutsch': { 
                setT(de); 
                setCurrentLang('deutsch'); 
                setDirection('ltr');
                break;
            }
            case 'spanish': { 
                setT(es);
                setCurrentLang('spanish'); 
                setDirection('ltr');
                break;
            }
            case 'italian': { 
                setT(it); 
                setCurrentLang('italian'); 
                setDirection('ltr');
                break;
            }
            case 'norwegian': { 
                setT(no); 
                setCurrentLang('norwegian'); 
                setDirection('ltr');
                break;
            }
        }
    }, [t]);

    return (
        <TranslationContext.Provider value={{
            t,
            setT,
            currentLang,
            setCurrentLang,
            direction,
            setDirection
        }}>
            {children}
        </TranslationContext.Provider>
    )
}

export const useTranslation = _ => useContext(TranslationContext);