import { useTranslation } from "@/context/Translation";

const { Flex, Icon, Image, Text, Button } = require("@chakra-ui/react");
const { MdOutlineKeyboardArrowLeft } = require("react-icons/md");

function ReceiveEmails(props) {

    const { t } = useTranslation();

    function goBackHandler() {
        props.stepBack();
    }

    function nextStepHandler(answer) {
        localStorage.setItem("lead-news", answer)
        props.nextStepHandler();
    }

    return (
        <Flex
            direction="column"
            justifyContent="center" 
            alignItems="center"
            gap={5}
            padding="20px 40px"
        >
            <Flex 
                alignItems="center"
                justifyContent="space-between"
                gap={20}
            >
                <Icon cursor="pointer" as={MdOutlineKeyboardArrowLeft} boxSize={9} color="gray.400" onClick={goBackHandler} />
                <Image src="/brand/investor-academy-logo.svg" width="134px" />
                <div></div>
            </Flex>

            <Text fontSize="26px" fontWeight="800" textAlign="center" padding="0px 40px">
                {t['receive_email']} <b style={{color: "#2F4858"}}>{t['passive_income']}</b> {t['tips']}?
            </Text>

            {/* Next step Button */}
            <Button
                position="fixed"
                bottom="70px"
                width="300px"
                height="65px" 
                backgroundColor="#2F4858" 
                colorScheme="none"
                onClick={() => nextStepHandler(true)}
            >
                {t['yes_in']}
            </Button>
            <Button
                position="fixed"
                bottom="20px"
                width="300px"
                wordBreak="break-word"
                colorScheme="none"
                color="gray"
                onClick={() => nextStepHandler(false)}
            >
                {t['no_tips']}
            </Button>
        </Flex>
    );
}

export default ReceiveEmails;