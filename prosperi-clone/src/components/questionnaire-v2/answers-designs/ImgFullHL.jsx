import { sleep } from "@/utils/utilFunctions";
import { Flex, Grid, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { useMemo, useState } from "react";

function ImgFullHL(props) {

    const  { data, gender } = props;

    // controlling the state of the clicked element
    const [isClicked, setIsClicked] = useState(null);

    const image = data.possibleAnswers[0].imageUrl;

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
                <Text fontSize="xl" fontWeight="700" maxW="60%" textAlign="center">
                    {data.question}
                </Text>
                <Text fontSize="sm" fontWeight="600" textAlign="center" color="gray">
                    {data.subQuestion}
                </Text>
            </VStack>
            <Flex justifyContent="space-around" alignItems="center" padding="10px">
                {   image!="" && 
                    <Image src={image.includes("$")? image.replace("$", gender): image } width="40%" />
                }
                <Flex
                    direction="column"
                    rowGap={4}
                >
                    {data.possibleAnswers.map((item, key) => (
                        <Flex 
                            key={key} 
                            backgroundColor={isClicked == key? "#2F4858" : "rgb(245 245 245)"}
                            color={isClicked == key? "white" : "black"}
                            borderRadius="8px" 
                            padding="20px"
                            cursor="pointer"
                            alignItems="center"
                            justifyContent="center"
                            gap={51}
                            onClick={() => onClickHandler(key)}
                        >
                            <Text fontSize="md" fontWeight="700">
                                {item.text}
                            </Text>
                            
                        </Flex>
                    ))}
                </Flex>
            </Flex>
            
        </Flex>
    );
}

export default ImgFullHL;