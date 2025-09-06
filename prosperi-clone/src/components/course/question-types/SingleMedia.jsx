import CustomBr from "@/components/shared/CustomBr";
import { cardDesign, cardDesignSelected } from "@/utils/sharedCss";
import { Box, Card, Grid, HStack, Icon, Image, Text } from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import { TiDeleteOutline } from "react-icons/ti";

function SingleMedia(props) {

    const { data, previousMistake } = props;
    
    const [selectedChoice, setSelectedChoice] = useState(null);

    const choices = useMemo(() => data.choices);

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
            <Grid flex={1} templateColumns='repeat(2, 1fr)' gap={2}>
                {choices.map((e, k) => (
                    <Box key={k} 
                        sx={!(selectedChoice == k)? cardDesign: cardDesignSelected} 
                        onClick={() => selectChoiceHandler(e.text, k)} 
                        display="flex" 
                        flexDirection="column" 
                        justifyContent="center" 
                        alignItems="center" 
                        gap="4"
                    >
                        <Image src={e.image} />
                        <Text fontSize="lg" fontWeight="500">{e.text}</Text>
                    </Box>
                ))}
            </Grid>
        </Card>
    );
}

export default SingleMedia;