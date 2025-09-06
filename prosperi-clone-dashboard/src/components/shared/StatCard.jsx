import {
    Stat,
    StatLabel,
    StatNumber,
    StatHelpText,
    Icon,
    Flex,
} from '@chakra-ui/react';

function StatCard({title, content, footer, icon, color, boxSize, noHover}) {
    return (
        <Stat 
            className="animate__animated animate__bounceIn"
            padding="15px" 
            borderRadius="8px" 
            border="1px solid #eee"
            cursor="pointer"
            _hover={!noHover && { bg: "black", color: "white" }}
        >
            <Flex justifyContent="space-between" alignItems="center"> 
                <div>
                    <StatLabel fontSize="20px">{title}</StatLabel>
                    <StatNumber fontSize="36px">{content}</StatNumber>
                    <StatHelpText>{footer}</StatHelpText>
                </div>
                <Icon as={icon} boxSize={boxSize? boxSize: 10} color={color? color: ""}/>
            </Flex>
        </Stat>
    );
}

export default StatCard;