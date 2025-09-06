import CustomBr from "@/components/shared/CustomBr";
import { useSimulator } from "@/context/Simulator";
import { useUserProgress } from "@/context/UserProgress";
import { Avatar, Button, Flex, Icon, Image, Input, Text } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import ConfirmBuyPopup from "../popovers/ConfirmBuySell";
import ConfirmedBuyPopup from "../popovers/ConfirmedBuySell";
import TwoCircularBars from "@/components/shared/loading/TwoCircularBars";
import { useSession } from "next-auth/react";
import { buyUserHoldings } from "@/services/HoldingService";
import { updateUserCash, updateUserDailyInvestment, updateUserStreak } from "@/services/ProgressService";
import { useTranslation } from "@/context/Translation";


function BuyNowPage({data}) {

    // router init
    const router = useRouter();
    // form inputes states
    const [cash, setCash] = useState(0);
    const [item, setItem] = useState(0);
    const [isError, setIsError] = useState(false);
    // confim buy modal
    const [show, setShow] = useState(false);
    // buy opertaion confirmed modal
    const [isSuccessBuy, setIsSuccessBuy] = useState(false);
    // waiting for the buy operation to finish
    const [isLoadingBuy, setIsLoadingBuy] = useState(false);
    // asset state data
    const [asset, setAsset] = useState(data);
    // available cash
    const {availableCash} = useUserProgress();
    // getting user progress context
    const { totalInvestedToday, setCurrentStreak } = useUserProgress();
    // user session
    const { data: session, status } = useSession();
    const { t } = useTranslation();

    // from cash to asset convertion
    function cashToAsset(e) {
        setCash(e.target.value);
        setItem(Math.floor(e.target.value/asset.priceInfo.price));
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
        setCash((e.target.value*asset.priceInfo.price).toFixed(2));
        // form error handling
        // if the available cash in the account
        // is less than what the user enter => Insufficient funds
        if(availableCash < (e.target.value*asset.priceInfo.price)) {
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
            buyUserHoldings(user_id, asset.id, asset.symbol_name, asset.name, asset.type, asset.logo, +item, +cash, +asset.priceInfo.price)
            .then(_ => {
                // if assets is bought successfully
                // we reduce the user total cash
                updateUserCash(user_id, -cash)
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
            // updating user daily investment value
            updateUserDailyInvestment(user_id, +cash)
            .then(res => {
                // if total invested today >= 5000
                // and it's the first threshold depassement
                // we update the streak
                if( (totalInvestedToday < 5000) && (totalInvestedToday + cash) >= 5000) {
                    updateUserStreak(user_id)
                    .then(res => {
                        // if database change succed
                        // we update context locally
                        // until next context state update
                        setCurrentStreak(p=>p+1);
                    })
                    .catch(err => console.log(err));
                }
                
            })
            .catch(err => console.log(err));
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
                pointerEvents={show && "none"}
            >
                <Flex flex={2} direction="column">
                    {/* Button to quit the lesson + Current Lesson Title */}
                    <Flex justifyContent="space-between" alignItems="center">
                        {/* Exit Icon */}
                        <Icon cursor="pointer" as={RxCross2} boxSize={6} onClick={() => router.push("/simulator")}/>
                        <div></div>
                        <Flex textAlign="right" gap={3}>
                            <Image src="/cash_icon.svg" />
                            <Text fontSize="lg" fontWeight="600">${availableCash}</Text>
                        </Flex>
                    </Flex>
                    <br />
                    <Text fontSize="xl" fontWeight="600">{t['how_much']}</Text>
                    <CustomBr space={50} />
                    {/* Buy Input Zone */}
                    <Flex justifyContent="space-between" gap="8px">
                        {/* Input type number */}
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
                            <Avatar src="/us-flag.png" boxSize={6} />
                            <Text fontSize="xl" fontWeight="400" color="gray">$</Text>
                        </Flex>
                    </Flex>
                    {isError && <p style={{ color: "red", fontSize: "13px"}}>* {t['insuficient_funds']}</p>}
                    <CustomBr space={20} />
                    {/* What you will get Input Zone */}
                    <Text fontSize="xs" fontWeight="400">{t['you_will_get']}</Text>
                    <CustomBr space={5} />
                    <Flex justifyContent="space-between" gap="8px">
                        {/* Input type number */}
                        <Input 
                            flex={4} 
                            height="50px" 
                            type="number" 
                            id="item-id"
                            name="iem"
                            value={item}
                            onChange={(e) => assetToCash(e)} 
                        />
                        <Flex sx={{
                            flex: "1",
                            padding: "10px",
                            alignItems: "center",
                            gap:"5px",
                            backgroundColor:"#f7f8f9",
                            borderRadius: "8px"
                        }}>
                            <Avatar src={asset.logo} boxSize={7} />
                            <Text fontSize="md" fontWeight="400" color="gray">{asset.symbol_name}</Text>
                        </Flex>
                    </Flex>
                    <CustomBr space={15} />
                    {/* Share dolar value */}
                    <Text textAlign="center" fontSize="sm" fontWeight="400" color={"gray"}>
                        1 {asset.type == "crypto"? t['coin']:t['stock']} {t['of']} {asset.symbol_name} {t['costs']} ${asset.priceInfo.price}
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
                        {t['buy']}
                    </Button>
                </Flex>
            </Flex>
            {/* Confirm buy pop up */}
            <ConfirmBuyPopup
                data={{ name: asset.name, symbol: asset.symbol_name, logo: asset.logo, toPay: cash, quantity: item }}
                isBuy={true}
                show={show}
                isLoadingBuy={isLoadingBuy}
                closePopupHandler={closePopupHandler} 
                confirmBuyHandler={confirmBuyHandler}
            />
            {/* Buy operation confirmed (congrats !) */}
            <ConfirmedBuyPopup 
                isBuy={true}
                show={isSuccessBuy}
                logo={asset.logo}
                symbol_name={asset.symbol_name}
            />
        </> 
    );
}

export default BuyNowPage;