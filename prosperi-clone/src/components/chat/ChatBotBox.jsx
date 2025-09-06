import { Avatar, Box, Flex, HStack, Icon, Image, Text } from "@chakra-ui/react";
import styles from "./ChatBotBox.module.css";
import ChatMessage from "./ChatMessage";
import { RxCross2 } from "react-icons/rx";

function ChatBotBox() {
    return (
        <Flex className={styles.container} direction="column">
            <Flex 
                className={styles.sectionOne}
                flex={1}
                direction="column"
            >
                <Flex justifyContent="end">
                    {/* Exit Icon */}
                    <Icon as={RxCross2} boxSize={6} color="#FFF" cursor="pointer"/>
                </Flex>
                <Text fontSize="lg" fontWeight="500" color="white">
                    Chat with mentor
                </Text>
            </Flex>
            <Flex
                flex={6}
                justifyContent="start"
                direction="column"
                padding="10px 15px"
                backgroundColor="#f5f7f9"
            >
                <HStack 
                    marginTop="-30px" 
                    padding="10px" 
                    border="1px solid #eee" 
                    borderRadius="5px 5px 0px 0px" 
                    backgroundColor="white" 
                    borderBottom="none"
                >
                    <Avatar boxSize={8} />
                    <Text fontSize="md" fontWeight="500">
                        Chat with your coach
                    </Text>
                </HStack>
                <Box 
                    flex={1} 
                    border="1px solid #eee" 
                    backgroundColor="white" 
                    padding="10px 6px"
                    overflowY="scroll"
                    maxH={"sm"}
                >
                    <ChatMessage/>
                </Box>
            </Flex>
            <Flex 
                flex={1} 
                border="1px solid #eee" 
                borderRadius="5px 5px 0px 0px" 
                backgroundColor="white" 
                borderBottom="none"
            >
                <Box
                    border="1px solid #2F4858"
                    borderRadius="8px"
                    margin="15px"
                    padding="5px 15px"
                    _hover={{ backgroundColor: "#2F4858", color: "white", cursor: "pointer"}}
                >
                    <Text>Select the topic</Text>
                </Box>
            </Flex>
        </Flex>
    );
}

export default ChatBotBox;