import CustomBr from "@/components/shared/CustomBr";
import { Card, Image, Text, HStack, Icon } from "@chakra-ui/react";
import { TiDeleteOutline } from "react-icons/ti";

function TrueFalse(props) {

    const { data, previousMistake } = props;

    return (
        <Card flex={1} padding="20px" display="flex" flexDirection="column" gap={8} alignItems="center" justifyContent="center" borderRadius="15px">
            { previousMistake && <>
                <HStack backgroundColor="#d9cfff" width="185px" padding="0px 5px" borderRadius="8px">
                    <Icon as={TiDeleteOutline} color="#2F4858" boxSize={5}/>
                    <Text fontWeight="600" color="#2F4858">PREVIOUS MISTAKE</Text>
                </HStack>
                <CustomBr/>
            </>}
            <Text fontSize="xl" fontWeight="600">{data.text}</Text>
            <Image
                src={data.image}
                width="200px"
            />
        </Card>
    );
}

export default TrueFalse;