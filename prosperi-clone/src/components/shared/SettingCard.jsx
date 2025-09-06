import { Box, Flex, Text, Icon } from "@chakra-ui/react";
import { ChevronRightIcon } from "@chakra-ui/icons";
import { cardDesign } from "@/utils/sharedCss";
import { useRouter } from "next/router";

function SettingCard(props) {

    const router = useRouter();

    function gotoUrlHandler() {
        // ignore click for components
        // that use this component
        // but without the need of a click redirect action
        if(!props.ignoreClick) {
            router.push(props.url);
        }
    }

    return (
        <Box  
            border="1px solid #ddd"
            backgroundColor="#fff"
            padding="13px"
            borderBottom={!props.lastBorder && "none"} 
            borderTopRadius={props.firstBorderRadius && "5px"}
            borderBottomRadius={props.lastBorder && "5px"}
            display="flex" 
            justifyContent="space-between" 
            alignItems="center"
            cursor="pointer" 
            onClick={gotoUrlHandler}
        >
            <Flex alignItems="center" gap={3}>
                <Icon as={props.icon} boxSize={5} color={props.color? props.color: ""} />
                <Text fontSize="lg" fontWeight="500" color={props.color? props.color: ""}>
                    {props.text}
                </Text>
            </Flex>
            {!props.hideRightIcon && <Icon as={ChevronRightIcon} boxSize={8} />}
        </Box>
    );
}

export default SettingCard;