import { useTranslation } from "@/context/Translation";
import { useUserProgress } from "@/context/UserProgress";
import { Flex, HStack, VStack, Image, Text, Button, Container, useToast } from "@chakra-ui/react";

function GetMoreCashPopOver(props) {

    // accessing translation data
    const { t } = useTranslation();
    const toast = useToast();
    const { availableCash } = useUserProgress();

    function getMoreCashHandler() {
        toast({
            title: 'You will get additional 1000$ tomorrow!',
            status: 'warning',
            position: "top",
            duration: 3000,
            isClosable: true,
        });

        props.setShow(false);
    }

    return (
        props.show && 
        <Container
            display="flex" 
            flexDirection="column" 
            gap="15px" 
            maxW="lg"
            padding="10px 20px" 
            zIndex="1000"
            position="fixed"
            backgroundColor="#FFF" 
            // filter="drop-shadow(0mm 10mm 30mm grey)"
            borderRadius="0px 0px 8px 8px"
        >
            <Flex padding="20px" direction="column" gap={6} backgroundColor="#FFF" borderRadius="0px 0px 8px 8px">
                <Flex justifyContent="start" gap={7} alignItems="center">
                    <Image src="/cash_icon.svg" width="48px" height="48px" />
                    <VStack spacing={-1} align="left">
                        <Text fontSize="lg" fontWeight="400" color="gray">{t['available_cash']}</Text>
                        <Text fontSize="lg" fontWeight="600">$ {availableCash}</Text>
                    </VStack>
                </Flex>
                <Button size="lg" backgroundColor="#2F4858" colorScheme='none' width={"full"} onClick={getMoreCashHandler}>
                    <HStack gap={2}>
                        <Text color="#FFF">{t['get_more_cash']}</Text>
                        <Image src="/cash_icon.svg" width="20px" height="20px" />
                    </HStack>
                </Button>
            </Flex>
        </Container>
    );
}

export default GetMoreCashPopOver;