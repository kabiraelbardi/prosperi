import { sleep } from "@/utils/utilFunctions";
import { Button, Flex, Image, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";

function MultiSelect(props) {

    const  { data, gender } = props;

    // controlling the state of the clicked element
    const [isClicked, setIsClicked] = useState(Array(data.possibleAnswers.length).fill(false));
    const [selectedAnswers, setSelectedAnswers] = useState([]);

    // changing the state on Click
    function onClickHandler(key) {
        const clicks = [...isClicked]
        // checking if it's the first click on the element
        if(isClicked[key] == false) {
            clicks[key] = true;
            setIsClicked(clicks);
            // pushing anew answer to the array
            selectedAnswers.push(key);
        } else {
            clicks[key] = false;
            setIsClicked(clicks);
            // removing an old answer from the array
            const index = selectedAnswers.indexOf(key);
            // we only splice array when item is found
            if (index > -1) { 
                selectedAnswers.splice(index, 1);
            }
        }
    }

    // submiting answers to the parent element
    async function submitAnswers() {
        await sleep(500);  
        props.nextStepHandler(selectedAnswers);
        setIsClicked(Array(data.possibleAnswers.length).fill(false));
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
            <Flex
                direction="row"
                flexWrap="wrap"
                gap={3}
                justifyContent="center"
                width="70%"
                marginBottom="100px"
            >
                {data.possibleAnswers.map((item, key) => (
                    <Flex 
                        key={key} 
                        backgroundColor={isClicked[key]? "#2F4858" : "rgb(245 245 245)"}
                        color={isClicked[key]? "white" : "black"}
                        borderRadius="30px"
                        padding="15px 20px"
                        cursor="pointer"
                        alignItems="center"
                        justifyContent="space-between"
                        gap={2}
                        onClick={() => onClickHandler(key)}
                    >
                        {   item.imageUrl!="" && 
                            <Image src={item.imageUrl.includes("$")? item.imageUrl.replace("$", gender): item.imageUrl } width="28px" />
                        }
                        <Text fontSize="md" fontWeight="700">
                            {item.text}
                        </Text>
                    </Flex>
                ))}
            </Flex>
            <Button
                position="fixed"
                bottom="10px"
                width="300px" 
                height="60px" 
                backgroundColor="#2F4858" 
                colorScheme="none"
                onClick={submitAnswers}
            >
                CONTINUE
            </Button>
        </Flex>
    );
}

export default MultiSelect;