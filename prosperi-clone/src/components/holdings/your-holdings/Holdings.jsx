import { Container, Text, VStack } from "@chakra-ui/react";
import HoldingItem from "./HoldingItem";
import SellBuyAssetCard from "./SellBuyAssetCard";
import ListOfDivs from "@/components/shared/skeletons/ListOfDivs";
import { useSimulator } from "@/context/Simulator";
import { useTranslation } from "@/context/Translation";

function Holdings() {

    // accessing translation data
    const { t } = useTranslation();

    // simulator data context
    const { holdings, isHoldingsLoading } = useSimulator();


    if(isHoldingsLoading) return (
        <>
            <Text fontSize="xl" fontWeight="600" marginLeft="20px">
                {t['your_holdings']}
            </Text>
            <ListOfDivs number={10} height={50} />
        </> 
    );

    return (
        <Container marginBottom="100px">
            <Text fontSize="xl" fontWeight="600" margin="0px 0px 10px 0px">
                {t['your_holdings']}
            </Text>
            <SellBuyAssetCard/>
            <VStack margin="10px 0px 20px 0px">
                {holdings.map( (e, k) => (
                    <HoldingItem key={k} data={e} withDetails noRedirect/>
                ))}
            </VStack>
        </Container>
    );
}

export default Holdings;