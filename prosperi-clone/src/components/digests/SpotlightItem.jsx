import { Card, HStack, Image, Text, VStack, Icon, Flex, Link } from "@chakra-ui/react";
import { BiTimeFive } from "react-icons/bi";

function SpotlightItem(props) {

    // destructuring component props
    const { title, description, url, image, publishedAt, source } = props.data;

    return (
        <Card padding="10px" border="1px solid #ddd" boxShadow="none">
            <Link target="_blank" href={url} _hover={{textDecoration: "none"}}>
                <Flex gap={4} height={"100px"}>
                    <Image src={image? image: "/breaking-news.png"} width="90px" borderRadius="8px" objectFit="cover"/>
                    <Flex direction="column" gap={2} justifyContent="space-between">
                        <Text fontWeight="600" fontSize="md" >{title.slice(0, 30)} ...</Text>
                        <Flex justifyContent="space-between">
                            <HStack>
                                <Icon as={BiTimeFive} />
                                <Text fontSize="12px">{publishedAt.split("T")[0]}</Text>
                            </HStack>
                            <Text fontSize="12px">{source.name.slice(0, 15)}</Text>
                        </Flex>
                    </Flex>
                </Flex>
            </Link>
        </Card>
    );
}

export default SpotlightItem;