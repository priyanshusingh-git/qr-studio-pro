export const validateURL = (url) => {
    if (!url) return false;
    try { new URL(url); return true; } catch { return false; }
};

export const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validatePhone = (phone) =>
    /^\+?[0-9\s\-().]{7,20}$/.test(phone);

export const validateLatitude = (lat) => {
    const n = parseFloat(lat);
    return !isNaN(n) && n >= -90 && n <= 90;
};

export const validateLongitude = (lon) => {
    const n = parseFloat(lon);
    return !isNaN(n) && n >= -180 && n <= 180;
};

export const validateCryptoAddress = (addr) =>
    addr && addr.length >= 20;
