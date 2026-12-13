import type { LonLat } from "./projection";

export type Port = {
  id: string;
  name: string;
  place: string;
  coast: "west" | "east";
  at: LonLat;
  note?: string;
};

// India's 12 major ports (Ministry of Ports, Shipping and Waterways).
export const PORTS: Port[] = [
  { id: "deendayal", name: "Deendayal Port", place: "Kandla, Gujarat", coast: "west", at: [70.22, 23.03], note: "Maritime gateway of western India" },
  { id: "mumbai", name: "Mumbai Port", place: "Mumbai, Maharashtra", coast: "west", at: [72.84, 18.94], note: "Maritime gateway of western India" },
  { id: "jnpa", name: "Jawaharlal Nehru Port", place: "Navi Mumbai, Maharashtra", coast: "west", at: [72.95, 18.95], note: "Major container-handling gateway" },
  { id: "mormugao", name: "Mormugao Port", place: "Goa", coast: "west", at: [73.8, 15.41] },
  { id: "nmpa", name: "New Mangalore Port", place: "Karnataka", coast: "west", at: [74.81, 12.92] },
  { id: "cochin", name: "Cochin Port", place: "Kochi, Kerala", coast: "west", at: [76.27, 9.97] },
  { id: "voc", name: "V.O. Chidambaranar Port", place: "Thoothukudi, Tamil Nadu", coast: "east", at: [78.19, 8.76], note: "Tamil Nadu coast" },
  { id: "chennai", name: "Chennai Port", place: "Chennai, Tamil Nadu", coast: "east", at: [80.3, 13.1], note: "Tamil Nadu coast" },
  { id: "kamarajar", name: "Kamarajar Port", place: "Ennore, Tamil Nadu", coast: "east", at: [80.33, 13.26], note: "Tamil Nadu coast" },
  { id: "vizag", name: "Visakhapatnam Port", place: "Andhra Pradesh", coast: "east", at: [83.29, 17.69], note: "Key to eastern India's maritime trade" },
  { id: "paradip", name: "Paradip Port", place: "Odisha", coast: "east", at: [86.67, 20.26], note: "Handles large volumes of cargo" },
  { id: "kolkata", name: "Syama Prasad Mookerjee Port", place: "Kolkata, West Bengal", coast: "east", at: [88.31, 22.55] },
];

export const portById = (id: string) => PORTS.find((p) => p.id === id)!;

// Sea routes as hand-placed waypoints that stay on water.
const MUMBAI: LonLat = [72.9, 18.9];
const VIA_RED_SEA: LonLat[] = [
  [62, 15], [52, 12.8], [43.4, 12.6], [38.5, 19], [34.5, 26.5], [32.6, 29.8],
  [32.3, 31.4], [26, 33.8], [14, 37.2], [5, 37.6], [-5.6, 36], [-10, 38],
];

export const ROUTES: Record<string, LonLat[]> = {
  rotterdam: [MUMBAI, ...VIA_RED_SEA, [-10.5, 44], [-5, 48.6], [1.5, 50.6], [4.1, 51.95]],
  newyork: [MUMBAI, ...VIA_RED_SEA, [-30, 38.5], [-55, 39.5], [-73.9, 40.5]],
  dubai: [MUMBAI, [64, 21], [58, 24.3], [56.6, 26.4], [55.1, 25.1]],
  jeddah: [MUMBAI, [62, 15], [52, 12.8], [43.4, 12.6], [39.1, 21.5]],
  mombasa: [MUMBAI, [62, 9], [52, 0], [39.8, -4.05]],
  durban: [MUMBAI, [64, 2], [56, -18], [46, -28.5], [31.1, -29.9]],
  santos: [MUMBAI, [64, 2], [56, -18], [46, -28.5], [31.1, -32], [18, -36.5], [0, -32], [-30, -27], [-46.3, -24.1]],
  singapore: [[80.3, 13.1], [88, 8], [95, 7], [98.6, 5], [101, 2.9], [103.8, 1.2]],
  shanghai: [[83.3, 17.6], [90, 10], [95, 7], [98.6, 5], [101, 2.9], [104.2, 1.4], [107, 4], [110.8, 10], [114, 18], [120, 22.4], [123, 27], [122.2, 31.2]],
  tokyo: [[86.7, 20.2], [92, 10], [95, 7], [98.6, 5], [101, 2.9], [104.2, 1.4], [107, 4], [110.8, 10], [114, 18], [124, 24.5], [131, 30.5], [139.8, 35]],
  sydney: [[80.3, 13.1], [88, -2], [100, -25], [115, -38.5], [135, -39], [149, -39], [151.4, -34]],
};

export type Market = { label: string; at: LonLat; route: string };

export const MARKETS: Market[] = [
  { label: "United States", at: [-73.9, 40.5], route: "newyork" },
  { label: "Europe", at: [4.1, 51.95], route: "rotterdam" },
  { label: "Middle East", at: [55.1, 25.1], route: "dubai" },
  { label: "Africa", at: [39.8, -4.05], route: "mombasa" },
  { label: "Asia", at: [122.2, 31.2], route: "shanghai" },
];
