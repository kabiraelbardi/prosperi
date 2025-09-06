import { Flex, Container } from "@chakra-ui/react";
import { FiFlag } from 'react-icons/fi';
import { AiOutlineLock } from 'react-icons/ai';
import { BsFileEarmarkText } from 'react-icons/bs';
import { HiOutlineClipboardList } from 'react-icons/hi';
import { TfiWorld } from "react-icons/tfi";
import SettingCard from "../shared/SettingCard";
import { useTranslation } from "@/context/Translation";
import { useMemo } from "react";
import { LANGUAGE_TO_KEY } from "@/utils/statics";



function Settings() {

    // accessing translation data
    const { t, currentLang } = useTranslation();

    const settings = useMemo(() => {
        if(currentLang) {
            return [
                {
                    text: t['tac'],
                    icon: FiFlag,
                    link: `/profile/settings/terms-conditions-${LANGUAGE_TO_KEY[currentLang]}`
                },
                {
                    text: t['pp'],
                    icon: AiOutlineLock,
                    link: `/profile/settings/privacy-policy-${LANGUAGE_TO_KEY[currentLang]}`
                },
                {
                    text: t['subscription_terms'],
                    icon: BsFileEarmarkText,
                    link: `/profile/settings/subscription-terms-${LANGUAGE_TO_KEY[currentLang]}`
                },
                {
                    text: t['subscription'],
                    icon: HiOutlineClipboardList,
                    link: "/profile/settings/subscription"
                },
                {
                    text: t['language'],
                    icon: TfiWorld,
                    link: "/profile/settings/language"
                },
            ];
        }
    }, [t]);

    return (
        <Flex direction="column" gap={0} marginTop="20px" paddingBottom="100%" padding="20px" minH="100vh">
            {settings.map((e, k) => (
                <SettingCard 
                    text={e.text} 
                    icon={e.icon}
                    url={e.link}
                    lastBorder={(k==settings.length-1)? true: false}  
                    firstBorderRadius={k==0? true: false}
                />
            ))
            }
        </Flex>
    );
}

export default Settings;