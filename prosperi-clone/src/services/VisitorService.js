/**
 * This function is used to get location data about a page visitor
 * @returns response status
 */
export async function getVisitorLocationData() {
    const response = await fetch(`http://www.geoplugin.net/json.gp`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return {
        city: data.geoplugin_city,
        country: data.geoplugin_countryName,
        country_code: data.geoplugin_countryCode,
        region: data.geoplugin_region,
        time_zone: data.geoplugin_timezone,
        latitude: data.geoplugin_latitude,
        longitude: data.geoplugin_longitude,
    };
}

/**
 * 
 * @param {string} city 
 * @param {string} country 
 * @param {string} region 
 * @param {string} time_zone 
 * @param {string} latitude 
 * @param {string} longitude 
 * @returns 
 */
export async function addVisitorLocationData(channel, city, country, region, time_zone, latitude, longitude) {
    const response = await fetch('/api/visitors', {
        method: 'POST',
        body: JSON.stringify({channel, city, country, region, time_zone, latitude, longitude}),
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