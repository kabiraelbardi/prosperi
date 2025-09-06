import { Button, Container, Flex, Image, Link, Text } from "@chakra-ui/react";
import styles from "./StartQuiz.module.css";
import { useRouter } from "next/router";
import CustomBr from "../shared/CustomBr";

function StartQuizPage() {

    const router = useRouter();

    return (
        <Container>
            <Flex direction="column" gap={3} alignItems="center" marginTop="30px" marginBottom="30px">
                <Text fontSize="2xl" fontWeight="600">Investment income know-how for beginners</Text>
                <Text fontSize="md" fontWeight="300">Take the 5 min quiz to see if you can do it too</Text>
                <Image src="q1-preview-phone-doublescreen.webp" width="350px" height="352px" marginTop="15px"/>
                <br />
                <Button className={styles.btnAnimate} size="lg" minW="md" fontSize="22px" colorScheme="none" backgroundColor="#0084ff"
                    onClick={() => router.push("/questionnaire")}
                >
                    Take the quiz
                </Button>
                <p style={{
                    fontSize:"sm",
                    fontWeight:"300",
                    textAlign:"center",
                    color:"gray"
                }}>
                    By clicking "Take the quiz", you agree with <br />
                    <a href="#" target="_blank"><u>Terms and Conditions</u> </a>
                    <a href="#" target="_blank"><u>Privacy Policy</u> </a>
                    <a href="#" target="_blank"><u>Subscription Terms</u> </a>
                </p>
                <CustomBr/>
                <p style={{
                    fontSize:"14px",
                    fontWeight:"300",
                    textAlign:"center",
                    color:"gray"
                }}>AI Investor LIMITED <br /> support@Investor Academy.io</p>
                <p style={{
                    fontSize:"12px",
                    fontWeight:"300",
                    textAlign:"center",
                    color:"gray",
                    marginTop: "10px",
                    fontStyle: "italic"
                }}>
                    Investor Academy, as an investment education service, does not provide investment or financial advice or 
                    advocate the purchase or sale of any investment or security. Any information posted on the service
                    is for informational and educational purposes only and is not intended to replace or serve as a
                    replacement for professional financial or other advice. You must acknowledge that your decision to
                    invest should be based solely on your discretion and will.
                </p>
            </Flex>
        </Container>
    );
}

export default StartQuizPage;