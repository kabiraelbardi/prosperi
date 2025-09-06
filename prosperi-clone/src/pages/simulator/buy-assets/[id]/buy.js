import BuyNowPage from "@/components/holdings/buy-assets/BuyNowPage";
import TwoCircularBars from "@/components/shared/loading/TwoCircularBars";
import { useSimulator } from "@/context/Simulator";
import { useRouter } from "next/router";

function BuyAsset() {

    // getting url paramas "id"
    const { id } = useRouter().query;
    // list of asssets from the context
    const { assets, isAssetsLoading } = useSimulator();

    if(isAssetsLoading) return <TwoCircularBars />

    return (
        <BuyNowPage data={assets[id-1]} />
    );
}

export default BuyAsset;