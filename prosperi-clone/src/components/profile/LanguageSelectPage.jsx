import { SUPPORTED_LANGUAGES } from "@/utils/statics";
import { Avatar, Flex, HStack, Icon, Text } from "@chakra-ui/react";
import { AiOutlineCheck } from "react-icons/ai";
import { useEffect, useState } from "react";
import { getCurrentLanguage, switchLanguage } from "@/helpers/LanguageSwitcher";
import { useTranslation } from "@/context/Translation";

function LanguageSelectPage() {

    // selected language state tracking 
    const [selectedLang, setSelectedLang] = useState(null);

    const { setT } = useTranslation();


    useEffect(() => {
        setSelectedLang(getCurrentLanguage());
    }, [selectedLang])

    // change language handler
    function changeLangHandler(language) {
        // update locale storage
        switchLanguage(language);
        // update the state
        setSelectedLang(language);
        // set App Language
        setT(getCurrentLanguage());
    }

    return (
        <Flex
            padding="30px"
            minH="100vh"
            direction={"column"}
        >
            {SUPPORTED_LANGUAGES.map((item, key) => (
                <Flex 
                    key={key} 
                    alignItems="center" 
                    justifyContent="space-between" 
                    width="full" 
                    padding="20px 15px"
                    border="1px solid #ddd"
                    borderBottom={key!=SUPPORTED_LANGUAGES.length-1 && "none"}
                    borderTopRadius={key==0 && "5px"}
                    borderBottomRadius={key==SUPPORTED_LANGUAGES.length-1 && "5px"}
                    backgroundColor="#fff"
                    cursor="pointer" 
                    onClick={() => changeLangHandler(item.lang)}
                >
                    <HStack spacing={3}>
                        <Avatar src={item.image} boxSize={8} />
                        <Text fontSize="lg" fontWeight="500">{item.name}</Text>
                    </HStack>
                    { (selectedLang == item.lang) && <Icon as={AiOutlineCheck} boxSize={5} color="#2F4858" />}
                </Flex>
            ))}
        </Flex>
    );
}

export default LanguageSelectPage;