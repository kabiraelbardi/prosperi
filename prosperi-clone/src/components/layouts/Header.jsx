import { Flex, Image, Text, HStack, Link, Icon } from "@chakra-ui/react";
import GetMoreCashPopOver from "../shared/GetMoreCashPopOver";
import { useState } from "react";
import CurrentStreak from "../shared/CurrentStreak";
import { sticky } from "@/utils/sharedCss";
import NextLink from 'next/link';
import { useUserProgress } from "@/context/UserProgress";
import { MdOutlineArrowBackIosNew } from "react-icons/md";

function Header({hideCash, hideStreak, hideBorderBottom, hideLogo}) {

    const [isOpenCash, setIsOpenCash] = useState(false);
    const [isOpenStreak, setIsOpenStreak] = useState(false);

    // Getting state current cash value
    const { availableCash, currentStreak } = useUserProgress();

    // toogle open and close state management
    const openCashHandler = () => setIsOpenCash(p => !p);
    const openStreakHandler = () => setIsOpenStreak(p => !p);

    return (
        <>
        <Flex 
            justifyContent="space-between"
            alignItems="center"
            sx={{ padding: "15px", borderBottom: !hideBorderBottom? "1px solid #e0e4e9": "", backgroundColor: "#FFF", ...sticky}}
        >
            <Link as={NextLink} href="/simulator">
                {hideLogo? <Icon boxSize={5} as={MdOutlineArrowBackIosNew} />: <Image src="/brand/investor-academy-icon.svg" width="30px" height="30px" />}
            </Link>
            <HStack gap="30px">
                
            {   !hideCash &&
                <HStack onClick={openCashHandler}>
                    <Image src="/cash_icon.svg" width="24px" height="24px" />
                    <Text fontSize="lg" fontWeight="600">${availableCash}</Text>
                </HStack>
            }
            {   !hideStreak &&
                <HStack onClick={openStreakHandler}>
                    <Image src="/fire_icon.svg" width="24px" height="24px" />
                    <Text fontSize="lg" fontWeight="600">{currentStreak}</Text>
                </HStack>
            }
            </HStack>
        </Flex>
        <GetMoreCashPopOver availableCash={availableCash} show={isOpenCash} setShow={setIsOpenCash} />
        <CurrentStreak show={isOpenStreak} />
        </>
    );
}

export default Header;