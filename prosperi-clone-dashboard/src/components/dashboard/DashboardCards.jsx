import { Flex } from "@chakra-ui/react";
import StatCard from "../shared/StatCard";
import { FaUser, FaDollarSign } from "react-icons/fa";
import { RiUserSearchFill, RiUserLocationFill } from "react-icons/ri";
import { AiOutlineLink } from "react-icons/ai";
import { useEffect, useState } from "react";
import StatCardSkelton from "../shared/skeltons/StatCardSkelton";
import queryStats from "@/hooks/react-query/StatsRQ";


function DashboardCards() {

    const [statsCards, setStatsCards] = useState([]);
    const { isFetching, isLoading, data, isError, error } = queryStats();

    useEffect(() => {
        if(data) {
            setStatsCards([
                {
                    title: "Active Users",
                    content: data.data.active_users,
                    footer: "",
                    icon: FaUser
                },
                {
                    title: "Leads",
                    content: data.data.inactive_users,
                    footer: "",
                    icon: RiUserSearchFill
                },
                {
                    title: "Visitors",
                    content: data.data.visitors,
                    footer: "",
                    icon: RiUserLocationFill
                },
                {
                    title: "Subscriptions",
                    content: "$"+data.data.active_users*30,
                    footer: "",
                    icon: FaDollarSign
                },
                {
                    title: "Affiliate Clicks",
                    content: data.data.total_clicks,
                    footer: "",
                    icon: AiOutlineLink
                },
            ]);
        }
    }, [isLoading, isFetching]);

    if(isLoading) return <StatCardSkelton size={4} />

    return (
        <Flex justifyContent="space-between" gap={5} wrap="wrap">
            {statsCards.map((item, key) => (
                <StatCard key={key} title={item.title} content={item.content} footer="18/03/2023" icon={item.icon} />
            ))}
        </Flex>
    );
}

export default DashboardCards;