import { sleep } from "@/utils/utilFunctions";
import { Flex, Grid, Image, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";

function GridTwoOne(props) {

    const  { data, gender } = props;

    // controlling the state of the clicked element
    const [isClicked, setIsClicked] = useState(null);

    async function onClickHandler(key) {
        setIsClicked(key);
        await sleep(500);  
        props.nextStepHandler(key);
        setIsClicked(null);
    }

    return (
        <Flex  
            className="animate__animated animate__fadeIn"
            backgroundColor="#FFF"
            direction="column" 
            gap="5"
            justifyContent="center"
            alignItems="center"
            marginTop="20px"
        >
            <VStack spacing="2">
                <Text fontSize="2xl" fontWeight="700" width="sm" textAlign="center">
                    {data.question}
                </Text>
                <Text fontSize="sm" fontWeight="600" textAlign="center" color="gray">
                    {data.subQuestion}
                </Text>
            </VStack>
            <Grid 
                templateColumns='repeat(2, 2fr)'
                columnGap={4}
                width="80%"
            >
                <VStack
                    backgroundColor={isClicked == 0? "#2F4858" : "rgb(245 245 245)"}
                    color={isClicked == 0? "white" : "black"}
                    borderRadius="8px" 
                    padding="30px"
                    cursor="pointer"
                    onClick={() => onClickHandler(0)}
                >
                    <Image src={data.possibleAnswers[0].imageUrl.replace("$", gender)} height="80px" />
                    <Text fontSize="md" fontWeight="700">
                        {data.possibleAnswers[0].text}
                    </Text>
                </VStack>
                <VStack
                    backgroundColor={isClicked == 1? "#2F4858" : "rgb(245 245 245)"}
                    color={isClicked == 1? "white" : "black"}
                    borderRadius="8px" 
                    padding="30px"
                    cursor="pointer"
                    onClick={() => onClickHandler(1)}
                >
                    <Image src={data.possibleAnswers[1].imageUrl.replace("$", gender)} height="80px" />
                    <Text fontSize="md" fontWeight="700">
                        {data.possibleAnswers[1].text}
                    </Text>
                </VStack>
            </Grid>
            <Flex
                backgroundColor={isClicked == 2? "#2F4858" : "rgb(245 245 245)"}
                color={isClicked == 2? "white" : "black"}
                borderRadius="8px" 
                padding="20px"
                width="80%"
                alignItems="center"
                justifyContent="space-between"
                cursor="pointer"
                onClick={() => onClickHandler(2)}
            >
                <Text fontSize="md" fontWeight="700">
                    {data.possibleAnswers[2].text}
                </Text>
                <Image src={data.possibleAnswers[2].imageUrl.replace("$", gender)} height="60px" />
            </Flex>

        </Flex>
    );
}

export default GridTwoOne;