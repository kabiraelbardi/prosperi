import BuyOneAsset from "@/components/holdings/buy-assets/BuyOneAsset";
import TwoCircularBars from "@/components/shared/loading/TwoCircularBars";
import { useSimulator } from "@/context/Simulator";
import { useRouter } from "next/router";

function Index() {
    
    // getting url paramas "id"
    const { id } = useRouter().query;
    // list of asssets from the context
    const { assets, isAssetsLoading } = useSimulator();

    if(isAssetsLoading) return <TwoCircularBars />

    return (
        <BuyOneAsset data={assets[id-1]} />
    );
}

export default Index;