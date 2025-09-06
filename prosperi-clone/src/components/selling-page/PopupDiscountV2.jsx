import {
    Flex,
    Image,
    Button,
    Container,
    Text
  } from '@chakra-ui/react'
import { useRouter } from 'next/router';
import CustomBr from '../shared/CustomBr';
import { useTranslation } from '@/context/Translation';

function PopupDiscountV2({show}) {

    const router = useRouter();
    const { t } = useTranslation();

    function redirectToLandingPage() {
        router.replace("/selling-page/discount");
    }

    return (
        show &&
        <Container
            className="animate__animated animate__slideInUp animate__faster"
            padding="40px"
            display="flex"
            flexDirection="column" 
            alignItems="start" 
            position="fixed"
            zIndex="10000"
            border={"1px solid #ddd"}
            borderRadius="20px 20px 0px 0px"
            bottom="0px"
            backgroundColor="#FFF"
        >
            <Flex direction="column" gap={3} justifyContent="center" alignItems="center" textAlign="center">
                <Image src="/discount_75.webp" width="175px" height="205px" />
                <CustomBr/>
                <Text fontSize="32px" fontWeight="700">{t['special_offer']}</Text>
                <Text fontSize="md">
                    {t['offer_msg']}
                </Text>
            </Flex>
            <br />
            <Button
                size="lg" width="full" height="65px" fontSize="22px" colorScheme="none" backgroundColor="#2F4858" onClick={redirectToLandingPage}>
                {t['get75discount']}
            </Button>
        </Container>
    );
}

export default PopupDiscountV2;