import SellOneAsset from "@/components/holdings/sell-assets/SellOneAsset";
import { useRouter } from "next/router";

function Index() {
    
    // getting url paramas "id"
    const { id } = useRouter().query;
    
    
    return (
        <SellOneAsset />
    );
}

export default Index;