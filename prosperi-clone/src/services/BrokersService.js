/**
 * This function is used to fetch brokers affiliate link
 * @returns response status
 */
export async function getBrokerAffiliateLinkByCountryCode(country_code) {
    // sending the get request to BENZINGA API
    const response = await fetch(`/api/brokers/${country_code}`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}