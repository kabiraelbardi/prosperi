import CustomBr from "@/components/shared/CustomBr";
import { cardDesign, cardDesignSelected } from "@/utils/sharedCss";
import { Card, Flex, Grid, Radio as Radioo, RadioGroup, Text, HStack, Icon } from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import { TiDeleteOutline } from "react-icons/ti";

function Radio(props) {

    const { data, previousMistake } = props;
    
    const [selectedChoice, setSelectedChoice] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [value, setValue] = useState(null);

    const choices = useMemo(() => data.choices)

    // make sure selected choice go back to null
    // and rerender the component!
    useEffect(()=> {
        setSelectedChoice(null);
    }, [data])

    function selectChoiceHandler(answerText, index) {
        // edit design of selected element
        // to make it appears selected
        setSelectedChoice(index);
        // sending event to the parent that a choice has been selected
        props.singleMediaSelected(answerText);
    }
    
    return (
        <Card flex={1} padding="20px" borderRadius="15px">
            { previousMistake && <>
                <HStack backgroundColor="#d9cfff" width="185px" padding="0px 5px" borderRadius="8px">
                    <Icon as={TiDeleteOutline} color="#2F4858" boxSize={5}/>
                    <Text fontWeight="600" color="#2F4858">PREVIOUS MISTAKE</Text>
                </HStack>
                <CustomBr/>
            </>}
            <Text fontSize="xl" fontWeight="600">{data.text}</Text>
            <br />
            <Grid templateColumns='repeat(1, 1fr)'>
                <RadioGroup onChange={setValue} value={value}>
                    {choices.map((e, k) => (
                        <label>
                            <Flex key={k} 
                                sx={!(selectedChoice == k)? cardDesign: cardDesignSelected} 
                                display="flex" 
                                justifyContent="space-between" 
                                alignItems="center"
                                marginBottom="10px"
                            >
                                <Text fontSize="lg" fontWeight="400">{e.text}</Text>
                                <Radioo value={e.text} onChange={() => selectChoiceHandler(e.text, k)} ></Radioo>
                            </Flex>
                        </label>
                        
                    ))}
                </RadioGroup>
            </Grid>
        </Card>
    );
}

export default Radio;