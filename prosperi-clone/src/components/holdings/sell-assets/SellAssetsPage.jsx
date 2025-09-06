import { useMemo } from "react";
import CustomTabs from "../../shared/CustomTabs";
import { VStack } from "@chakra-ui/react";
import HoldingItem from "../your-holdings/HoldingItem";
import ListOfDivs from "@/components/shared/skeletons/ListOfDivs";
import { useSimulator } from "@/context/Simulator";
import { useTranslation } from "@/context/Translation";

function SellAssetsPage() {

    // simulator data context
    const { holdings, setHoldings, isHoldingsLoading } = useSimulator();
    const { t } = useTranslation();

    const data = useMemo(() => { 
        if(t) return [
            {
                tabName: t['sell_shares'],
                content: (
                    <VStack margin="10px 0px 20px 0px">
                    {holdings.map( (e, k) => {
                        if(e.type == "stock") return (
                            <HoldingItem key={k} data={e} gotoUrl={"/simulator/sell-assets/"+(e.id)} withDetails />
                        )
                    })}
                    </VStack>
                ),
            },
            {
                tabName: t['sell_crypto'],
                content: (
                    <VStack margin="10px 0px 20px 0px">
                    {holdings.map( (e, k) => {
                        if(e.type == "crypto") return (
                            <HoldingItem key={k} data={e} gotoUrl={"/simulator/sell-assets/"+(e.id)} withDetails />
                        )
                    })}
                    </VStack>
                ),
            }
        ]
    }, [holdings, t]);

    if(isHoldingsLoading) return <ListOfDivs number={10} height={50} />

    return (
        <CustomTabs data={data} />
    );
}

export default SellAssetsPage;