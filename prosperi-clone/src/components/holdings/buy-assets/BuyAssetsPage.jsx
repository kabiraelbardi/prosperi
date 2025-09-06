import { useMemo } from "react";
import CustomTabs from "../../shared/CustomTabs";
import { VStack } from "@chakra-ui/react";
import HoldingItem from "../your-holdings/HoldingItem";
import ListOfDivs from "@/components/shared/skeletons/ListOfDivs";
import { useSimulator } from "@/context/Simulator";
import { useTranslation } from "@/context/Translation";

function BuyAssetsPage() {

    // simulator data context
    const { assets, setAssets, isAssetsLoading } = useSimulator();
    const { t } = useTranslation();

    const data = useMemo(() => {
        if(t) return [
            {
                tabName: t['buy_shares'],
                content: (
                    <VStack margin="0px 0px 20px 0px">
                    {assets.map( (e, k) => {
                        if(e.type == "stock") return (
                            <HoldingItem gotoUrl={"/simulator/buy-assets/"+(k+1)} data={e} />
                        )
                    })}
                    </VStack>
                ),
            },
            {
                tabName: t['buy_crypto'],
                content: (
                    <VStack margin="0px 0px 20px 0px">
                    {assets.map( (e, k) => {
                        if(e.type == "crypto") return (
                            <HoldingItem gotoUrl={"/simulator/buy-assets/"+(k+1)} data={e} />
                        )
                    })}
                    </VStack>
                ),
            }
        ];
    }, [assets, t]);

    if(isAssetsLoading) return <ListOfDivs number={10} height={50} />

    return (
        <CustomTabs data={data} />
    );
}

export default BuyAssetsPage;