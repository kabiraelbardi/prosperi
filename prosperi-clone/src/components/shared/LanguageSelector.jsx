import { Avatar, Container, Flex, HStack, Icon, Text } from "@chakra-ui/react";
import { RxCross2 } from "react-icons/rx";
import { AiOutlineCheck } from "react-icons/ai";
import { SUPPORTED_LANGUAGES } from "@/utils/statics";
import { useEffect, useState } from "react";
import { getCurrentLanguage, switchLanguage } from "@/helpers/LanguageSwitcher";
import { sleep } from "@/utils/utilFunctions";


function LanguageSelector(props) {

    // selected language state tracking 
    const [selectedLang, setSelectedLang] = useState(null);


    useEffect(() => {
        setSelectedLang(getCurrentLanguage());
    }, [selectedLang])

    // sending event to the parent
    function closeLangModal() {
        props.closeLangModal();
    }

    // change language handler
    async function changeLangHandler(language) {
        // update locale storage
        switchLanguage(language);
        // update the state
        setSelectedLang(language);
        // send parent a signal to switch language icon
        props.switchIcon();
        await sleep(500);
        // close modal
        closeLangModal();
    }

    return (
        props.show &&
        <Container
            className="animate__animated animate__slideInUp animate__faster"
            padding="20px"
            display="flex"
            flexDirection="column" 
            alignItems="center" 
            gap={6}
            position="fixed"
            zIndex="10000"
            bottom="0px"
            border="1px solid #ddd"
            borderRadius="8px 8px 0px 0px"
            backgroundColor="#FFF"
            paddingBottom="50px"
        >
            <Flex alignItems="center" justifyContent="space-between" width="full">
                <div></div>
                <Text fontSize="lg" fontWeight="600">Language</Text>
                <Icon as={RxCross2} boxSize={6} color="gray" cursor="pointer" onClick={closeLangModal}/>
            </Flex>
            
            {SUPPORTED_LANGUAGES.map((item, key) => (
                <Flex key={key} alignItems="center" justifyContent="space-between" width="full" cursor="pointer" onClick={() => changeLangHandler(item.lang)}>
                    <HStack spacing={3}>
                        <Avatar src={item.image} boxSize={8} />
                        <Text fontSize="lg" fontWeight="500">{item.name}</Text>
                    </HStack>
                    { (selectedLang == item.lang) && <Icon as={AiOutlineCheck} boxSize={5} color="#2F4858" />}
                </Flex>
            ))}
            
        </Container>
    );
}

export default LanguageSelector;