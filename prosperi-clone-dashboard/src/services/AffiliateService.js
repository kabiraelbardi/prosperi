/**
 * This function is used to get affiliate partener infos
 * @returns response status
 */
export async function getAffiliate() {
    const response = await fetch(`/api/affiliate`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data.data;
}

/**
 * This function is used to get All users submited quizes in database
 * @param: name: string
 * @param: link : string
 * @param: countrie: string[]
 * @returns response status
 */
export async function addAffiliate(name, link, countries) {
    const response = await fetch('/api/affiliate', {
        method: 'POST',
        body: JSON.stringify({name, link, countries}),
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
 * This function is used to get All users submited quizes in database
 * @param: name: string
 * @param: link : string
 * @param: countries : string[]
 * @returns response status
 */
export async function updateAffiliate(id, name, link, countries) {
    const response = await fetch(`/api/affiliate/${id}`, {
        method: 'PUT',
        body: JSON.stringify({name, link, countries}),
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
 * This function is used to get All users submited quizes in database
 * @param: name: string
 * @param: link : string
 * @returns response status
 */
export async function deleteAffiliate(id) {
    const response = await fetch(`/api/affiliate/${id}`, {
        method: 'DELETE',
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
 * This function is used to get the users who clicked the broker link
 * @returns response status
 */
export async function getUsersAffiliateClickers() {
    const response = await fetch(`/api/affiliate/users`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}
