import CustomBr from "@/components/shared/CustomBr";
import { Avatar, Box, Button, Container, Flex, Icon, Text, Image } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { IoIosArrowBack } from "react-icons/io";
import AssetLineChart from "./AssetLineChart";
import { useTranslation } from "@/context/Translation";


function BuyOneAsset(props) {


    const { id, symbol_name, name, description, logo, price, priceInfo } = props.data;

    const router = useRouter();
    const { t } = useTranslation();

    function BuyAssetHandler() {
        router.push(`/simulator/buy-assets/${id}/buy`);
    }


    return (
        <>
        {/* Header */}
        <Box 
            backgroundColor="#fff" 
            display="flex" 
            justifyContent="space-between" 
            alignItems="center"
            padding="20px"
            borderBottom="1px solid #ddd"
        >
            <Icon as={IoIosArrowBack} boxSize={6} onClick={() => router.push("/simulator")} cursor="pointer"/>
            <Text fontSize="lg" fontWeight="500">
                {name}
            </Text>
            <div></div>
        </Box>
        {/* Page content */}
        <Container maxW="lg" display="flex" flexDirection="column" padding="20px" backgroundColor="#fff">
            <Flex gap={4} alignItems="center">
                <Avatar src={logo} />
                <Flex direction="column">
                    <Text fontSize="xl" fontWeight="600">{name}</Text>
                    <Text>{symbol_name}</Text>
                </Flex>
            </Flex>
            <CustomBr/>
            <Flex gap={3} alignItems="center" marginBottom="20px">
                <Text fontSize="3xl" fontWeight="600">$ {priceInfo.price}</Text>
                <Text color="gray">{t['per_one_unit']}</Text>
            </Flex>

            {/* Line Chart */}
            <AssetLineChart data={priceInfo.history} />
            <br />


            {/* Description of stock */}
            <Flex direction="column" gap={2}>
                <Text fontSize="lg" fontWeight="700">{t['about']} {name}</Text>
                <Text color="gray" fontSize="14px">
                    {description}
                </Text>
            </Flex>
            <br />
            <Button
                position="sticky"
                zIndex="1000"
                bottom="5"
                top="0"
                color="white"
                backgroundColor="#2F4858"
                colorScheme="none"
                height="3rem"
                filter="drop-shadow(16px 16px 20px)"
                onClick={BuyAssetHandler}
            >
                {t['buy']}
            </Button>
        </Container>
        </>
    );
}

export default BuyOneAsset;