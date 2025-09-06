import { getVisitorsByChannel } from "@/services/VisitorsService";
import { useQuery } from "react-query";

export default function queryVisitorsByChannel() {
    return useQuery('visitors-channel', getVisitorsByChannel);
}