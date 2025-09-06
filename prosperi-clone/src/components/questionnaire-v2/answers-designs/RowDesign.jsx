import { sleep } from "@/utils/utilFunctions";
import { Flex, Grid, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";

function RowDesign(props) {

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
            marginBottom="50px"
        >
            <VStack spacing="2">
                <Text fontSize="2xl" fontWeight="700" width="90%" textAlign="center">
                    {data.question}
                </Text>
                <Text fontSize="md" fontWeight="600" textAlign="center" width="90%">
                    {data.subQuestion}
                </Text>
            </VStack>
            <Flex
                direction="column"
                rowGap={4}
                width="80%"
            >
                {data.possibleAnswers.map((item, key) => (
                    <Flex 
                        key={key} 
                        backgroundColor={isClicked == key? "#2F4858" : "rgb(245 245 245)"}
                        color={isClicked == key? "white" : "black"}
                        borderRadius="8px" 
                        padding={item.imageUrl==""? "30px 20px": "10px 20px"}
                        cursor="pointer"
                        alignItems="center"
                        justifyContent="space-between"
                        onClick={() => onClickHandler(key)}
                    >
                        <Text fontSize="md" fontWeight="700">
                            {item.text}
                        </Text>
                        {   item.imageUrl!="" && 
                            <Image src={item.imageUrl.includes("$")? item.imageUrl.replace("$", gender): item.imageUrl } width="100px" />
                        }
                    </Flex>
                ))}
            </Flex>
        </Flex>
    );
}

export default RowDesign;