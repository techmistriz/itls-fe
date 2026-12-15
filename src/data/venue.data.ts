import type { VenueImage, VenueInfo } from "@/src/types";

export const venueImages: VenueImage[] = [
  {
    src: "/shangri-la-hotel-bengaluru.jpg",
    alt: "Palace Rd, Abshot Layout, Vasanth Nagar",
  },
  {
    src: "/shangri-la-hotel-bengaluru-2.jpg",
    alt: "Shangri-La, Bengaluru",
  },
];

export const venueInfo: VenueInfo = {
  name: "Shangri-La, Bengaluru",
  address: "Palace Rd, Abshot Layout, Vasanth Nagar",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Shangri-La+Bengaluru,+Palace+Road,+Abshot+Layout,+Vasanth+Nagar,+Bengaluru&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Shangri-La+Bengaluru,+Palace+Road,+Abshot+Layout,+Vasanth+Nagar,+Bengaluru",
};
