import { Flex, Text, Icon } from "@chakra-ui/react";
import { ChevronLeftIcon } from "@chakra-ui/icons";
import { RxCross2 } from "react-icons/rx";
import { sticky } from "@/utils/sharedCss";
import { NavigationHook } from "@/hooks/NavigationHook";

function SettingHeader({title, goBackTolink, crossIcon}) {


    const { navigateToURL } = NavigationHook();
    
    return (
        <Flex 
            justifyContent="space-between"
            alignItems="center"
            sx={{ padding: "20px", paddingRight: "30px", borderBottom: "1px solid #e0e4e9", backgroundColor: "#FFF", ...sticky}}
        >
            <Icon as={crossIcon? RxCross2: ChevronLeftIcon} boxSize={7} onClick={() => navigateToURL(goBackTolink)} sx={{ cursor: "pointer" }}/>
            <Text fontSize="lg" fontWeight="600">{title}</Text>
            <div></div>
        </Flex>
    );
}

export default SettingHeader;