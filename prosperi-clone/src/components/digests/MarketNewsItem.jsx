import { Card, HStack, Image, Text, VStack, Icon, Flex, Container } from "@chakra-ui/react";
import { BiTimeFive } from "react-icons/bi";

function MarketNewsItem(props) {
    
    // destructuring component props
    const { title, description, url, image, publishedAt, source } = props.data;
    

    return (
        <Card border="1px solid #ddd" boxShadow="none" minW="sm">
            <Image 
                src={image? image: "/breaking-news.png"} 
                height="120px" 
                width="full"
                borderRadius="5px 5px 0px 0px"
                objectFit="cover"
            />
            <Container height="100%" display="flex" flexDirection="column" gap={3} justifyContent="space-between" paddingBottom="10px" paddingTop="10px">
                <Text fontWeight="600" fontSize="md" maxW="350">{title.slice(0, 30)} ...</Text>
                <Flex justifyContent="space-between">
                    <HStack>
                        <Icon as={BiTimeFive} />
                        <Text fontSize="12px">{publishedAt.split("T")[0]}</Text>
                    </HStack>
                    <Text fontSize="12px">{source.name}</Text>
                </Flex>
            </Container>
        </Card>
    );
}

export default MarketNewsItem;