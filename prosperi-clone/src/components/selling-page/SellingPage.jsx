import { Box, Button, Container, Flex, HStack, Heading, Image, Progress, Text, VStack, Icon, Card, Link, useMediaQuery, useDisclosure } from "@chakra-ui/react";
import { BsFillCheckCircleFill } from "react-icons/bs";
import { AiFillStar } from "react-icons/ai";
import { RiNumber1, RiNumber2, RiNumber3 } from "react-icons/ri";
import styles from "./SellingPage.module.css";
import Countdown from 'react-countdown';
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import PopupDiscount from "./PopupDiscount";
import { renderer2 } from "./SellingPageV2";
import { useTranslation } from "@/context/Translation";

const whatYouGet = [
    {
        title: "Investment income know-how",
        content: "Gain profit from trades with stocks and cryptocurrencies in our investment simulator",
        imgUrl: "simulator-preview.webp",
        titleColor: "#5454d4",
        bgColor: "#ededfd",
        icone: RiNumber1
    },
    {
        title: "Major investment principles",
        content: "Pick up well-known investment principles of the richest and most successful investors",
        imgUrl: "course-preview.webp",
        titleColor: "#ff9900",
        bgColor: "#fff5e5",
        icone: RiNumber2
    },
    {
        title: "Chat with your coach",
        content: "Get all answers and reduce mistakes using 24/7 chat with your personal coach",
        imgUrl: "mentor-preview.webp",
        titleColor: "#34c759",
        bgColor: "#ecf8eb",
        icone: RiNumber3
    }
];

const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
};

// Renderer callback with condition
export const renderer = ({ hours, minutes, seconds, completed }) => {
    if (completed) {
      // Render a completed state
      return (
        <Image src="/brand/investor-academy-logo.svg" />
      );
    } else {
      // Render a countdown
      return (
        <Flex direction="column">
            <small>Discount expires in</small>
            <Flex justifyContent="space-around" fontWeight="600" fontSize="2xl">
                <Text>{minutes<10 && "0"}{minutes}</Text>
                <Text>:</Text>
                <Text>{seconds<10 && "0"}{seconds}</Text>
            </Flex>
            <Flex justifyContent="space-around">
                <small>min</small>
                <small>sec</small>
            </Flex>
        </Flex>
      );
    }
};


function SellingPage({isDiscount}) {

    const [readiness, setReadiness] = useState(0);
    const router = useRouter();

    //modal controller
    const { isOpen, onToggle } = useDisclosure();
    // translation
    const { t } = useTranslation();

    const goToSignup = () => router.replace("/auth/signup");

    useEffect(() => {
        let interval;
        // stop readiness value from incrementing
        if(readiness == 80) {
            return;
        } else {
            interval = setInterval(() => {
                setReadiness(p => p + 5);
            }, 80)
        }
        // cleanout
        return () => clearInterval(interval);
    }, [readiness])

    return (
        <Box>
            {/* first bar */}
            {!isDiscount && (
            <>
            <Box minW="lg" display="flex" justifyContent="space-between" padding="10px 20px 10px 20px" backgroundColor="#fff" alignItems="center"
                sx={{
                    position: "sticky",
                    zIndex: "1000",
                    top: "0px"
                }}
            >
                {/* Timer */}
                <Countdown date={Date.now() + 600000} renderer={renderer} />
                
                {/* Buttin TRY NOW */}
                <Button
                    onClick={()=> document.getElementById("try-now").scrollIntoView({behavior: "smooth"})}
                    className={styles.btnAnimate}
                    size="lg" width="150px" fontSize="18px" colorScheme="none" backgroundColor="#2F4858">
                    {t['try_now']}
                </Button>
            </Box>
            <br />
            {/* 2nd section - Profile summary */}
            <Container display="flex" flexDirection="column" padding="10px 20px 10px 20px" backgroundColor="#fff">
                <Heading>Your profile summary:</Heading>
                <br />
                <Box sx={{
                    backgroundColor: "#f9fafb",
                    padding: "20px",
                    borderRadius: "10px"
                }}>
                    <Flex direction="column">
                        <Flex fontSize="lg" fontWeight="600" justifyContent="space-between">
                            <Text>Income</Text>
                            <Text color="#0084ff">Ready</Text>
                        </Flex>
                        <Progress className={styles.barAnimate} value={80} borderRadius="10px" colorScheme="twitter" backgroundColor="#afd6fc" />
                        <Text fontSize="12px" marginTop="10px">You have enough to start. We will teach you how to make more.</Text>
                        <br />
                        <Flex fontSize="lg" fontWeight="600" justifyContent="space-between">
                            <Text>Mindset</Text>
                            <Text color="#45b73b">Great</Text>
                        </Flex>
                        <Progress className={styles.barAnimate} value={95} borderRadius="10px" colorScheme="whatsapp" backgroundColor="#c4e6c2" />
                        <Text fontSize="12px" marginTop="10px">You are ready, you’ve got the distinct mindset to achieve success.</Text>
                        <br />
                        <Flex fontSize="lg" fontWeight="600" justifyContent="space-between">
                            <Text>Knowledge</Text>
                            <Text color="#ff9900">Improve</Text>
                        </Flex>
                        <Progress className={styles.barAnimate} value={50} borderRadius="10px" colorScheme="orange" backgroundColor="#fbddb0" />
                        <Text fontSize="12px" marginTop="10px">You need to know a few simple things, and you are ready.</Text>
                    </Flex>
                </Box>
                <br />
                <Heading>Your readiness: <b style={{ color: "#45b73b" }}>{readiness}%</b></Heading>
                <br />
                <Box sx={{
                    backgroundColor: "#f9fafb",
                    padding: "20px",
                    borderRadius: "10px"
                }}>
                    <Flex fontSize="lg" fontWeight="600" justifyContent="space-between" alignItems="center">
                        <Text>7-day program is enough for you to start your investment journey</Text>
                        <Image src="/f3-lightbulb.svg" />
                    </Flex>
                </Box>
            </Container>
            <br />
            {/* 3rd section - investing is easier... */}
            <Container display="flex" justifyContent="center" gap={20} padding="50px 30px" backgroundColor="#fff5e6" alignItems="center">
                <Image src="f3-chill.webp" width={127} height={174}/>
                <VStack alignItems="left" spacing={8}>
                    <Text fontSize="2xl" fontWeight={500}>Investing is easier than you think</Text>
                    <HStack spacing={5}>
                        <Text>👌</Text>
                        <Text fontWeight={500}>You can start with $10</Text>
                    </HStack>
                    <HStack spacing={5}>
                        <Text>👌</Text>
                        <Text fontWeight={500}>No need for a Finance degree</Text>
                    </HStack>
                    <HStack spacing={5}>
                        <Text>👌</Text>
                        <Text fontWeight={500}>No need to be a market expert</Text>
                    </HStack>
                </VStack>
            </Container>
            <br />
            </>
            )}

            {/* 4th section - try Investor Academy... */}
            <Container id="try-now" display="flex" flexDirection="column" padding="10px 20px 10px 20px" backgroundColor="#fff" marginTop="30px">
                {isDiscount && 
                    <>
                        <Text fontSize="3xl" fontWeight="700">Congratulations! Enjoy your 75% discount offer!</Text>
                        <br/>
                        <Text fontSize="xl" fontWeight="700">Grab this offer now and you will:</Text>
                    </>
                }
                {!isDiscount && <Text fontSize="3xl" fontWeight="700">Try Investor Academy for 7 days, and you will:</Text>}
                <br />
                <Flex direction="column" gap={4}>
                    <HStack spacing={5}>
                        <Icon as={BsFillCheckCircleFill} color="green" boxSize={5}/>
                        <Text fontSize="md" fontWeight="600">Know key investment terms and rules</Text>
                    </HStack>
                    <HStack spacing={5}>
                        <Icon as={BsFillCheckCircleFill} color="green" boxSize={5}/>
                        <Text fontSize="md" fontWeight="600">Have an opportunity to become an investor and buy your first stocks/crypto</Text>
                    </HStack>
                    <HStack spacing={5}>
                        <Icon as={BsFillCheckCircleFill} color="green" boxSize={5}/>
                        <Text fontSize="md" fontWeight="600">Discover additional income sources</Text>
                    </HStack>
                    <Card variant="elevated" alignItems="left" textAlign="left">
                        <Flex justifyContent="center" backgroundColor="#2F4858" height="30px" paddingTop="2px" borderRadius="10px 10px 0px 0px">
                            <Icon as={AiFillStar} color="white" boxSize={6} />
                        </Flex>
                        <Flex justifyContent="space-between" padding="30px 20px 13px 20px">
                            <Flex direction="column" gap={5}>
                                <Text fontSize="md" fontWeight="500">7-day trial for $20</Text>
                                <Text fontSize="md" fontWeight="500" color="#ff5b5a">Discount expires in</Text>
                                {/* <Text fontSize="md" fontWeight="500" color="#ff5b5a">Discount expires in</Text> */}
                                <Text fontSize="sm" fontWeight="400" color="gray">
                                    {isDiscount? <i>$19.99 billed monthly after the 1st week</i>: <i>$29.99 billed monthly after the 1st week</i>}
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
                            onClick={isDiscount? goToSignup: onToggle}
                            size="lg" width="300px" fontSize="22px" colorScheme="none" backgroundColor="#2F4858">
                            TRY NOW
                        </Button>
                        <br />
                        <HStack backgroundColor="#ecf8eb" padding="5px 10px" borderRadius="4px">
                            <Image src="/icon_secure.svg" />
                            <Text color="#7ABF4C">Pay safe & secure</Text>
                        </HStack>
                        <br />
                        <Image src="/payment_methods.svg" width="200px" />
                        <br />
                        <p style={{
                            fontSize: "10px",
                            textAlign: "center"
                        }}>
                            By continuing, you agree that your introductory offer will be $20 only. 
                            If you do not cancel at least 24 hours before the end of then-current period, 
                            you will be charged full price of our month subscription plan $29.99 each month until you cancel in your account settings.
                            Learn more about the refund and cancellation policies in the <br/> 
                            <u><a href="#">Subscription Terms.</a></u>
                            <br /><br />AI Investor LIMITED
                        </p>
                    </Flex>
                </Flex>
            </Container>

            {!isDiscount && (
            <>
            {/* 3rd section - money back... */}
            <Container display="flex" flexDirection="column" justifyContent="center" gap={10} padding="50px 30px" backgroundColor="#ecf8eb" alignItems="center">
                <Image src="f3-moneyback.webp" width={152} height={140}/>
                <VStack alignItems="center" spacing={8}>
                    <Text fontSize="2xl" fontWeight={600}>Money-Back Guarantee</Text>
                    <Text fontSize="md" textAlign="center" fontWeight={400}>
                        We are so confident in our service that we are ready to
                        offer a full refund within 30 days of purchase if you do not
                        achieve initial results and can demonstrate you have
                        followed the plan.
                    </Text>
                    <Text fontSize="md" fontWeight={400} textAlign="center">
                        Learn more about all the conditions in our <br/>
                        <Link href="/legal/subscription" target="_blank">
                            <u style={{cursor: "pointer"}}>
                            Subscription Terms
                            </u>.
                        </Link>
                    </Text>
                </VStack>
            </Container>
            <br />
            {/* 4th section - what you get */}
            <Container display="flex" justifyContent="center" flexDirection="column" padding="" backgroundColor="#fff">
                <Text fontSize="3xl" fontWeight="600" textAlign="center">What you get</Text>
                <br />
                {whatYouGet.map((e, k) => (
                    <Flex key={k} sx={{
                        justifyContent: "space-between",
                        padding: "20px 20px 0px 20px",
                        backgroundColor: e.bgColor,
                        borderRadius: "10px",
                        alignItems: "center",
                        marginBottom: "20px",
                    }}
                    direction="column"
                    gap={10}
                >
                    <Flex maxW="md" direction="column" gap={3}>
                        <Flex gap={5} paddingLeft="50px">
                            <Icon style={{ 
                                    backgroundColor: e.titleColor,
                                    color: "white", 
                                    fontSize: "24px", 
                                    fontWeight: "600",
                                    padding: "5px",
                                    borderRadius: "50%",
                                    paddingBottom: "5px",
                                    textAlign: "center" 
                                }} 
                                as={e.icone}
                                boxSize={8}
                            />
                            <Text fontSize="xl" fontWeight="600" color={e.titleColor}>
                                Investment income know-how
                            </Text>
                        </Flex>
                        <Text fontSize="lg" textAlign="left" marginLeft="100px">
                            Gain profit from trades with stocks and cryptocurrencies in our investment simulator
                        </Text>
                    </Flex>
                    <Image src={e.imgUrl} width="279px" height="246px"/>
                    </Flex>
                ))}
            </Container>
            {/* This popover don't close up when appeared! - user can't go back: they need to choose the discount! */}
            <PopupDiscount data={{ isOpen }} />
            </>
            )}
        </Box>
    );
}

export default SellingPage;