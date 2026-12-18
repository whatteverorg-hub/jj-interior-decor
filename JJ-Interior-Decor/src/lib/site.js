export const PHONE = "919865785360";
export const DISPLAY_PHONE = "+91 98657 85360";
export const ADDRESS = "Royal Ave, Dheeran Nagar Extension, Dheeran Nagar, Karumandapam, Tiruchirappalli, Adavathur, Tamil Nadu 620102";
export const whatsapp = (message = "Hello, I visited your website and would like to enquire about your interior design services.") =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
export const mapUrl = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(ADDRESS);
export const mapEmbedUrl = "https://maps.google.com/maps?q=" + encodeURIComponent(ADDRESS) + "&t=&z=16&ie=UTF8&iwloc=&output=embed";
