import { Flex } from "@chakra-ui/react";
import { BsSearch, BsFacebook, BsGoogle, BsTiktok, BsSnapchat, BsPinterest } from "react-icons/bs";
import StatCard from "../shared/StatCard";


const SM_DATA = {
    organic: {
        name: "organic",
        color: "#4267B2",
        icon: BsSearch
    },
    facebook: {
        name: "facebook",
        color: "#4267B2",
        icon: BsFacebook
    },
    google: {
        name: "google",
        color: "#0F9D58",
        icon: BsGoogle
    },
    tiktok: {
        name: "tiktok",
        color: "#000",
        icon: BsTiktok
    },
    snapchat: {
        name: "snapshat",
        color: "#000",
        icon: BsSnapchat
    }
}


function SocialMediaCards({data}) {
    
    return (
        <Flex gap={4} wrap="wrap"> 
            {
                Object.keys(SM_DATA).map((e, f) => (
                    <StatCard
                        key={f}
                        content={data[SM_DATA[e].name].length}
                        title={e.toUpperCase()}
                        icon={SM_DATA[e].icon}
                        color={SM_DATA[e].color}
                        boxSize={16}
                        noHover
                    />
                ))
            }
        </Flex>
    );
}

export default SocialMediaCards;