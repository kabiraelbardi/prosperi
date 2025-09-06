import { useTranslation } from "@/context/Translation";
import { destroyLSData, fetchLSData } from "@/helpers/LocalStorage";
import { CreateAccountHook } from "@/hooks/forms/CreateAccountHook";
import { updateUserIsNewsActive } from "@/services/UserService";
import { Button, Modal, ModalOverlay, ModalContent, ModalBody, Container, Flex, Icon, Input, InputGroup, InputRightElement, Text, useDisclosure, Image, Alert, AlertIcon, AlertDescription, HStack } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { BsFillCheckCircleFill, BsRecordCircle, BsCheckLg, BsCircle } from "react-icons/bs";


/**
 * Confirm the email address with the client before final submition using a modal
 * @param props useDisclosure states
 * @returns Modal component
 */
const AlmostFinishedModal = (props) => {

    // email state value
    const [email, setEmail] = useState("");
    // on email value change
    const emailHandler = (email) => setEmail(email);

    // if email is confirmed by the user
    function confirmEmail() {
        props.emailConfirmed(email);
    }

    return (
        <>
        {/* Modal */}
        <Modal isOpen={props.showCheck} isCentered size="sm">
            <ModalOverlay />
            <ModalContent sx={{ padding: "10px" , borderRadius: "10px"}}>
            
            <ModalBody>
                <Flex direction="column" gap={2} justifyContent="center" alignItems="center" textAlign="center">
                    <Text fontSize="xl" fontWeight="700">Almost finished</Text>
                    <Text fontSize="md" fontWeight="500">Retype your email one more time 👀</Text>
                    <br />
                    <Input 
                        size="lg" 
                        type="email" 
                        placeholder="Email" 
                        value={email} 
                        onChange={(e) => emailHandler(e.target.value) } 
                    />
                    <Alert status='info'>
                        <AlertIcon />
                        <AlertDescription><b>Access</b> to investement know-how will be linked to this address</AlertDescription>
                    </Alert>
                </Flex>
                <br />
                <Button
                    onClick={confirmEmail}
                    boxShadow="rgb(0 132 255 / 51%) 0px 4px 7px" 
                    size="lg" width="full" fontSize="15px" colorScheme="none" backgroundColor="#2F4858" >
                    Confirm
                </Button>
            </ModalBody>
            </ModalContent>
        </Modal>
        </>
    );
}

/**
 * Second step after purchase plan confirmed
 * @returns Create account component
 */
const CreateAccount = (props) => {

    // controls password chars hide/show 
    const [show, setShow] = useState(false);
    // default email collection if found
    const [defaultEmail, setDefaultEmail] = useState("");
    // translation
    const {t} = useTranslation();
    // controls modal showup to confirm your email 
    // for the last time
    // const [showCheck, setShowCheck] = useState(false);
    // account creation custom hook
    const { formik, isError, setIsError, isLoading } = CreateAccountHook(props);

    // go back to isError false
    // so the user can have another change to 
    // enter and submit anew email
    function changeHandler() {
        if(isError) {
            setIsError(false);
        }
    }

    useEffect(() => {
        let email = localStorage.getItem('lead');
        if(email) {
            setDefaultEmail(email);
            formik.initialValues.email = email;
        }
    }, []);


    // show popup to check email
    // before account creation
    // function lastEmailCheckHandler() {
    //     setShowCheck(true);
    // }

    // function emailConfirmed(newEmail) {
    //     setShowCheck(false);
    //     formik.values.email = newEmail;
    // }

    return (
        <>
            <Flex direction="column" gap={4}>
                <Text fontSize="2xl" fontWeight="700">{t['create_your_account']}</Text>
                <Text textAlign="center">{t['save_progress']}</Text>
                <Input
                    id="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onClick={changeHandler}
                    isInvalid={formik.errors.email}
                    size="lg"
                    placeholder={t['create_email']} 
                />
                {formik.errors.email && formik.touched.email && (
                    <p style={{
                        color: "#d32f2f",
                        fontSize: "13px"

                    }}>* {t['enter_valid_email']} </p>
                )}
                {isError && <p style={{ color: "#d32f2f", fontSize: "13px"}}>* {t['active_account']} !</p>}
                <Input 
                    id="username"
                    name="username"
                    value={formik.values.username}
                    onChange={formik.handleChange}
                    isInvalid={formik.errors.username}
                    size="lg"
                    placeholder={t['create_username']} 
                />
                {formik.errors.username && formik.touched.username && (
                    <p style={{
                        color: "#d32f2f",
                        fontSize: "13px"

                    }}>* {t['username_required']} </p>
                )} 
                <InputGroup size='lg'>
                    <Input
                        id="password"
                        name="password"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        isInvalid={formik.errors.password}
                        type={show ? 'text' : 'password'}
                        placeholder={t['enter_pwd']} 
                    />
                    <InputRightElement width='4.5rem' height='3rem'>
                    <Icon as={show? AiOutlineEye: AiOutlineEyeInvisible} boxSize={6} onClick={()=> setShow(p=>!p)} sx={{ cursor: "pointer" }}/>
                    </InputRightElement>
                </InputGroup>
                {formik.errors.password && formik.touched.password && (
                    <p style={{
                        color: "#d32f2f",
                        fontSize: "13px"

                    }}>* {t['password_required_min']}</p>
                )} 
                <InputGroup size='lg'>
                    <Input
                        id="passwordConfirm"
                        name="passwordConfirm"
                        value={formik.values.passwordConfirm}
                        onChange={formik.handleChange}
                        isInvalid={formik.errors.passwordConfirm}
                        type={show ? 'text' : 'password'}
                        placeholder={t['confirm_pwd']}
                    />
                    <InputRightElement width='4.5rem' height='3rem'>
                    <Icon as={show? AiOutlineEye: AiOutlineEyeInvisible} boxSize={6} onClick={()=> setShow(p=>!p)} sx={{ cursor: "pointer" }}/>
                    </InputRightElement>
                </InputGroup>
                {formik.errors.passwordConfirm && formik.touched.passwordConfirm && (
                    <p style={{
                        color: "#d32f2f",
                        fontSize: "13px"

                    }}>* {formik.errors.passwordConfirm}</p>
                )} 
                <Button size="lg" minW="full" backgroundColor="#2F4858" colorScheme='none' marginTop="20px" isLoading={isLoading} onClick={formik.handleSubmit}>
                    <Text color="#FFF" fontSize="md" fontWeight="600">{t['create_account']}</Text>
                </Button>
                
            </Flex>
            {/* <AlmostFinishedModal showCheck={showCheck} emailConfirmed={emailConfirmed} /> */}
        </>
    );
}

/**
 * Third step after account creation
 * @returns Upsell news for $6.99 component
 */
const OneTimeOffer = (props) => {

    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    // translation
    const {t} = useTranslation();

    const checklist = useMemo(() => {
        if(t) {
            return [
                t['daily_update'],
                t['latest_stock_news'],
                t['best_news_sources'],
                t['easy_to_followup'],
            ];
        }
    }, [t]);

    async function AddToMyPlanHandler() {
        // getting email from local storage
        let email = fetchLSData('email');
        // if email is found
        if(email != undefined) {
            // set loading true
            setIsLoading(true);
            // updating the is_news_active column for 
            // the user
            await updateUserIsNewsActive(email)
            .then(res => {
                // if update succed
                // we destroy local storage
                destroyLSData('email');
                // set loading false
                setIsLoading(false);
                // send to welcome page
                router.push("/auth/welcome");
            })
            .catch(err => console.log(err));
        }
        
    }

    function SkipHandler() {
        // send to welcome page
        router.push("/auth/welcome");
    }

    return (
        <Flex direction="column" gap={5} marginBottom="30px">
            <Image src="/save-up.png" />
            <Text fontSize="xl" fontWeight="700">{t['get_reliable_dmu']}</Text>
            {checklist.map((e, k) => (
                <HStack key={k} spacing={5}>
                    <Icon as={BsCheckLg} color="#2F4858" boxSize={5} />
                    <Text fontSize="md" fontWeight="400" color="gray" >{e}</Text>
                </HStack>
            ))}
            <Button size="lg" width="full" fontSize="15px" colorScheme="none" backgroundColor="#2F4858" isLoading={isLoading} onClick={AddToMyPlanHandler}>
                {t['add_to_my_plan']}
            </Button>
            <Button size="lg" width="full" fontSize="15px" color="gray" colorScheme="none" backgroundColor="gray.200" onClick={SkipHandler}>
                {t['skip_plan']}
            </Button>
            <Text fontSize="xs" fontStyle="italic" color="gray" textAlign="center">
                {t['upsell_text_policy']}
            </Text>
        </Flex>
    );
}

/**
 * 
 * @returns MultiSteps Host Component
 */
function MultiStepPage() {

    // tracking the curent step
    const [currentStep, setCurrentStep] = useState(0);
    // translation
    const {t} = useTranslation();

    const steps = useMemo(() => {
        if(t) {
            return [
                t['purchase_plan'],
                t['create_acc'],
                t['one_time_offer'],
                t['onboarding'],
            ];
        }
    }, [t]);
    
    
    
    // multistep form content
    const MultiSteps = useMemo(() => [
        {
            id: 1,
            content: <CreateAccount nextStep={nextStepHandler} />
        },
        {
            id: 2,
            content: <OneTimeOffer />
        }
    ], []);

    // go to One Time offer Step (index: 1)
    function nextStepHandler() {
        setCurrentStep(1);
    }
    
    return (
        <Container padding="20px" backgroundColor="#FFF">
            {/* Steps progress bar */}
            <Flex justifyContent="space-between" margin="40px 0px">
                {steps.map( (e,key) => (
                    <Flex key={key} direction="column" alignItems={"center"} gap="4" position="relative">
                        <Text 
                            fontWeight="600"
                            color={key==currentStep+1? "black": "gray"}
                        >
                            {e}
                        </Text>
                        <Icon 
                            as={ (key==0 || key<=currentStep)? BsFillCheckCircleFill: (key==currentStep+1)? BsRecordCircle: BsCircle} 
                            boxSize={5} 
                            color={(key==currentStep+1) || (key==0 || key<=currentStep)? "#2F4858": "gray"}
                            zIndex="1" 
                            backgroundColor="#FFF"
                        />
                        {/* {key!=steps.length-1 && 
                        <Flex 
                            border="1px solid" 
                            borderColor={(key==currentStep) || key==0? "#2F4858": "gray"}
                            width="160px" 
                            position="absolute" 
                            top="49px" 
                            left="49px" 
                            zIndex="0">
                        </Flex>} */}
                    </Flex>
                    ))}
            </Flex>
            {MultiSteps[currentStep].content}
        </Container>
    );
}

export default MultiStepPage;