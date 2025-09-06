import CustomBr from "@/components/shared/CustomBr";
import { useSimulator } from "@/context/Simulator";
import { useUserProgress } from "@/context/UserProgress";
import { Avatar, Button, Flex, Icon, Input, Text, VStack } from "@chakra-ui/react";
import ConfirmSellPopup from "../popovers/ConfirmBuySell";
import ConfirmedSellPopup from "../popovers/ConfirmedBuySell";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { sellUserHoldings } from "@/services/HoldingService";
import { updateUserCash } from "@/services/ProgressService";
import { useTranslation } from "@/context/Translation";

function SellOneAsset() {

    const router = useRouter();
    // form inputes states
    const [cash, setCash] = useState(0);
    const [item, setItem] = useState(0);
    const [isError, setIsError] = useState(false);
    // confim buy modal
    const [show, setShow] = useState(false)
    // buy opertaion confirmed modal
    const [isSuccessBuy, setIsSuccessBuy] = useState(false);
    // waiting for the buy operation to finish
    const [isLoadingBuy, setIsLoadingBuy] = useState(false);
    // asset state data
    const [holding, setHolding] = useState({});
    // one asset current price
    const [assetPrice, setAssetPrice] = useState(0);
    // available cash
    const {availableCash} = useUserProgress();
    // getting asset buy Id
    const { isAssetsLoading, findHoldingById, findAssetPriceById } = useSimulator();
    // user session
    const { data: session, status } = useSession();
    const { t } = useTranslation();


    useEffect(() => {
        if(router.query.id) {
            setHolding(findHoldingById(router.query.id));
            setAssetPrice(findAssetPriceById(router.query.id));
        }
    }, [isAssetsLoading]);


    // from cash to asset convertion
    function cashToAsset(e) {
        setCash(e.target.value);
        setItem(Math.floor(e.target.value/assetPrice));
        // form error handling
        // if the available cash in the account
        // is less than what the user enter => Insufficient funds
        if(availableCash < e.target.value) {
            setIsError(true);
        } else {
            setIsError(false);
        }
    }

    // from asset to cash convertion
    function assetToCash(e) {
        setItem(e.target.value);
        setCash(e.target.value*assetPrice);
        // form error handling
        // if the available cash in the account
        // is less than what the user enter => Insufficient funds
        if(holding.quantity < (e.target.value)) {
            setIsError(true);
        } else {
            setIsError(false);
        }
    }

    // close modal handler
    function closePopupHandler() {
        setShow(false);
    }

    // confirm buy of an asset (stock/share)
    async function confirmBuyHandler() {
        if(status=="authenticated") {
            //launching the buy operation
            setIsLoadingBuy(true);
            // getting active user id from session
            let user_id = session.user.name.split('|')[0];
            // updating the user holdings list
            sellUserHoldings(user_id, holding.id, holding.symbol_name, holding.name, holding.type, holding.logo, +item, +cash)
            .then(_ => {
                // if assets is bought successfully
                // we reduce the user total cash
                updateUserCash(user_id, cash)
                .then(_ => {
                    // hide confirm buy modal
                    setShow(false);
                    // stoping the buy operation
                    setIsLoadingBuy(false);
                    // show congrats modal
                    setIsSuccessBuy(true);
                })
                .catch(error => console.log(error));
            })
            .catch(error => console.log(error));
        }
    }


    return (
        <>
            <Flex 
                backgroundColor="#FFF" 
                padding="20px" 
                height="100vh" 
                direction="column"
                filter={(show || isSuccessBuy) && "blur(5px)"} 
            >
                <Flex flex={2} direction="column">
                    {/* Button to quit the lesson + Current Lesson Title */}
                    <Flex justifyContent="space-between" alignItems="center">
                        {/* Exit Icon */}
                        <Icon cursor="pointer" as={RxCross2} boxSize={6} onClick={() => router.push("/simulator")}/>
                        <div></div>
                        <Flex textAlign="right" direction="column">
                            <Text fontSize="md" fontWeight="400" color="gray">{t['available_assets']}</Text>
                            <Text fontSize="md" fontWeight="600">
                                {holding.quantity} {holding.type=="crypto"? "coins": "share"}
                            </Text>
                        </Flex>
                    </Flex>
                    <br />
                    <Text fontSize="xl" fontWeight="600">{t['how_much_sell']}</Text>
                    <CustomBr space={50} />
                    {/* Buy Input Zone */}
                    <Flex justifyContent="space-between" gap="8px">
                        {/* Input type number */}
                        <Input 
                            flex={4} 
                            height="50px" 
                            type="number" 
                            id="item-id"
                            name="item"
                            value={item}
                            onChange={(e) => assetToCash(e)}
                            isInvalid={isError}
                        />
                        <Flex sx={{
                            flex: "1",
                            padding: "10px",
                            justifyContent: "center",
                            alignItems: "center",
                            gap:"5px",
                            backgroundColor:"#f7f8f9",
                            borderRadius: "8px"
                        }}>
                            <Avatar src={holding.logo} boxSize={7} />
                            <Text fontSize="md" fontWeight="400" color="gray">{holding.symbol_name}</Text>
                        </Flex>
                    </Flex>
                    {isError && <p style={{ color: "red", fontSize: "13px"}}>* {t['amount_exceded']} {holding.quantity}</p>}
                    <CustomBr space={20} />
                    {/* What you will get Input Zone */}
                    <Text fontSize="xs" fontWeight="400">{t['you_will_get']}</Text>
                    <CustomBr space={5} />
                    <Flex justifyContent="space-between" gap="8px">
                        <Input 
                            flex={4} 
                            height="50px" 
                            type="number" 
                            id="cash-id"
                            name="cash"
                            value={cash}
                            onChange={(e) => cashToAsset(e)}
                            isInvalid={isError}
                        />
                        <Flex sx={{
                            flex: "1",
                            padding: "10px",
                            justifyContent: "center",
                            alignItems: "center",
                            gap:"5px",
                            backgroundColor:"#f7f8f9",
                            borderRadius: "8px"
                        }}
                        >
                            <Avatar src="/us-flag.png" boxSize={7} />
                            <Text fontSize="xl" fontWeight="400" color="gray">$</Text>
                        </Flex>
                    </Flex>
                    <CustomBr space={15} />
                    {/* Share dolar value */}
                    <Text textAlign="center" fontSize="sm" fontWeight="400" color={"gray"}>
                        1 {t['share']} {t['of']} {holding.symbol_name} {t['costs']} ${assetPrice}
                    </Text>
                    <br />
                </Flex>
                <Flex>
                    <Button 
                        size="lg" 
                        colorScheme="none" 
                        backgroundColor="#2F4858" 
                        fontSize="16px" 
                        width="full" 
                        isDisabled={isError || (item<1)}
                        onClick={() => setShow(true)}
                    >
                        {t['sell']}
                    </Button>
                </Flex>
            </Flex>
            {/* Confirm buy pop up */}
            <ConfirmSellPopup
                data={{ name: holding.name, symbol: holding.symbol_name, logo: holding.logo, toPay: cash, quantity: item }}
                show={show}
                isLoadingBuy={isLoadingBuy}
                closePopupHandler={closePopupHandler} 
                confirmBuyHandler={confirmBuyHandler}
            />
            {/* Buy operation confirmed (congrats !) */}
            <ConfirmedSellPopup
                quantity={item}
                show={isSuccessBuy}
                logo={holding.logo}
                symbol_name={holding.symbol_name}
            />
        </>
    );
}

export default SellOneAsset;