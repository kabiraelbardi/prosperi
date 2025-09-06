import { Avatar, Box, Flex, Text } from "@chakra-ui/react";

function ChatMessage() {
    return (
        <>
        <Flex gap={2} justifyContent="start" >
            <Avatar boxSize={7} />
            <Box backgroundColor="#f5f7f9" padding="10px 15px" borderRadius="8px 20px 20px 20px" width="80%">
                <Text fontSize="sm" color="gray.900">
                    Hi, Investor Academytwo2! 
                    Welcome to Investor Academy! We are a team of professionals dedicated to a single mission: make investing available to everyone! We will provide you with an understanding of the investment world and the tools needed to start investing.
                    On our learning platform, you can:
                    1. Learn the basics of investing in our Course (the house icon on the menu below). You can learn about the following topics in our Course: Stocks, Cryptocurrency, Brockers, Investing Strategies, Portfolio Management, Stock Market, and Alternative Investments. You will need to successfully pass all the quizzes in one level to access learning materials in the next level. The program was created this way so students could gain quality knowledge.
                    2. Access chat with mentors who will help you every step of the way. Do not hesitate to ask questions about investing you are interested in.
                    3. Practice investing in stocks and cryptocurrency on our Simulator. A Simulator is a place where you can practice investing/trading with virtual money. You can buy or sell stocks and cryptocurrency and see how it affects your portfolio. It was designed to help you gain experience and be prepared to invest on real platforms.
                    You can find answers to the most popular questions about investments below or type your own question and our experienced mentors will help you out!
                </Text>
            </Box>
        </Flex>
        <br />
        <Flex gap={2} justifyContent="end">
            <Box color="white" backgroundColor="#2F4858" padding="10px 15px" borderRadius="20px 3px 8px 20px" maxW="80%">
                <Text fontSize="sm">
                   Select the topic
                </Text>
            </Box>
        </Flex>
        </>
    );
}

export default ChatMessage;