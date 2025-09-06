import { useQuestionnaire } from "@/context/Questionnaire";
import { useTranslation } from "@/context/Translation";
import { CollectEmailHookV2 } from "@/hooks/forms/CollectEmailHookV2";
import { Button, Flex, HStack, Icon, Input, InputGroup, InputLeftElement, Text, useDisclosure } from "@chakra-ui/react";
import { useState } from "react";
import { FiMail } from "react-icons/fi";
import { HiOutlineLockClosed } from "react-icons/hi";

function EmailCollection(props) {

    // state to controlle news checkbox
    const [receiveNews, setReceiveNews] = useState(true);
    //modal controller
    const { isOpen, onOpen, onClose } = useDisclosure();
    // accessing the questionnaire context
    const { data } = useQuestionnaire();
    // collect email custome hook
    const { formik, isError, setIsError, isLoading } = CollectEmailHookV2(props);
    // translation
    const { t } = useTranslation();

    // go back to isError false
    // so the user can have another change to 
    // enter and submit anew email
    function changeHandler() {
        if(isError) {
            setIsError(false);
        }
    }

    return (
        <Flex 
            backgroundColor="#FFF"
            direction="column" 
            alignItems="center"
            justifyContent="center"
            gap="3"
            marginTop="20px"
            padding="0px 40px"
        >
            <Text fontSize="28px" fontWeight="700" textAlign="center">
                {t['enter_email']} <b style={{color: "#2F4858"}}>{t['passive_income']}</b> {t['roadmap']}!
            </Text>
            <InputGroup marginTop="20px">
                <InputLeftElement
                    pointerEvents='none'
                    top={2.5}
                    left={1}
                    children={<FiMail color='gray' size={24} />}
                />
                <Input
                    id="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onClick={changeHandler}
                    isInvalid={formik.errors.email}
                    placeholder={t['your_email']}
                    size='lg'
                    height="60px"
                />
            </InputGroup>
            
            {formik.errors.email && formik.touched.email && (
                <p style={{ color: "#d32f2f", fontSize: "13px"}}>* {t['email_exists']}</p>
            )}
            {isError && <p style={{ color: "#d32f2f", fontSize: "13px"}}>* {t['email_exists']}!</p>}
            <HStack spacing={3} marginTop="10px">
                <Icon as={HiOutlineLockClosed} boxSize={8} color="white" backgroundColor="#2F4858" borderRadius="50" padding="5px" />
                <Text fontSize="sm" fontWeight="500">
                    {t['we_respect_privacy']}
                </Text>
            </HStack>
            
            {/* Next step Button */}
            <Button
                position="fixed"
                bottom="20px"
                width="300px"
                height="65px" 
                backgroundColor="#2F4858" 
                colorScheme="none"
                isLoading={isLoading}
                onClick={formik.handleSubmit}
            >
                {t['continue']}
            </Button>
        </Flex>
    );
}

export default EmailCollection;