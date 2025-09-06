import { useTranslation } from "@/context/Translation";
import { cardDesign } from "@/utils/sharedCss";
import { Avatar, AvatarBadge, Box, Button, CircularProgress, Flex, Image, Text } from "@chakra-ui/react";
import { use, useEffect } from "react";
import { Fragment, useState } from "react";

function ChatWithCoachItem() {

    // accessing translation data
    const { t } = useTranslation();

    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const script = document.getElementById("chat");
        // if found
        if(!script) {
            // loading Fresh Chat Iframe on page load
            setIsLoading(true);
            setTimeout(() => {
                // show element
                const script = document.createElement("script");
                script.src = "//fw-cdn.com/5054031/3187771.js";
                script.id = "chat"
                script.chat = true;
                document.body.appendChild(script);
                // fresh chat config
                window.fcWidgetMessengerConfig = {
                    open: true,
                    config: {
                        headerProperty:{
                            hideChatButton: true,
                        }
                    }
                }
                setIsLoading(false);
            }, 1000);
        }
    }, []);

    function startConversation() {
        window.fcWidget.open();
    }

    return (
        <Fragment>
            <Box sx={cardDesign} display="flex" flexDirection="column" gap={3} margin="20px">
                <Text fontSize="xl" fontWeight="600">{t['chat_with_coach']}</Text>
                <Flex alignItems="center" gap={4}>
                    <Avatar src="https://bit.ly/sage-adebayo">
                        <AvatarBadge boxSize='1.25em' bg='green.500' />
                    </Avatar>
                    <Text fontSize="md">{t['chat_with_mentor']}</Text>
                </Flex>
                <Button 
                    size="lg" 
                    minW="full" 
                    backgroundColor="#2F4858" 
                    colorScheme='none' 
                    marginTop="20px" 
                    marginBottom="10px" 
                    isDisabled={isLoading}
                    onClick={startConversation}
                >
                    <Text color="#FFF" fontWeight="600">
                        { isLoading? 
                            <>
                                <CircularProgress color="green" isIndeterminate size={5} /> 
                                {t['jws']}
                            </>
                            :
                            t['start_conversation'] }
                    </Text>
                </Button>
            </Box>
        </Fragment>
        
    );
}

export default ChatWithCoachItem;