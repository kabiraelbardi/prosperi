import { getAffiliate, getUsersAffiliateClickers } from "@/services/AffiliateService";
import { useQuery } from "react-query";

export function queryAffiliateClickers() {
    return useQuery('affiliate-clickers', getUsersAffiliateClickers);
}

export function queryAffiliateBrokers() {
    return useQuery('affiliate-brokers', getAffiliate);
}
