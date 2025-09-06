import { Divider, HStack, Image, Link, Text, useDisclosure } from "@chakra-ui/react";
import { useRef } from "react";
import {
    Drawer,
    DrawerBody,
    DrawerFooter,
    DrawerHeader,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton,
  } from '@chakra-ui/react';
import { useRouter } from "next/router";

function HeaderFull() {

    const { isOpen, onOpen, onClose } = useDisclosure()
    const router = useRouter()
    const btnRef = useRef()

    return (
    <>
        <div style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "20px",
            backgroundColor: "#fff"
        }}>
            <HStack>
                <Image src="/brand/investor-academy-icon.svg" />
            </HStack>
            <HStack spacing={3}>
                <Text cursor="pointer" fontSize="md" fontWeight="600" textAlign="center" onClick={() => router.replace("/auth/signin")}>
                    LOG IN
                </Text>
                <Image src="/burger.svg" width="24px"  ref={btnRef} onClick={onOpen} />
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
    </>);
}

export default HeaderFull;