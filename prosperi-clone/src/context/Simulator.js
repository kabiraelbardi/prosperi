import { getAllAssets } from "@/services/AssetsService";
import { getUserHoldings } from "@/services/HoldingService";
import { useSession } from "next-auth/react";
import { useEffect } from "react";

const { createContext, useState, useContext } = require("react");

// this context will contains the questions & answers
// done by a user passing the quiz
const SimulatorContext = createContext();

// this context will contains data of answers
// until user give us his email
// if not the context get destroyed
// and no persistence will be done in tha database layer
export const SimulatorProvider = ({children}) => {

    const [assets, setAssets] = useState([]);
    const [holdings, setHoldings] = useState([]);
    const [portfolioValue, setPortfolioValue] = useState(0);
    const [isHoldingsLoading, setIsHoldingsLoading] = useState(true);
    const [isAssetsLoading, setIsAssetsLoading] = useState(true);
    const { data: session, status } = useSession();

    useEffect(() => {
        // if user is authenticated
        // we fetch data
        if(status == "authenticated") {
            // getting all assets
            getAllAssets()
            .then(res => {
                setAssets(res.data);
                setIsAssetsLoading(false)
            })
            .catch(err => {
                console.log(err);
                setIsAssetsLoading(false);
            })
            // getting all user holdings
            getUserHoldings(session.user.name.split('|')[0])
            .then(res => {
                // set Holdings state
                setHoldings(res.data.owned_assets);
                // finish loading 
                setIsHoldingsLoading(false);
                // set portfolio value
                calculatePortfolioValue(res.data.owned_assets);
            })
            .catch(err => {
                console.log(err);
                setIsHoldingsLoading(false);
            })
            
        }
    }, [session])

    function calculatePortfolioValue(ownedAssets) {
        // calculate portfolio value
        let sum = 0;
        // loop on users holdings values
        for (let i = 0; i < ownedAssets.length; i++) {
            sum += ownedAssets[i].value;
        }
        // set the state
        setPortfolioValue(sum);
    }

    function findAssetById(assetId) {
        return assets.find(e => e.id == assetId);
    }

    function findHoldingById(holdingId) {
        return holdings.find(e => e.id == holdingId);
    }

    function findAssetPriceById(assetId) {
        const asset = assets.find(e => e.id == assetId);
        if(asset) return asset.priceInfo.price;
        return undefined;
    }


    return (
        <SimulatorContext.Provider value={
            {
                holdings,
                setHoldings,
                isHoldingsLoading,
                assets,
                setAssets,
                isAssetsLoading,
                portfolioValue,
                findAssetById,
                findAssetPriceById,
                findHoldingById
            }
        }>
            {children}
        </SimulatorContext.Provider>
    )
}

export const useSimulator = _ => useContext(SimulatorContext);