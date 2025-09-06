import { useTranslation } from "@/context/Translation";
import { NavigationHook } from "@/hooks/NavigationHook";
import { sticky } from "@/utils/sharedCss";
import { Flex, Text, Icon } from "@chakra-ui/react";
import { FiSettings } from "react-icons/fi";

function ProfileHeader() {

    // accessing translation data
    const { t } = useTranslation();
    
    const { navigateToURL } = NavigationHook();

    return (
        <Flex 
            justifyContent="space-between" 
            alignItems="center"
            sx={{ padding: "15px", paddingRight: "30px", borderBottom: "2px solid #e0e4e9", backgroundColor: "#FFF", ...sticky}}
        >
            <div></div>
            <Text fontSize="xl" fontWeight="600">{t['profile']}</Text>
            <Icon as={FiSettings} boxSize={5} onClick={() => navigateToURL("/profile/settings")} sx={{ cursor: "pointer" }}/>
        </Flex>
    );
}

export default ProfileHeader;