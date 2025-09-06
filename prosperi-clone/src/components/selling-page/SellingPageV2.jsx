import { Box, Button, Card, Center, Container, Divider, Flex, HStack, Heading, Icon, Image, Link, Text, VStack, useDisclosure } from "@chakra-ui/react";
import styles from "./SellingPage.module.css";
import Countdown from 'react-countdown';
import { BsFillCheckCircleFill } from "react-icons/bs";
import { AiFillStar } from "react-icons/ai";
import { renderer } from "./SellingPage";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import "swiper/css/pagination";
import "swiper/css/free-mode";
import "swiper/css/zoom";
// import required modules
import { FreeMode, Pagination, Zoom } from "swiper";
import PopupDiscountV2 from "./PopupDiscountV2";
import { useState } from "react";
import { useTranslation } from "@/context/Translation";
import { useRouter } from "next/router";

// Renderer callback with condition
export const renderer2 = ({ hours, minutes, seconds, completed }) => {
    // Render a countdown
    return (
    <Flex direction="column">
        <Flex justifyContent="space-around" fontWeight="600" fontSize="2xl">
            <Text>{minutes<10 && "0"}{minutes}</Text>
            <Text>:</Text>
            <Text>{seconds<10 && "0"}{seconds}</Text>
        </Flex>
    </Flex>
    );
};

function SellingPageV2({gender}) {

    // translation
    const { t } = useTranslation();
    const router = useRouter();
    const [discount, setDiscount] = useState(true);

    function countdownCompleted() {
        setDiscount(false);
    }


    return (
        <>
        <Container padding="15px 15px" maxW="450px" marginBottom="50px">
            <Box display="flex" justifyContent="space-between" padding="10px 20px 10px 20px" backgroundColor="#fff" alignItems="center"
                sx={{
                    position: "sticky",
                    zIndex: "1000",
                    top: "0px"
                }}
            >
                {/* Timer */}
                <Countdown date={Date.now() + 600000} renderer={renderer} onComplete={countdownCompleted} />
                
                {/* Button TRY NOW */}
                <Button
                    onClick={()=> document.getElementById("try-now").scrollIntoView({behavior: "smooth"})}
                    className={styles.btnAnimate}
                    size="lg" width="150px" fontSize="18px" colorScheme="none" backgroundColor="#2F4858">
                    {t['try_now']}
                </Button>
            </Box>
            <br />
            <Flex
                direction="column"
                border="1px solid #e5e7eb"
                borderRadius="5px"
                backgroundColor="#F5F5F5"
            >
                <Flex
                    justifyContent="space-around"
                    alignItems="center"
                    padding="10px"
                >
                    <Text fontWeight="700">{t['now']}</Text>
                    <Center height='40px'>
                        <Divider orientation='vertical' />
                    </Center>
                    <Text fontWeight="700">{t['goal']}</Text>
                </Flex>
                <Flex
                    justifyContent="space-between"
                    backgroundImage="url('/assets/selling-page/male/background.png')"
                    backgroundSize="350px"
                    padding="0px 20px"
                    position="relative"
                >
                    <Image src={`/assets/selling-page/${gender}/1.png`} height="230px"/>
                    <Image src={`/assets/selling-page/${gender}/2.png`} height="230px"/>
                    <Image position="absolute" right="8" top="3" src={`/assets/selling-page/male/bubbles.png`} height="150px"/>
                </Flex>
                <Flex padding="15px 30px" justifyContent="space-between">
                    <Flex direction="column" gap={2}>
                        <Text fontWeight="700">{t['investing_skills']}</Text>
                        <Image src="/skills-now.webp" width="140px" />
                        <Text fontWeight="700">{t['purchasing_power']}</Text>
                        <Image src="/power-now.svg" width="140px" />
                        <Text fontWeight="600" color="gray.500">{t['limited']}</Text>
                    </Flex>
                    <Center height='200px'>
                        <Divider orientation='vertical' />
                    </Center>
                    <Flex direction="column" gap={2}>
                        <Text fontWeight="700">{t['investing_skils']}</Text>
                        <Image src="/skills-goal.webp" width="140px" />
                        <Text fontWeight="700">{t['purchasing_power']}</Text>
                        <Image src="/power-goal.svg" width="140px" />
                        <Text fontWeight="600" color="gray.500">{t['high']}</Text>
                    </Flex>
                </Flex>
            </Flex>
            <Text fontWeight="400" fontSize="xs" marginTop="12px">{t['not_a_guarantee']}</Text>
            <br />
            <Heading fontSize="lg">{t['your_readiness']}: <b style={{ color: "#45b73b" }}>85%</b></Heading>
            <br />
            <Box sx={{
                backgroundColor: "#f9fafb",
                padding: "20px",
                borderRadius: "10px",
                border: "1px solid #ddd"
            }}>
                <Flex fontSize="md" fontWeight="500" justifyContent="space-between" alignItems="center">
                    <Text>{t['begin_ij']} <b style={{color: "#7ABF4C"}}>{t['just_7_days']}</b> {t['with_our_program']}!</Text>
                    <Image src="/f3-lightbulb.svg" />
                </Flex>
            </Box>
            <br />
            <Box padding="20px 20px 50px 20px" backgroundColor="#EEEEFF" display="flex" flexDirection="column" gap={5} alignItems="center">
                <Text fontSize="x-large" fontWeight="600" textAlign="center">
                    {t['learn_start']}!
                </Text>
                <Flex justifyContent="center">
                    <Image src={`/assets/age-picker/${gender}/36-45.png`} height="200px" />
                    <Image src="/netflix_tesla.webp" height="200px" />
                </Flex>
                <Text fontWeight="600">👌 {t['youcanstartwith']} {discount? "$10": "$20" }</Text>
                <Text fontWeight="600">👌 {t['practice_safely']}</Text>
                <Text fontWeight="600">👌 {t['onlyphone']}</Text>
            </Box>
            <br />
            <br />
            <Box id="try-now">
                <Text fontSize="3xl" fontWeight="700" textAlign="center">{t['try7days']}:</Text>
                <br />
                <Flex direction="column" gap={4}>
                    <HStack spacing={5}>
                        <Icon as={BsFillCheckCircleFill} color="#7ABF4C" boxSize={5}/>
                        <Text fontSize="md" fontWeight="500">{t['gfsai']}</Text>
                    </HStack>
                    <HStack spacing={5}>
                        <Icon as={BsFillCheckCircleFill} color="#7ABF4C" boxSize={5}/>
                        <Text fontSize="md" fontWeight="500">{t['hobi']}</Text>
                    </HStack>
                    <HStack spacing={5}>
                        <Icon as={BsFillCheckCircleFill} color="#7ABF4C" boxSize={5}/>
                        <Text fontSize="md" fontWeight="500">{t['dais']}</Text>
                    </HStack>
                    <Card variant="elevated" alignItems="left" textAlign="left" marginTop="20px">
                        <Flex justifyContent="center" color="white" fontWeight="bold" backgroundColor="#2F4858" height="20px" borderRadius="10px 10px 0px 0px" alignItems="center" padding="4px">
                            <Icon as={AiFillStar} color="white" boxSize={4} marginRight="2px" /> 
                            {discount && "-50% OFF"}
                        </Flex>
                        <Flex justifyContent="space-between" padding="30px 20px 13px 20px">
                            <Flex direction="column" gap={5}>
                                <Text fontSize="md" fontWeight="500">
                                    {t['trial']} <b style={{textDecoration: discount && "line-through", color: discount? "gray": "black", fontWeight: discount? "initial": "700"}}>$20</b> {discount && <b style={{ color: "#2F4858", fontSize: "1.125rem"}}>{t['only']} $10</b>}
                                </Text>
                                <Text fontSize="md" fontWeight="500" color="#ff5b5a">{t['discount_expire']}</Text>
                                <Text fontSize="sm" fontWeight="400" color="gray">
                                    <i>$29.99 {t['billed_mounthly']}</i>
                                </Text>
                            </Flex>
                            <Flex direction="column" justifyContent="center">
                                <Text fontSize="2xl" fontWeight="700" sx={{ backgroundColor: "#ffeeee", color: "#ff5b5a", padding: "0px 5px 4px 5px", borderRadius: "8px"}}>
                                    {/* Timer */}
                                    <Countdown date={Date.now() + 600000} renderer={renderer2} />
                                </Text>
                            </Flex>
                        </Flex>
                    </Card>
                    {/* Buttin TRY NOW */}
                    <Flex direction="column" justifyContent="center" alignItems="center">
                        <Button
                            className={styles.btnAnimate}
                            size="lg" width="300px" fontSize="22px" colorScheme="none" backgroundColor="#2F4858"
                            onClick={() => router.replace("/auth/signup") }
                        >
                            {t['try_now']}
                        </Button>
                        <br />
                        <HStack backgroundColor="#ecf8eb" padding="5px 10px" borderRadius="4px">
                            <Image src="/icon_secure.svg" />
                            <Text color="#7ABF4C">{t['pay_safe']}</Text>
                        </HStack>
                        <br />
                        <Image src="/payment_methods.svg" width="200px" />
                        <br />
                        <p style={{
                            fontSize: "10px",
                            textAlign: "center"
                        }}>
                            {t['agree_offer']} {discount? "$10": "$20"} only. 
                            {t['ifyoucancel']}<br/> 
                            <u><a href="#">{t['subs_terms']}.</a></u>
                            <br /><br />AI Investor LIMITED
                        </p>
                    </Flex>
                </Flex>
            </Box>
            <br />
            <br />
            <Box display="flex" flexDirection="column" justifyContent="center" gap={10} padding="50px 30px" backgroundColor="#F2F9ED" alignItems="center">
                <Image src="/icon-money-back.svg" width={152} height={140}/>
                <VStack alignItems="center" spacing={8}>
                    <Text fontSize="x-large" fontWeight={600}>{t['money_back']}</Text>
                    <Text fontSize="sm" textAlign="center" fontWeight={400}>
                        {t['weareconfident']}
                    </Text>
                    <Text fontSize="sm" fontWeight={400} textAlign="center">
                        {t['learn_more']} <br/>
                        <Link href="/legal/subscription" target="_blank">
                            <u style={{cursor: "pointer"}}>
                            {t['subs_terms']}
                            </u>.
                        </Link>
                    </Text>
                </VStack>
            </Box>
            <br />
            <br />
            <Flex direction="column" gap={5}>
                <Text fontWeight="700" fontSize="x-large" textAlign="center" padding="0px 20px">{t['access_anywhere']}</Text>
                <Swiper
                    style={{width: "100%", padding: "30px"}}
                    spaceBetween={3}
                    slidesPerView={2}
                    centeredSlides={true}
                    roundLengths={true}
                    initialSlide={1}
                    loop={true}
                    zoom={true}
                    freeMode={true}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[FreeMode, Pagination, Zoom]}
                >
                    <SwiperSlide>
                        {({ isActive }) => (
                            <Image  style={{transform: isActive? "scale(1.2)": ""}} src="/slider/page-1.webp" />
                        )}
                    </SwiperSlide>
                    <SwiperSlide>
                        {({ isActive }) => (
                            <Image  style={{transform: isActive? "scale(1.2)": ""}} src="/slider/page-2.webp" />
                        )}
                    </SwiperSlide>
                    <SwiperSlide>
                        {({ isActive }) => (
                            <Image  style={{transform: isActive? "scale(1.2)": ""}} src="/slider/page-3.webp" />
                        )}
                    </SwiperSlide>
                    <SwiperSlide>
                        {({ isActive }) => (
                            <Image  style={{transform: isActive? "scale(1.2)": ""}} src="/slider/page-4.webp" />
                        )}
                    </SwiperSlide>
                    <SwiperSlide>
                        {({ isActive }) => (
                            <Image  style={{transform: isActive? "scale(1.2)": ""}} src="/slider/page-5.webp" />
                        )}
                    </SwiperSlide>
                    <br />
                    <br />
                </Swiper>
            </Flex>
            <br />
            <br />
            <Flex direction="column" gap={5}>
                <Text fontWeight="700" fontSize="x-large" textAlign="center">{t['whatyouget']}</Text>
                <HStack spacing={5}>
                    <Image src="/dot.png" height="30px" />
                    <Text>{t['eiis']}</Text>
                </HStack>
                <HStack spacing={5}>
                    <Image src="/dot.png" height="30px" />
                    <Text>2,000 {t['ieflq']}.</Text>
                </HStack>
                <HStack spacing={5}>
                    <Image src="/dot.png" height="30px" />
                    <Text>{t['cswd']}.</Text>
                </HStack>
                <HStack spacing={5}>
                    <Image src="/dot.png" height="30px" />
                    <Text>{t['chatwithcoach']}.</Text>
                </HStack>
                <HStack spacing={5}>
                    <Image src="/dot.png" height="30px" />
                    <Text>{t['rdmu']}</Text>
                </HStack>
            </Flex>
            <br />
            <br />
            <Flex direction="column" gap={5}>
                <Text fontWeight="700" fontSize="x-large" textAlign="center">{t['peoplelove']}</Text>
                <HStack spacing={2}>
                    <p style={{ fontSize: "32px", display: "inline-block", marginRight: "12px"}}>😎</p>
                    <Text>@der_kennndy1</Text>
                </HStack>
                <Flex direction="column" gap={3} padding="20px" border="1px solid #ddd" borderRadius="8px" alignItems="start">
                    <Text>"{t['review1']}"</Text>
                    <Image src="/rating-icon.svg" height="25px" />
                </Flex>
                
                <HStack spacing={2}>
                    <p style={{ fontSize: "32px", display: "inline-block", marginRight: "12px"}}>😎</p>
                    <Text>@dexter_brechtefeld</Text>
                </HStack>
                <Flex direction="column" gap={3} padding="20px" border="1px solid #ddd" borderRadius="8px" alignItems="start">
                    <Text>"{t['review2']}"</Text>
                    <Image src="/rating-icon.svg" height="25px" />
                </Flex>

                <HStack spacing={2}>
                    <p style={{ fontSize: "32px", display: "inline-block", marginRight: "12px"}}>😎</p>
                    <Text>@pattykivuva</Text>
                </HStack>
                <Flex direction="column" gap={3} padding="20px" border="1px solid #ddd" borderRadius="8px" alignItems="start">
                    <Text>"{t['review3']}"</Text>
                    <Image src="/rating-icon.svg" height="25px" />
                </Flex>
            </Flex>
        </Container>
        </>
    );
}

export default SellingPageV2;