/**
 * This function is used to get a limit of new
 * from Benzinga.com API
 * @returns response status
 */
export async function getNewsFromBenzinga(limit) {
    // loading BENZINGA_API_KEY from environment variables
    const BENZINGA_API_KEY = process.env.BENZINGA_API_KEY;
    // sending the get request to BENZINGA API
    const response = await fetch(`https://api.benzinga.com/api/v2/news?pageSize=${limit}&token=${BENZINGA_API_KEY}`, {
        headers: {
            'Accept': "application/json"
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
 * This function is used to get a limit of new
 * from Benzinga.com API
 * @returns response status
 */
export async function getNewsFromGNews(keyword, language) {
    // loading BENZINGA_API_KEY from environment variables
    const NEWS_API_KEY = process.env.NEWS_API_KEY;
    // sending the get request to BENZINGA API
    const response = await fetch(`https://gnews.io/api/v4/top-headlines?q=${keyword}&lang=${language}&apikey=${NEWS_API_KEY}`, {
        headers: {
            'Accept': "application/json"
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
 * This function is used to fetch news data from our Database
 * @returns response status
 */
export async function getNews(pageNumber=0, limit=5, language='en') {
    // sending the get request to BENZINGA API
    const response = await fetch(`/api/digests?page=${pageNumber}&limit=${limit}&lang=${language}`, {
        headers: {
            'Accept': "application/json"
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