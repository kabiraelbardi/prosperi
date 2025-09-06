import NextLink from 'next/link'
import { Icon, Container, Flex, Heading, Input, InputGroup, InputRightElement, Text, VStack, InputLeftAddon, Button, Link, Box, Image, Avatar, HStack, Center } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { IoIosArrowDown } from "react-icons/io";
import { LoginHook } from "@/hooks/forms/LoginHook";
import LanguageSelector from "../shared/LanguageSelector";
import { getCurrentLanguage } from '@/helpers/LanguageSwitcher';
import { SUPPORTED_LANGUAGES } from '@/utils/statics';
import { useTranslation } from '@/context/Translation';
import { colors } from '@/utils/theme';


function LoginPage() {

    // eye icone state to show and hide password
    const [show, setShow] = useState(false);
    // Form Login custom hook
    const { formik, isLoading, isError } = LoginHook();
    // translation hook
    const { t, setT, currentLang, direction } = useTranslation();
    //show Language selctor
    const [showLg, setShowLg] = useState(false);
    // selected language state tracking 
    const [languageImage, setLanguageImage] = useState(null);
    // selected language state tracking 
    const [languageTitle, setLanguageTitle] = useState(null);
    
    
    // switching the state of the icone
    const switchIconHandler = () => setShow(p=>!p);
    // Hiding the modal
    const hideshowLangHandler = () => setShowLg(p=>!p);
    // switching the state of the icone
    const switchIcon = () => {
        // set the Translation context state 
        setT(getCurrentLanguage());
    }

    useEffect(() => {
        // set the Translation context state 
        setT(getCurrentLanguage());
        // set selected languge for icone switch purpose (design)
        setLanguageImage(SUPPORTED_LANGUAGES.find(e => e.lang == currentLang).image);
        setLanguageTitle(SUPPORTED_LANGUAGES.find(e => e.lang == currentLang).name);
    }, [currentLang])
    
    return (
        <div style={{
            backgroundColor: "#FFF8EC"
        }}>
            {/* Header */}
            <Image src="/login-header.png" width="full" />
            <Container 
                filter={showLg && "blur(5px)"}
                height={window.innerHeight}
            >
                <Flex direction="column" gap={10} paddingTop="30px">
                    <Heading as="h1" size="xl" fontWeight={800} textAlign="center" color="#2F4858">
                        {t['welcome_back']}
                    </Heading>
                    
                    <VStack spacing={5}>
                        <InputGroup size="lg">
                            {/* <InputLeftAddon  children={t['email']} width="150px" height="60px"/> */}
                            <Input
                                id="email"
                                name="email"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                type="text"
                                placeholder={t['create_email']}
                                isInvalid={formik.errors.email || isError}
                                height="60px"
                                style={{
                                    border: "3px solid #ddd",
                                    backgroundColor: "#fff"
                                }}
                            />
                        </InputGroup>
                        { formik.errors.email && formik.touched.email && (
                            <p style={{
                                color: "#d32f2f",
                                fontSize: "13px"

                            }}>* {t['enter_valid_email']}</p>
                        ) } 
                        <InputGroup size='lg'>
                            {/* <InputLeftAddon  children={t['password']} width="150px" height="60px"/> */}
                            <Input
                                id="password"
                                name="password"
                                value={formik.values.password}
                                onChange={formik.handleChange}
                                pr='4.5rem'
                                type={show ? 'text' : 'password'}
                                placeholder={t['enter_password']}
                                height="60px"
                                isInvalid={formik.errors.password || isError}
                                style={{
                                    border: "3px solid #ddd",
                                    backgroundColor: "#fff"
                                }}
                            />
                            <InputRightElement width='4.5rem' height='3.5rem'>
                            <Icon as={show? AiOutlineEye: AiOutlineEyeInvisible} boxSize={6} onClick={switchIconHandler} sx={{ cursor: "pointer" }}/>
                            </InputRightElement>
                        </InputGroup>
                        { formik.errors.password && formik.touched.password && (
                            <p style={{
                                color: "#d32f2f",
                                fontSize: "13px"

                            }}>* {t['password_required']}</p>
                        ) } 
                    </VStack>
                    
                    <Button 
                        height="60px" 
                        minW="full" 
                        backgroundColor="#2F4858" 
                        colorScheme='none'
                        isLoading={isLoading}
                        onClick={formik.handleSubmit}
                    >
                        <Text color="#FFF" fontSize="lg" fontWeight="800">{t['sign_in']}</Text>
                    </Button>
                    
                    <Text textAlign="center" fontSize="18px" color="gray">{t['dha']} <Link as={NextLink} href="/" sx={{ color: "#2F4858", fontWeight: "800"}}>{t['start_quiz']}</Link></Text>
                    
                    <Center>
                        <HStack justifyContent="center" spacing={4} cursor="pointer" onClick={hideshowLangHandler}
                            style={{
                                backgroundColor: "#FFF",
                                padding: "10px",
                                width: "fit-content"
                            }}
                        >
                            <Avatar src={languageImage} boxSize={7} />
                            <Text color={colors.primary} fontSize="18px" fontWeight={800} box-shadow="0px 3px 10px rgba(0, 0, 0)" >
                                {languageTitle}
                            </Text>
                            <Icon as={IoIosArrowDown} boxSize={6} color="gray" />
                        </HStack>
                    </Center>
                    
                </Flex>
            </Container>
            
            <LanguageSelector show={showLg} closeLangModal={hideshowLangHandler} switchIcon={switchIcon} />
        </div>
    );
}

export default LoginPage;