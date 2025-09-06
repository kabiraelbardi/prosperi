import { useTranslation } from "@/context/Translation";
import { Button, Flex, Image, Text, VStack } from "@chakra-ui/react";

function ContinueQuizPage(props) {

    // translation
    const { t } = useTranslation();
    const { gender } = props;

    function nextStepHandler() {
        props.nextStep();
    }

    return (
        <Flex 
            backgroundColor="#FFF"
            direction="column" 
            gap="5"
            justifyContent="center"
            alignItems="center"
            marginTop="20px"
            height="80vh"
        >
            <Image position="fixed" top="30px" src="/brand/investor-academy-logo.svg" width="150px" height="50px" />
            <br />
            <Image className="animate__animated animate__fadeIn" src={`/assets/social-proof/${gender}/background.png`} width="65%" />
            <VStack spacing="-2">
                <Text fontSize="48px" fontWeight="800" color="#2F4858" >
                    1.4 million
                </Text>
                <Text fontSize="md" fontWeight="600" textAlign="center" width={"70%"}>
                    {t['coira']}
                </Text>
            </VStack>
            <Button
                position="fixed"
                width="300px"
                bottom="20px"
                height="60px" 
                backgroundColor="#2F4858" 
                colorScheme="none"
                onClick={nextStepHandler}
            >
                {t['continue']}
            </Button>
        </Flex>
    );
}

export default ContinueQuizPage;