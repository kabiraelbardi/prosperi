import CustomBr from "@/components/shared/CustomBr";
import { useTranslation } from "@/context/Translation";
import { Avatar, Button, Container, Image, Text, VStack } from "@chakra-ui/react";
import { useRouter } from "next/router";

function ConfirmedBuySell(props) {
    
    const {show, logo, symbol_name, isBuy, quantity} = props;
    const router = useRouter();
    const { t } = useTranslation();
    
    return (
        show &&
        <Container
            className="animate__animated animate__zoomInDown animate__faster"
            padding="20px"
            display="flex"
            flexDirection="column"  
            justifyContent="center"
            alignItems="center"
            gap={3}
            position="fixed"
            zIndex="1000"
            bottom="30%"
            border="1px solid #ddd"
            borderRadius="10px"
            backgroundColor="#FFF"
        >
            <Image src="/confetti_bg.svg" position="relative" />
            <Avatar src={logo} boxSize={100} position="absolute" top="14"/>
            <VStack spacing={0}>
                <Text fontSize="2xl" fontWeight="600">{t['congratulations']}</Text>
                <Text fontSize="md" color="gray">
                    {isBuy? t['sucess_buy_msg']+" "+symbol_name : t['sucess_sell_msg']+quantity+" "+symbol_name}
                </Text>
            </VStack>
            <CustomBr space={0}/>
            <Button 
                backgroundColor="#2F4858" 
                colorScheme="none" 
                size={"lg"} 
                width="full" 
                fontSize="md"
                onClick={() => window.location.href = "/simulator"}
            >
                {t['finish']}
            </Button>
        </Container>
    );
}

export default ConfirmedBuySell;