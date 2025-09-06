

/**
* This function is used to get All assets in database
 * @returns response status
 */
export async function getAllAssets() {
    const response = await fetch(`/api/assets/all`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}


/**
 * This function is used to update assets information based on
 * Real Time stock/crypto infos from an external api
 * @returns response status
 */
export async function getMarketStackAssetData(symbol) {
    // market stack api key
    const MARKET_STACK_API_KEY = process.env.MARKET_STACK_API_KEY;
    const response = await fetch(`http://api.marketstack.com/v1/eod?access_key=${MARKET_STACK_API_KEY}&symbols=${symbol}`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}


