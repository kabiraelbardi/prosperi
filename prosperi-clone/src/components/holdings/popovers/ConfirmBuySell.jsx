import { useTranslation } from "@/context/Translation";
import { Avatar, Button, Container, Flex, HStack, Icon, Text, VStack } from "@chakra-ui/react";
import { RxCross2 } from "react-icons/rx";

function ConfirmBuySell(props) {

    const { name, symbol, logo, toPay, quantity } = props.data;
    const { t } = useTranslation();

    // sending event to the parent
    function closePopupHandler() {
        props.closePopupHandler();
    }

    // sending event to the parent
    function confirmBuyHandler() {
        props.confirmBuyHandler();
    }

    return (
        props.show &&
        <Container
            className="animate__animated animate__slideInUp animate__faster"
            padding="20px"
            display="flex"
            flexDirection="column"  
            gap={5}
            position="fixed"
            zIndex="1000"
            bottom="0px"
            border="1px solid #ddd"
            borderRadius="20px 20px 0px 0px"
            backgroundColor="#FFF"
        >
            <Flex justifyContent="space-between" alignItems="center">
                <Text fontSize="xl" fontWeight="600">
                    {props.isBuy? t['buy_confirmation']: "Sell Confirmation"}
                </Text>
                <Icon as={RxCross2} boxSize={6} onClick={closePopupHandler} cursor="pointer" />
            </Flex>
            <Flex justifyContent="space-between" alignItems="center" borderRadius="5px" border="1px solid #ddd" padding="10px 20px">
                <HStack spacing={3}>
                    <Avatar src={logo} boxSize={7} />
                    <Text fontSize="xl" fontWeight="600">{name}</Text>
                </HStack>
                <VStack spacing={0}>
                    <Text fontSize="sm" color="gray">{t['quantity']}</Text>
                    <Text fontSize="md" fontWeight="600">{quantity} {symbol}</Text>
                </VStack>
            </Flex>
            <Flex justifyContent="space-between" alignItems="center" >
                <Text fontSize="md" color="gray">{t['total']}</Text>
                <Text fontSize="lg" fontWeight="600">$ {toPay}</Text>
            </Flex>
            <Button 
                backgroundColor="#2F4858" 
                colorScheme="none" 
                size={"lg"} 
                width="full" 
                fontSize="md"
                onClick={confirmBuyHandler}
                isLoading={props.isLoadingBuy}
            >
                {t['confirm']}
            </Button>
        </Container>
    )
}

export default ConfirmBuySell;