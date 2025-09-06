import NextLink from 'next/link';
import { useRouter } from 'next/router'
import {
  Box,
  Flex,
  Text,
  IconButton,
  Button,
  Stack,
  Collapse,
  Icon,
  Link,
  Image,
  Progress,
  useColorModeValue,
  useDisclosure,
} from '@chakra-ui/react';
import { HamburgerIcon, CloseIcon } from '@chakra-ui/icons';
import { AiOutlineLogout, AiOutlineDashboard, AiOutlineLink, AiOutlineDollarCircle, AiFillDatabase } from 'react-icons/ai';
import { RiUserLocationFill } from "react-icons/ri";
import { LogoutHook } from "@/hooks/forms/LogoutHook";
import { useSession } from "next-auth/react";

const NAV_ITEMS_ADMIN = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: AiOutlineDashboard,
  },
  {
    label: 'Affiliates',
    href: '/affiliates',
    icon: AiOutlineLink,
  },
  {
    label: 'Visitors',
    href: '/visitors',
    icon: RiUserLocationFill,
  }
];

const NAV_ITEMS_EMPLOYEE = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: AiOutlineDashboard,
  }
];


export default function WithSubnavigation() {
  const { isOpen, onToggle } = useDisclosure();

  const { logout } = LogoutHook();

  // getting session data
  const { data: session, status } = useSession();

  if(status != "authenticated") return <Progress size='xs' isIndeterminate />
  
  return (
    <Box>
      <Flex
        bg={useColorModeValue('white', 'gray.800')}
        color={useColorModeValue('gray.600', 'white')}
        minH={'60px'}
        py={{ base: 2 }}
        px={{ base: 4 }}
        borderBottom="1px solid #eee"
        align={'center'}
      >
        <Flex
          flex={{ base: 1, md: 'auto' }}
          ml={{ base: -2 }}
          display={{ base: 'flex', md: 'none' }}>
          <IconButton
            onClick={onToggle}
            icon={
              isOpen ? <CloseIcon w={3} h={3} /> : <HamburgerIcon w={5} h={5} />
            }
            variant={'ghost'}
            aria-label={'Toggle Navigation'}
          />
        </Flex>
        <Flex flex={{ base: 1 }} justify={{ base: 'center', md: 'start' }}>
            <Image src="/logo.webp"  width="36px" />
          <Flex display={{ base: 'none', md: 'flex' }} ml={10}>
            <DesktopNav data={session.user.name.split('|')[2] == "admin"? NAV_ITEMS_ADMIN: NAV_ITEMS_EMPLOYEE} />
          </Flex>
        </Flex>

        <Button
          as={'a'}
          fontSize={'lg'}
          padding="5px 10px"
          borderRadius="5px"
          fontWeight={600}
          bg="#FFF"
          border="1px solid black"
          href={'#'}
          _hover={{
            bg: 'black',
            color: 'white'
          }}
          onClick={logout}
        >
            <Icon as={AiOutlineLogout} marginRight="10px" boxSize={6} />
          Logout
        </Button>
      </Flex>

      <Collapse in={isOpen} animateOpacity>
        <MobileNav data={session.user.name.split('|')[2] == "admin"? NAV_ITEMS_ADMIN: NAV_ITEMS_EMPLOYEE} />
      </Collapse>
    </Box>
  );
}

const DesktopNav = (props) => {
  const linkColor = useColorModeValue('gray.600', 'gray.200');
  const router = useRouter();

  return (
    <Stack direction={'row'} spacing={4}>
      {props.data.map((navItem) => (
        <Box key={navItem.label} minW="150px">
          <Link
            as={NextLink}
            display="flex"
            alignItems="center"
            p={2}
            href={navItem.href ?? '#'}
            fontSize={'md'}
            fontWeight={500}
            color={linkColor}
            borderRadius="5px"
            _hover={{ color: 'white', bg: 'black' }}
            sx={ (router.pathname == navItem.href) && { color: 'white', bg: 'black' }}
          >
            <Icon as={navItem.icon} marginRight="10px" boxSize={6} />
            {navItem.label}
          </Link>
        </Box>
      ))}
    </Stack>
  );
};

const MobileNav = (props) => {
  return (
    <Stack
      bg={useColorModeValue('white', 'gray.800')}
      p={4}
      display={{ md: 'none' }}>
      {props.data.map((navItem) => (
        <MobileNavItem key={navItem.label} {...navItem} />
      ))}
    </Stack>
  );
};

const MobileNavItem = ({ label, children, href }) => {
  const { isOpen, onToggle } = useDisclosure();

  return (
    <Stack spacing={4} onClick={children && onToggle}>
      <Flex
        py={2}
        as={Link}
        href={href ?? '#'}
        justify={'space-between'}
        align={'center'}
        _hover={{
          textDecoration: 'none',
        }}>
        <Text
          fontWeight={600}
          color={useColorModeValue('gray.600', 'gray.200')}>
          {label}
        </Text>
      </Flex>
    </Stack>
  );
};
