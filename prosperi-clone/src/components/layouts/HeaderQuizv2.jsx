import { Avatar, Box, Divider, HStack, Icon, Image, Link, Text, useDisclosure } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import {
    Drawer,
    DrawerBody,
    DrawerFooter,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton,
  } from '@chakra-ui/react';
import { useRouter } from "next/router";
import { useTranslation } from "@/context/Translation";
import { getCurrentLanguage } from "@/helpers/LanguageSwitcher";
import { SUPPORTED_LANGUAGES } from "@/utils/statics";
import { IoIosArrowDown } from "react-icons/io";
import LanguageSelector from "../shared/LanguageSelector";

function HeaderQuizv2() {

    const { isOpen, onOpen, onClose } = useDisclosure()
    const router = useRouter()
    const btnRef = useRef()
    // translation hook
    const { t, setT, currentLang } = useTranslation();
    // selected language state tracking 
    const [selectedLang, setSelectedLang] = useState(null);
    //show Language selctor
    const [showLg, setShowLg] = useState(false);
    // selected language state tracking 
    const [languageImage, setLanguageImage] = useState(null);
    // Hiding the modal
    const hideshowLangHandler = () => setShowLg(p=>!p);
    // switching the state of the icone
    const switchIcon = () => {
        // set the Translation context state 
        setT(getCurrentLanguage());
        // set selected languge for icone switch purpose (design)
        setSelectedLang(getCurrentLanguage());
    }

    useEffect(() => {
        // set the Translation context state 
        setT(getCurrentLanguage());
        // set selected languge for icone switch purpose (design)
        setLanguageImage(SUPPORTED_LANGUAGES.find(e => e.lang == currentLang).image);
    }, [currentLang])

    return (
    <>
        <div style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "20px 10px",
            backgroundColor: "#fff"
        }}>
            <Image src="/brand/investor-academy-logo.svg" width="134px" />
            
            <HStack spacing={3}>
                <Text cursor="pointer" fontSize="md" fontWeight="700" textAlign="center" onClick={() => router.replace("/auth/signin")}>
                    {t['login']}
                </Text>
                {/* <Image src="/burger.svg" width="24px"  ref={btnRef} onClick={onOpen} /> */}
                <HStack spacing={1} cursor="pointer" onClick={hideshowLangHandler}>
                    <Avatar src={languageImage} boxSize={7} />
                    <Icon as={IoIosArrowDown} boxSize={6} color="gray" />
                </HStack>
            </HStack>
        </div>
        {/* Drawer content */}
        <Drawer
            isOpen={isOpen}
            placement='right'
            size="full"
            onClose={onClose}
            finalFocusRef={btnRef}
        >
            <DrawerOverlay />
            <DrawerContent>
            <DrawerCloseButton />

            <DrawerBody marginTop={"100px"}>
                <Text fontSize="xl" fontWeight="400" marginBottom="15px" color="#00135a"><Link href="#">Terms & Conditions</Link></Text>
                <Text fontSize="xl" fontWeight="400" marginBottom="15px" color="#00135a"><Link href="#">Privacy Policy</Link></Text>
                <Text fontSize="xl" fontWeight="400" marginBottom="15px" color="#00135a"><Link href="#">Subscription Terms</Link></Text>
                <Text fontSize="xl" fontWeight="400" marginBottom="15px" color="#00135a"><Link href="#">Help Center (FAQ)</Link></Text>
                <br />
                <Divider/>
                <br />
                <Text fontSize="xl" fontWeight="400" marginBottom="15px" color="#00135a"><Link href="#">example@example.io</Link></Text>
            </DrawerBody>

            <DrawerFooter>
            </DrawerFooter>
            </DrawerContent>
        </Drawer>
        <LanguageSelector show={showLg} closeLangModal={hideshowLangHandler} switchIcon={switchIcon} />
    </>);
}

export default HeaderQuizv2;