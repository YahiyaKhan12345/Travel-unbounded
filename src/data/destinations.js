export const destinations = [
  {
    id: 1,
    name: "Kerala",
    country: "India",
    image: "https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Experience the serene backwaters, lush tea plantations, and pristine beaches of God's Own Country.",
    price: 25000,
    category: "india",
  },
  {
    id: 2,
    name: "Himachal Pradesh",
    country: "India",
    image: "https://images.pexels.com/photos/1574843/pexels-photo-1574843.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Discover snow-capped mountains, ancient temples, and adventure sports in the heart of the Himalayas.",
    price: 30000,
    category: "india",
  },
  {
    id: 3,
    name: "Ladakh",
    country: "India",
    image: "https://images.pexels.com/photos/2104882/pexels-photo-2104882.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Journey through the land of high passes — dramatic landscapes, Buddhist monasteries, and crystal-clear lakes.",
    price: 45000,
    category: "india",
  },
  {
    id: 4,
    name: "Andaman",
    country: "India",
    image: "https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Dive into turquoise waters, explore coral reefs, and relax on untouched white-sand beaches.",
    price: 35000,
    category: "india",
  },
  {
    id: 5,
    name: "Goa",
    country: "India",
    image: "https://images.pexels.com/photos/1078983/pexels-photo-1078983.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Sun, sand, and vibrant nightlife — experience the perfect blend of Portuguese heritage and Indian culture.",
    price: 20000,
    category: "india",
  },
  {
    id: 6,
    name: "Kenya",
    country: "Kenya",
    image: "https://images.pexels.com/photos/667205/pexels-photo-667205.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Witness the Great Migration, spot the Big Five, and experience the magic of the Masai Mara at dawn.",
    price: 150000,
    category: "international",
  },
  {
    id: 7,
    name: "Vietnam",
    country: "Vietnam",
    image: "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Cruise Ha Long Bay, explore ancient towns, and savour world-class street food in this Southeast Asian gem.",
    price: 85000,
    category: "international",
  },
  {
    id: 8,
    name: "Tanzania",
    country: "Tanzania",
    image: "https://images.pexels.com/photos/3935702/pexels-photo-3935702.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "From the Serengeti plains to Zanzibar beaches — Tanzania offers the ultimate African adventure.",
    price: 175000,
    category: "international",
  },
  {
    id: 9,
    name: "Iceland",
    country: "Iceland",
    image: "https://images.pexels.com/photos/2113566/pexels-photo-2113566.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Chase the Northern Lights, soak in geothermal springs, and explore volcanic landscapes like nowhere else on Earth.",
    price: 200000,
    category: "international",
  },
  {
    id: 10,
    name: "Sri Lanka",
    country: "Sri Lanka",
    image: "https://images.pexels.com/photos/4366062/pexels-photo-4366062.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Discover ancient ruins, lush tea estates, wildlife safaris, and golden beaches on this tropical island.",
    price: 55000,
    category: "international",
  },
];

export const indiaDestinations = destinations.filter(
  (d) => d.category === "india"
);

export const internationalDestinations = destinations.filter(
  (d) => d.category === "international"
);
