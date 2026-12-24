const CONFIG = {
    get referralDiscounts() {
        const stored = localStorage.getItem('shuttle_referral_codes');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                // Backwards-compatible: if localStorage still has an array, map each to discountPerTube
                if (Array.isArray(parsed)) {
                    return Object.fromEntries(parsed.map(code => [code, this.discountPerTube]));
                }
                if (parsed && typeof parsed === 'object') {
                    return parsed;
                }
            } catch (e) {
                console.warn('Invalid shuttle_referral_codes in localStorage:', e);
            }
        }
        return {
            "ChiaSS": 5.00,
            "BadmintonKing": 2.00,
            "UTARStaff": 2.00,
            "SmashFest": 2.00
        };
    },
    get validReferralCodes() {
        return Object.keys(this.referralDiscounts);
    },
    discountPerTube: 2.00 // Default fallback RM discount per tube
};