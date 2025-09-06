export function storeLSData(key, value) {
    localStorage.setItem(key, value);
}

export function fetchLSData(key) {
    return localStorage.getItem(key);
}

export function destroyLSData(key) {
    localStorage.removeItem(key);
}