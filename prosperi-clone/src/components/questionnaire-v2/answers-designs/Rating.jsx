import { sleep } from "@/utils/utilFunctions";
import { Flex, Grid, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";

function Rating(props) {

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
            marginBottom="50px"
        >
            <VStack spacing="2">
                <Text fontSize="2xl" fontWeight="700" width="70%" textAlign="center">
                    {data.question}
                </Text>
                <Text fontSize="sm" fontWeight="600" textAlign="center" color="gray">
                    {data.subQuestion}
                </Text>
            </VStack>
            <Flex
                direction="column"
                gap={5}
                width="90%"
            >
                <Flex gap={2}>
                    {data.possibleAnswers.map((item, key) => (
                        <Flex 
                            key={key} 
                            backgroundColor={isClicked == key? "#2F4858" : "rgb(245 245 245)"}
                            borderRadius="8px" 
                            padding="10px"
                            cursor="pointer"
                            alignItems="center"
                            justifyContent="space-between"
                            gap={51}
                            onClick={() => onClickHandler(key)}
                        >
                            {   item.imageUrl!="" && 
                                <Image src={item.imageUrl} width="100%" />
                            }
                        </Flex>
                    ))}
                </Flex>
                <Flex justifyContent="space-between">
                    <Text fontSize="sm" fontWeight="600" textAlign="center" color="gray">
                        {data.leftText}
                    </Text>
                    <Text fontSize="sm" fontWeight="600" textAlign="center" color="gray">
                        {data.rightText}
                    </Text>
                </Flex>
            </Flex>
        </Flex>
    );
}

export default Rating;