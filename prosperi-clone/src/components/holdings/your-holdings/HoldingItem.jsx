import { useSimulator } from "@/context/Simulator";
import { useTranslation } from "@/context/Translation";
import { RANDOM_COLORS } from "@/utils/statics";
import { Avatar, Box, Container, Flex, HStack, Text, VStack } from "@chakra-ui/react";
import { useRouter } from "next/router";

function HoldingItem(props) {

    const {id, last_buy_at_price, logo, name, symbol_name, quantity, priceInfo, type } = props.data;
    const {gotoUrl} = props;
    // 2 different design controlled by a props "withDetails (boolean)"
    const withDetails = props.withDetails;
    // router
    const router = useRouter();
    const { findAssetById, findHoldingById, isAssetsLoading, isHoldingsLoading } = useSimulator();

    /**
     * This function calculates the percentage
     * of share/crypto change: e.g: +16%
     */
    function getPercentageChange() {
        // get the cuurent price of the asset
        const assetPrice = findAssetById(id).last_buy_at_price;
        // calculate the difference between now and last time buy price
        const result = (( (+assetPrice - +last_buy_at_price) / +last_buy_at_price ) * 100).toFixed(2);
        // return result
        return result;
    }

    /**
     * This function calculates the percentage
     * of the profit/loss you will get if you buy
     * example: 2Ocoins = 100$ -> if you buy -> you get 200$ = $100 profit margin = +100%
     */
    function getProfitPercentage() {
        // the total value before buying
        const userHolding = findHoldingById(id);
        // get the current price of the asset
        const assetPrice = findAssetById(id).priceInfo.price;
        // calculating how much value you will get if you buy
        const currentPrice = userHolding.value;
        const buyPrice = assetPrice * userHolding.quantity;
        // total
        return Math.abs( ( (buyPrice - currentPrice) / currentPrice ) * 100).toFixed(2);
    }

    if(isAssetsLoading || isHoldingsLoading) return <></>

    return (
        <Container sx={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            borderLeft: withDetails? "10px solid": "1px solid #ddd",
            borderLeftColor: withDetails? RANDOM_COLORS[Math.floor(Math.random() * RANDOM_COLORS.length)]: "none",
            backgroundColor: "#FFF",
            cursor: props.noRedirect? "mouse": "pointer"
        }}
            onClick={() => props.noRedirect? "": router.replace(gotoUrl)}
        >
            <Box sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                padding: "10px 0px"
            }}>
                <HStack>
                    <Avatar src={logo} boxSize={9} />
                    <Flex direction="column">
                        <Text fontSize="md" fontWeight="700">{name}</Text>
                        <Text fontSize="sm" fontWeight="600" color="gray">
                            {symbol_name}
                            { withDetails && <> - <small>{quantity} {type=="crypto"? "coins": "shares"}</small></> }</Text>
                    </Flex>
                </HStack>
                <Flex direction="column" textAlign="right" justifyContent="right">
                    <Text fontSize="15px" fontWeight="600">${last_buy_at_price? last_buy_at_price: (priceInfo.price).toFixed(2)}</Text>
                    { withDetails  && 
                        <Text fontSize="xs" fontWeight="500" color="green.500">
                            {getProfitPercentage()+"% +"} 
                        </Text>
                    }
                    
                </Flex>
            </Box>
        </Container>
    );
}

export default HoldingItem;