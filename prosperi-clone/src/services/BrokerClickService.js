/**
 * 
 * @param {string} user_id
 * @returns 
 */
export async function addUserBrokerLinkClicked(user_id) {
    const response = await fetch('/api/broker-visitors', {
        method: 'POST',
        body: JSON.stringify({user_id}),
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