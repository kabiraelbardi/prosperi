import { getDashboardStats } from "@/services/StatisticService";
import { useQuery } from "react-query";

export default function queryStats() {
    return useQuery('stats', getDashboardStats);
}