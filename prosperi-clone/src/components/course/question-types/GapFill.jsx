import CustomBr from "@/components/shared/CustomBr";
import HiddenSpace from "@/components/shared/HiddenSpace";
import { cardDesign } from "@/utils/sharedCss";
import { Box, Card, Flex, Text, HStack, Icon } from "@chakra-ui/react";
import { useEffect } from "react";
import { useMemo, useState } from "react";
import { TiDeleteOutline } from "react-icons/ti";


function GapFill(props) {

    const { data, previousMistake } = props;

    // choices to show
    const choices = useMemo(() => data.choices);
    // list that contains the separated words
    const [list, setList] = useState([]);
    // tracking selections when user fill the gap
    const [selections, setSelections] = useState(Array(3).fill(""));


    // finding the spaces to fill
    useEffect(() => {
        // preprocessing empty spaces
        // example: A piece of <label>0</label> in a company is <label>1</label>.
        const regex = new RegExp("<label>.</label>", "g");
        const list = data.text.replaceAll(regex, "//").split("//");
        // removing the last case if it's a full stop
        if(list[list.length-1] == '.') list.pop();
        // returning the list
        setList(list);
    }, [])

    useEffect(()=> {

    }, [selections])

    function selectChoiceHandler(choosenAnswer, index) {
        console.log("trigered");
        for(let i=0; i<list.length; i++) {
            if(selections[i] == "") {
                console.log("found one at :", i);
                setSelections(p => {
                    const tab = p;
                    tab[i] = choosenAnswer;
                    return tab;
                })
                break;
            }
        }
    }


    console.log(selections);

    return (
        // {/* Card Content */}
        <Card padding="20px" borderRadius="15px">
            { previousMistake && <>
                <HStack backgroundColor="#d9cfff" width="185px" padding="0px 5px" borderRadius="8px">
                    <Icon as={TiDeleteOutline} color="#2F4858" boxSize={5}/>
                    <Text fontWeight="600" color="#2F4858">PREVIOUS MISTAKE</Text>
                </HStack>
                <CustomBr/>
            </>}
            <Text fontSize="xl" fontWeight="600">Complete the sentence</Text>
            <br />
            <Box flex={1}>
                {list.map((item, key) => (
                    <HiddenSpace key={key} value={selections[key]} textBefore={item}/>
                ))}
            </Box>
            {/* List of choices */}
            <Flex justifyContent="center" gap={4} wrap="wrap">
                {choices.map((e, k) => (
                    <Box key={k} sx={cardDesign} onClick={() => selectChoiceHandler(e.text, k)}>
                        {e.text}
                    </Box>
                ))}
            </Flex>
        </Card>
    );
}

export default GapFill;