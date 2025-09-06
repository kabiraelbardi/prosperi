import { sleep } from "@/utils/utilFunctions";
import { Flex, Grid, Image, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";

function GridDesignEmoji(props) {

    const  { data, gender } = props;

    // controlling the state of the clicked element
    const [isClicked, setIsClicked] = useState(null);

    // changing the state on Click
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
                <Text fontSize="2xl" fontWeight="700" width="70%" textAlign="center">
                    {data.question}
                </Text>
                <Text fontSize="sm" fontWeight="600" textAlign="center" color="gray">
                    {data.subQuestion}
                </Text>
            </VStack>
            <Grid 
                templateColumns='repeat(2, 1fr)' 
                rowGap={2}
                columnGap={2}
                padding="20px"
            >
                {data.possibleAnswers.map((item, key) => (
                    <VStack 
                        key={key} 
                        backgroundColor={isClicked == key? "#2F4858" : "rgb(245 245 245)"}
                        color={isClicked == key? "white" : "black"}
                        borderRadius="8px" 
                        padding="20px"
                        cursor="pointer"
                        width="100%"
                        onClick={() => onClickHandler(key)}
                    >
                        { item.imageUrl!="" && <Image src={item.imageUrl.replace("$", gender)} height="80px" /> }
                        <Text fontSize="15px" fontWeight="700" textAlign="center">
                            {item.text}
                        </Text>
                    </VStack>
                ))}
            </Grid>
        </Flex>
    );
}

export default GridDesignEmoji;