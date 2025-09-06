import { LockIcon } from "@chakra-ui/icons";
import { Checkbox, Flex, Input, Text, Icon, HStack, Button, useDisclosure, Image, Container } from "@chakra-ui/react";
import PopupReceiveEmail from "./PopupReceiveEmail";
import { useQuestionnaire } from "@/context/Questionnaire";
import { CollectEmailHook } from "@/hooks/forms/CollectEmailHook";
import { useState } from "react";


function EmailCollect() {

    // state to controlle news checkbox
    const [receiveNews, setReceiveNews] = useState(true);
    //modal controller
    const { isOpen, onOpen, onClose } = useDisclosure();
    // accessing the questionnaire context
    const { data } = useQuestionnaire();
    // collect email custome hook
    const { formik, isError, setIsError, isLoading } = CollectEmailHook(data, receiveNews);
    
    // go back to isError false
    // so the user can have another change to 
    // enter and submit anew email
    function changeHandler() {
        if(isError) {
            setIsError(false);
        }
    }

    // checkbox handler
    function cheboxHandler() {
        setReceiveNews(p => !p);
    }

    return (
        <Container minW="lg" backgroundColor="#FFF">
            <Flex direction="column" justifyContent="center" alignItems="center" gap={6} marginTop="30px">
                <Text fontSize="2xl" fontWeight="600">Enter your email to see the quiz results</Text>
                <Input
                    id="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onClick={changeHandler}
                    isInvalid={formik.errors.email}
                    placeholder='example@gmail.com' 
                    size='lg'
                />
                {formik.errors.email && formik.touched.email && (
                    <p style={{ color: "#d32f2f", fontSize: "13px"}}>* {formik.errors.email}</p>
                )}
                {isError && <p style={{ color: "#d32f2f", fontSize: "13px"}}>* Email already exists! Choose another one please!</p>}
                <Checkbox size="md" value={receiveNews} onChange={cheboxHandler} isChecked={receiveNews}>
                    <small>I would like to receive tips, offers, know-how, and more from Investor Academy via emails</small>
                </Checkbox>
                <HStack marginTop="20px">
                    <Icon as={LockIcon} color="gray" />
                    <small style={{color: "gray"}}>We respect your privacy and are committed to protecting your personal data</small>    
                </HStack>
                <Button size="lg" fontSize="20px" colorScheme="none" backgroundColor="#2F4858" height="60px" isLoading={isLoading} onClick={formik.handleSubmit}>
                    Continue
                </Button>
                {/* Modal Component */}
                <PopupReceiveEmail data={{ isOpen, onOpen, onClose }} />
            </Flex>
        </Container>
    );
}

export default EmailCollect;