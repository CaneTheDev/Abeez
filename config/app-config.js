// Application Configuration
const APP_CONFIG = {
  // WhatsApp Configuration
  whatsapp: {
    phoneNumber: '2347049697710', // Store WhatsApp number
    countryCode: '234'
  },
  
  // Store Information
  store: {
    name: 'Abeez Ventures',
    tagline: 'The Ultimate Bed Spread Collection',
    currency: '₦',
    currencyCode: 'NGN'
  },
  
  // Image paths
  images: {
    basePath: 'images/',
    webImages: 'web-images/'
  },
  
  // Categories
  categories: [
    { id: 'Bedspread', name: 'Bedspread', image: 'web-images/Bedspread.png' },
    { id: 'Pillowcase', name: 'Pillowcase', image: 'web-images/Pillowcase.png' },
    { id: 'Blanket', name: 'Blanket', image: 'web-images/blankets.png' }
  ],
  
  // Local Storage Keys
  storage: {
    cartItems: 'cartItems',
    itemDetails: 'itemDetails'
  },
  
  // UI Settings
  ui: {
    notificationDuration: 2000, // milliseconds
    notificationFadeOut: 500 // milliseconds
  }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = APP_CONFIG;
}
