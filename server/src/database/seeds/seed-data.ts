// Data copied verbatim from the original Next.js site:
//   components/product-categories.tsx, app/products/[slug]/page.tsx,
//   components/brands-we-service.tsx, components/trusted-by-leaders.tsx
// Image paths point at files served from server/uploads.

const u = (file: string) => `/uploads/${file}`;

export const categories = [
  {
    title: "Touch POS",
    products: [
      { name: "Android Based Touch Pos", image: u("android-touch-pos.png"), slug: "android-touch-pos" },
      { name: "Windows Based Touch Pos", image: u("windows-touch-pos.png"), slug: "windows-touch-pos" },
      { name: "Hand Held Touch Pos", image: u("handheld-touch-pos.png"), slug: "handheld-touch-pos" },
    ],
  },
  {
    title: "Printers",
    products: [
      { name: "Label Printers", image: u("label-printer.png"), slug: "label-printers" },
      { name: "Thermal Receipt Printers", image: u("thermal-rexeipt-printer.jpg"), slug: "thermal-receipt-printers" },
      { name: "POS DMP Printers", image: u("pos-dmp-printer.png"), slug: "pos-dmp-printers" },
      { name: "Mobile Printer", image: u("mobile-printer.jpeg"), slug: "mobile-printers" },
    ],
  },
  {
    title: "Scanners",
    products: [
      { name: "1D Scanners", image: u("1d-barcode-scanner.png"), slug: "1d-scanners" },
      { name: "2D Scanner", image: u("2d-barcode-scanner.png"), slug: "2d-scanners" },
      { name: "Omni Scanner", image: u("omni-directional-scanner.png"), slug: "omni-scanners" },
    ],
  },
  {
    title: "Keyboards",
    products: [
      { name: "Champ Keyboard", image: u("champion-keyboard-mouse.png"), slug: "champ-keyboards" },
      { name: "Mechanical Keyboard", image: u("mechanical-keyboard.png"), slug: "mechanical-keyboards" },
      { name: "Keyboard & Mouse Combo", image: u("keyboard-mouse-combo.png"), slug: "keyboard-mouse-combo" },
      { name: "Platina Wireless Mechanical Keyboard", image: u("platina-keyboard.png"), slug: "wireless-keyboards" },
    ],
  },
  {
    title: "Consumable Items",
    products: [
      { name: "Thermal Paper", image: u("thermalaper.jpg"), slug: "thermal-paper" },
      { name: "Barcode Label", image: u("barcode label.webp"), slug: "barcode-labels" },
      { name: "Wax Ribbon", image: u("wax_ribbon.jpg"), slug: "wax-ribbons" },
      { name: "Ribbon Cartridge", image: u("ribbon cartridge.webp"), slug: "ribbon-cartridges" },
    ],
  },
];

export const productPages = [
  {
    slug: "android-touch-pos",
    title: "Android Based Touch POS Systems",
    description: "Professional Android-based point of sale systems from leading brands",
    items: [
      {
        name: "Samsung Android POS Terminal",
        brand: "Samsung",
        image: u("samsung-android-pos.png"),
        price: "₹45,000",
        rating: 4.8,
        features: ['15.6" Touch Display', "Android 11", "4GB RAM", "64GB Storage", "Dual Screen Support"],
      },
      {
        name: "Dell OptiPlex Android POS",
        brand: "Dell",
        image: u("dell-android-pos.png"),
        price: "₹52,000",
        rating: 4.7,
        features: ['17" Touch Display', "Android 12", "6GB RAM", "128GB Storage", "Built-in Printer"],
      },
      {
        name: "HP Android Touch Terminal",
        brand: "HP",
        image: u("hp-android-pos.png"),
        price: "₹38,000",
        rating: 4.6,
        features: ['14" Touch Display', "Android 10", "4GB RAM", "32GB Storage", "WiFi & Bluetooth"],
      },
      {
        name: "Lenovo Android POS System",
        brand: "Lenovo",
        image: u("lenovo-android-pos.png"),
        price: "₹41,000",
        rating: 4.5,
        features: ['15" Touch Display', "Android 11", "4GB RAM", "64GB Storage", "Multiple Ports"],
      },
    ],
  },
  {
    slug: "windows-touch-pos",
    title: "Windows Based Touch POS Systems",
    description: "Powerful Windows-based point of sale systems for enterprise use",
    items: [
      {
        name: "Dell OptiPlex Windows POS",
        brand: "Dell",
        image: u("dell-windows-pos.png"),
        price: "₹65,000",
        rating: 4.9,
        features: ['19" Touch Display', "Windows 11 Pro", "8GB RAM", "256GB SSD", "Intel i5 Processor"],
      },
      {
        name: "HP EliteOne Windows Terminal",
        brand: "HP",
        image: u("hp-windows-pos.png"),
        price: "₹58,000",
        rating: 4.8,
        features: ['17" Touch Display', "Windows 10 Pro", "8GB RAM", "128GB SSD", "Built-in Scanner"],
      },
      {
        name: "Lenovo ThinkCentre POS",
        brand: "Lenovo",
        image: u("lenovo-windows-pos.png"),
        price: "₹62,000",
        rating: 4.7,
        features: ['18" Touch Display', "Windows 11", "6GB RAM", "256GB SSD", "Multiple USB Ports"],
      },
    ],
  },
  {
    slug: "label-printers",
    title: "Label Printers",
    description: "High-quality label printers for various business applications",
    items: [
      {
        name: "Zebra ZD420 Label Printer",
        brand: "Zebra",
        image: u("zebra-label-printer.png"),
        price: "₹18,000",
        rating: 4.8,
        features: ['4" Print Width', "203 DPI", "USB & Ethernet", "Direct Thermal", "Easy Loading"],
      },
      {
        name: "TSC TE200 Label Printer",
        brand: "TSC",
        image: u("tsc-label-printer.png"),
        price: "₹15,000",
        rating: 4.6,
        features: ['4" Print Width', "203 DPI", "USB Connection", "Thermal Transfer", "Compact Design"],
      },
      {
        name: "Honeywell PC42t Printer",
        brand: "Honeywell",
        image: u("honeywell-label-printer.png"),
        price: "₹22,000",
        rating: 4.7,
        features: ['4" Print Width', "203 DPI", "USB & Serial", "Thermal Transfer", "Media Sensor"],
      },
    ],
  },
];

// Order matters: rendered in rows of 6, the last row (2 logos) starts at column 2 on desktop.
export const serviceBrands = [
  { name: "Samsung", logo: u("samsung-logo.png") },
  { name: "Xiaomi", logo: u("xiaomi-mi-logo-orange.png") },
  { name: "Simplicity", logo: u("vmart.png") },
  { name: "JBL", logo: u("jbl-orange-logo.png") },
  { name: "Dell", logo: u("dell-logo-blue.png") },
  { name: "Symphony", logo: u("Symphony.jpg") },
  { name: "ASUS", logo: u("asus_logo.png") },
  { name: "Acer", logo: u("V2_Logo_2022_-_present.png") },
  { name: "Hitachi", logo: u("hitachi-inspire-logo.png") },
  { name: "HP", logo: u("hp.png") },
  { name: "Lenovo", logo: u("lenovo.png") },
  { name: "Amazon", logo: u("amazon.jpg") },
  { name: "Razorpay", logo: u("razorpay.png") },
  { name: "TVS Electronics", logo: u("tvs-electronics-logo-blue.png") },
];

// Names/logos kept exactly as in the original (they are used for alt text).
export const trustedBrands = [
  { name: "Acer", logo: u("vmart.png") },
  { name: "Samsung", logo: u("dell.png") },
  { name: "Xiaomi", logo: u("samsung-logo.png") },
  { name: "Snapdeal", logo: u("mi.png") },
  { name: "Dell", logo: u("hitachi-inspire-logo.png") },
  { name: "ASUS", logo: u("jbl-orange-logo.png") },
  { name: "Adobe", logo: u("Symphony.jpg") },
  { name: "HP", logo: u("hp.png") },
  { name: "Amazon", logo: u("razorpay.png") },
  { name: "Hitachi", logo: u("tvs-electronics-logo-blue.png") },
  { name: "Lenovo", logo: u("lenovo.png") },
];
