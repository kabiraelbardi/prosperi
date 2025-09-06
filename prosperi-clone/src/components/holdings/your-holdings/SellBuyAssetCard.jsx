import { Box, Button, Container, Flex, Grid, Heading, Image, StackDivider, Text, VStack } from "@chakra-ui/react";
import { BsArrowDownCircleFill } from 'react-icons/bs';
import { AiFillPlusCircle } from 'react-icons/ai';
import { useRouter } from "next/router";
import { useSimulator } from "@/context/Simulator";
import { useTranslation } from "@/context/Translation";

function SellBuyAssetCard() {

    // accessing translation data
    const { t } = useTranslation();

    const router = useRouter();
    // get state from context
    const { portfolioValue } = useSimulator();

    return (
        <Container sx={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: "linear-gradient(90deg, rgba(1,7,11,1) 0%, rgba(35,54,66,1) 46%, rgba(47,72,88,1) 100%)",
            
        }}>
            <Box padding="10px">
                <VStack
                    divider={<StackDivider borderColor='whiteAlpha.300' />}
                    spacing={2}
                    align='stretch'
                >
                    <Flex justifyContent="space-between" alignItems="center">
                        <Flex direction="column">
                            <Text fontWeight="bold" color="white">{t['portfolio_value']}</Text>
                            <Heading as="h3" size="lg" fontWeight="700" color="white">${portfolioValue.toFixed(2)}</Heading>
                        </Flex>
                        <Image src="/chart_draft.svg" width="84px" height="43px"/>
                    </Flex>
                    <Grid templateColumns='repeat(2, 1fr)' gap={2}>
                        <Button 
                            leftIcon={<BsArrowDownCircleFill size="20" />} 
                            colorScheme="#F5B51B" 
                            backgroundColor="#F5B51B"
                            onClick={() => {router.push('/simulator/sell-assets')}}
                        >
                            <Text fontWeight="500" fontSize="md" color="#fff">{t['sell_assets']}</Text>
                        </Button>
                        <Button 
                            leftIcon={<AiFillPlusCircle size="20" />} 
                            colorScheme="#F5B51B" 
                            backgroundColor="#F5B51B"
                            onClick={() => {router.push('/simulator/buy-assets')}}
                        >
                            <Text fontWeight="500" fontSize="md" color="#fff">{t['buy_assets']}</Text>
                        </Button>
                    </Grid>
                </VStack>
            </Box>
        </Container>
    );
}

export default SellBuyAssetCard;