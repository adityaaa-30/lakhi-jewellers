import type { Business } from "@/types/business";

// Add only real businesses you have permission to list.
// Copy this template for each new salon. All lines below are comments/examples.
// Google Maps se exact salon location open karke coordinates copy karein:
// desktop par pin par right-click karein; mobile par location ko long-press karein.
// Jo do numbers milte hain, unmein pehla latitude (lat), doosra longitude (lng) hota hai.
// Example coordinates dummy hain: inhe apne salon ke asli coordinates se replace karein.
// Photo ke liye image file public/images/ folder mein rakhein, phir image field mein /images/file-name.jpg likhein.
// {
//   id: "unique-business-id",
//   name: "Business name",
//   category: "unisex",
//   address: "Full street address and locality",
//   phone: "+919876543210",
//   googleMapsUrl: "https://maps.app.goo.gl/REAL_LINK", // Google Maps ka Share link; Directions button ke liye.
//   coordinates: {
//     lat: 22.9000, // Google Maps se copy ki hui asli latitude daalein.
//     lng: 88.4200, // Google Maps se copy ki hui asli longitude daalein.
//   }, // Nearest salons ka distance nikalne ke liye dono coordinates zaroori hain.
//   openingHours: "10 AM – 8 PM",
//   image: "/images/your-salon.jpg", // Optional: public/images/your-salon.jpg file ka path.
//   description: "A short description of services.",
//   eligibleServices: ["Facial", "Bridal makeup"], // Optional, as stated on the coupon.
//   partnerDescription: "Optional information for coupon holders.",
// }

export const businesses: Business[] = [
  {
    id: "salon-002",
    name: "Royal Beauty Salon",
    category: "unisex",
    address: "Kolkata, West Bengal",
    phone: "+919876543210",
    // Maps link Directions button kholta hai; isse distance calculate nahi hota.
    // googleMapsUrl: "https://maps.app.goo.gl/your-real-link",
    // Nearest salons ke distance ke liye Google Maps se is salon ke asli lat/lng copy karke neeche add karein.
    // Coordinates nahi honge to is salon ka distance calculate nahi ho paayega.
    // coordinates: { lat: 22.9000, lng: 88.4200 }, // Example only; asli values se replace karein.
    // Photo add karne ke liye file public/images/ mein rakhein aur neeche wali line uncomment karein.
    // image: "/images/royal-beauty-salon.jpg",
    image: "/images/demo-salon.svg", // Temporary demo visual; replace with the salon's real photo later.
    eligibleServices: ["Facial", "Bridal Makeup"],
  },
];

