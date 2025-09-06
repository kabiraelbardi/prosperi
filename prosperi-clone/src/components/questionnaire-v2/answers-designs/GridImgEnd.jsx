import { sleep } from "@/utils/utilFunctions";
import { Flex, Grid, Image, Text, VStack } from "@chakra-ui/react";
import { useMemo, useState } from "react";

function GridImgEnd(props) {

    const  { data, gender } = props;

    // controlling the state of the clicked element
    const [isClicked, setIsClicked] = useState(null);

    const image = data.possibleAnswers[0].imageUrl;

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
                rowGap={4}
                columnGap={4}
            >
                {data.possibleAnswers.map((item, key) => (
                    <VStack 
                        key={key} 
                        backgroundColor={isClicked == key? "#2F4858" : "rgb(245 245 245)"}
                        color={isClicked == key? "white" : "black"}
                        borderRadius="8px" 
                        padding="20px 20px"
                        cursor="pointer"
                        onClick={() => onClickHandler(key)}
                    >
                        <Text fontSize="md" fontWeight="700" textAlign="center">
                            {item.text}
                        </Text>
                    </VStack>
                ))}
            </Grid>
            { image!="" && <Image src={image.replace("$", gender)} height="300px" /> }
        </Flex>
    );
}

export default GridImgEnd;