/**
 * This function is used to get All assets in database
 * @param user_id: string
 * @returns response status
 */
export async function getUserHoldings(user_id) {
    const response = await fetch(`/api/holdings/${user_id}`);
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
 * This function let us update/insert the user's holdings
 * @param {string} user_id : 
 * @param {number} id :
 * @param {string} symbol_name :
 * @param {string} name :
 * @param {string} type :
 * @param {string} logo :
 * @param {number} quantity :
 * @param {number} value :
 * @param {number} last_buy_at_price :
 * @returns 
 */
export async function buyUserHoldings(user_id, id, symbol_name, name, type, logo, quantity, value, last_buy_at_price) {
    const response = await fetch(`/api/holdings/${user_id}/buy`, {
        method: 'POST',
        body: JSON.stringify({id, symbol_name, name, type, logo, quantity, value, last_buy_at_price}),
        headers: {
            'Content-Type': "application/json"
        }
    });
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
 * This function let us update/insert the user's holdings
 * @param {string} user_id : 
 * @param {string} id :
 * @param {string} symbol_name :
 * @param {string} name :
 * @param {string} type :
 * @param {string} logo :
 * @param {string} quantity :
 * @param {string} value :
 * @param {string} percentile_change :
 * @returns 
 */
export async function sellUserHoldings(user_id, id, symbol_name, name, type, logo, quantity, value) {
    const response = await fetch(`/api/holdings/${user_id}/sell`, {
        method: 'POST',
        body: JSON.stringify({id, symbol_name, name, type, logo, quantity, value}),
        headers: {
            'Content-Type': "application/json"
        }
    });
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}