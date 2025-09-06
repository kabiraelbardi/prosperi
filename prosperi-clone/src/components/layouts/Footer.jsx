import NextLink from 'next/link';
import { CircularProgress, Container, Flex, Icon, Link, Text, VStack } from "@chakra-ui/react";
import { BiHome, BiUser, BiNews, BiLineChart } from "react-icons/bi";
import { BsChatSquareText } from "react-icons/bs";
import { fixed } from '@/utils/sharedCss';
import { useRouter } from 'next/router';
import { useMemo, useEffect, useState } from 'react';
import { checkIsNewsSub } from '@/services/UserService';
import { useSession } from 'next-auth/react';
import { useTranslation } from '@/context/Translation';

function Footer() {

    // accessing translation data
    const { t } = useTranslation();
    // creating the footer navigation
    
    // menu with news
    const MenuListWithNews = useMemo(() => [
        {
            name: t['course'],
            link: "/courses",
            icone: BiHome,
        },
        {
            name: t['digests'],
            link: "/digests",
            icone: BiNews,
        },
        {
            name: t['simulator'],
            link: "/simulator",
            icone: BiLineChart,
        },
        {
            name: t['chat'],
            link: "/chat",
            icone: BsChatSquareText,
        },
        {
            name: t['profile'],
            link: "/profile",
            icone: BiUser,
        }
    ], [t]);
    // menu with news
    const MenuListWithoutNews = useMemo(() => [
        {
            name: t['course'],
            link: "/courses",
            icone: BiHome,
        },
        {
            name: t['simulator'],
            link: "/simulator",
            icone: BiLineChart,
        },
        {
            name: t['chat'],
            link: "/chat",
            icone: BsChatSquareText,
        },
        {
            name: t['profile'],
            link: "/profile",
            icone: BiUser,
        }
    ], [t]);

    // menu state for the footer
    const [menu, setMenu] = useState([]);
    // get session data about the user
    const { status, data: session } = useSession();
    // getting current path name
    var pathname = useRouter().pathname;
    // getting the current path name
    const currentPathName = useMemo(() => pathname, [pathname]);

    // function to test if current pathname for the icone
    function isCurrentPathName(url) {
        return currentPathName.includes(url);
    }

    useEffect(() => {
        if(status == "authenticated") {
            // checking if the user is subscribed to news or not
            checkIsNewsSub(session.user.email)
            .then(res => {
                if(res) setMenu(MenuListWithNews);
                else setMenu(MenuListWithoutNews);
            })
            .catch(err => console.log(err));
        }
        
    }, [session, t]);

    if(status == "loading") return 
    <Container 
        display="flex"
        justifyContent="space-between" 
        padding="10px 20px 10px 20px" 
        backgroundColor="#FFF" 
        borderRadius="13px 13px 0px 0px" 
        borderTop="1px solid #eee"
        sx={fixed}
    >
        <CircularProgress />
    </Container>

    return (
        <Container 
            display="flex"
            justifyContent="space-between" 
            padding="10px 20px 10px 20px" 
            backgroundColor="#FFF" 
            borderRadius="13px 13px 0px 0px" 
            borderTop="1px solid #eee"
            sx={fixed}
        >
            {menu.map((item, key) => (
                <Link as={NextLink} href={item.link} key={key}>
                    <VStack spacing="1">
                        <Icon as={item.icone} boxSize={6} color={isCurrentPathName(item.link)? "#F5B51B": "#a0a0a0"} />
                        <Text fontSize="11px" fontWeight="bold" color={isCurrentPathName(item.link)? "#F5B51B": "#a0a0a0"}>{item.name}</Text>
                    </VStack>
                </Link>
            ))}
        </Container>
    );
}

export default Footer;