import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create a demo user
  const user = await prisma.user.upsert({
    where: { email: "demo@recommenday.ai" },
    update: {},
    create: {
      email: "demo@recommenday.ai",
      name: "Demo User",
    },
  });

  // Create a demo project
  const project = await prisma.project.upsert({
    where: { apiKey: "demo-api-key-001" },
    update: {},
    create: {
      name: "Demo E-Commerce Store",
      description: "A demo project with sample product data",
      apiKey: "demo-api-key-001",
      userId: user.id,
    },
  });

  // Seed items
  const items = [
    { externalId: "SKU-9281", title: "Wireless Noise-Cancelling Headphones", description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and comfortable over-ear design.", category: "Electronics", tags: ["audio", "premium", "wireless"] },
    { externalId: "SKU-4421", title: "Bluetooth Over-Ear Headphones", description: "High-quality bluetooth headphones with deep bass and crystal clear sound. Perfect for music lovers.", category: "Electronics", tags: ["audio", "bluetooth", "headphones"] },
    { externalId: "SKU-1182", title: "Portable Wireless Speaker", description: "Compact waterproof bluetooth speaker with 360-degree sound. Great for outdoor adventures.", category: "Electronics", tags: ["audio", "portable", "speaker", "wireless"] },
    { externalId: "SKU-3421", title: "Organic Cotton T-Shirt", description: "Sustainably made organic cotton t-shirt. Soft, breathable, and eco-friendly casual wear.", category: "Clothing", tags: ["organic", "casual", "sustainable"] },
    { externalId: "SKU-5543", title: "Smart Fitness Tracker", description: "Advanced fitness tracker with heart rate monitoring, GPS, sleep tracking and 7-day battery life.", category: "Electronics", tags: ["fitness", "wearable", "health"] },
    { externalId: "SKU-7789", title: "Bamboo Cutting Board Set", description: "Premium bamboo cutting board set of 3 sizes. Anti-bacterial, eco-friendly kitchen essential.", category: "Kitchen", tags: ["eco", "cooking", "bamboo"] },
    { externalId: "SKU-2244", title: "Vintage Leather Journal", description: "Handcrafted vintage leather journal with thick recycled paper. Perfect gift for writers.", category: "Stationery", tags: ["premium", "gift", "leather", "journal"] },
    { externalId: "SKU-7832", title: "USB-C Audio Adapter", description: "High-resolution USB-C to 3.5mm audio adapter with built-in DAC for superior sound quality.", category: "Accessories", tags: ["audio", "adapter", "usb-c"] },
    { externalId: "SKU-8912", title: "Running Shoes Pro", description: "Lightweight performance running shoes with responsive cushioning and breathable mesh upper.", category: "Footwear", tags: ["running", "sport", "shoes"] },
    { externalId: "SKU-6634", title: "Stainless Steel Water Bottle", description: "Double-wall insulated stainless steel water bottle. Keeps drinks cold 24h or hot 12h.", category: "Accessories", tags: ["eco", "sport", "hydration"] },
    { externalId: "SKU-3345", title: "Mechanical Gaming Keyboard", description: "RGB mechanical keyboard with Cherry MX switches, programmable keys, and aluminum frame.", category: "Electronics", tags: ["gaming", "keyboard", "mechanical"] },
    { externalId: "SKU-1156", title: "Yoga Mat Premium", description: "Extra thick non-slip yoga mat with alignment lines. Eco-friendly TPE material.", category: "Fitness", tags: ["yoga", "fitness", "eco"] },
    { externalId: "SKU-9987", title: "Espresso Machine Compact", description: "Professional-grade compact espresso machine with milk frother and 15-bar pressure pump.", category: "Kitchen", tags: ["coffee", "espresso", "kitchen"] },
    { externalId: "SKU-4456", title: "Wireless Charging Pad", description: "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek minimalist design.", category: "Electronics", tags: ["wireless", "charging", "phone"] },
    { externalId: "SKU-2278", title: "Eco-Friendly Backpack", description: "Sustainable backpack made from recycled ocean plastic. Water-resistant with laptop compartment.", category: "Accessories", tags: ["eco", "backpack", "sustainable", "travel"] },
  ];

  for (const item of items) {
    await prisma.item.upsert({
      where: { projectId_externalId: { projectId: project.id, externalId: item.externalId } },
      update: { ...item, projectId: project.id },
      create: { ...item, projectId: project.id },
    });
  }

  console.log(`Seeded ${items.length} items for project: ${project.name}`);

  // Seed some rec users
  const recUsers = [
    { externalId: "user_4821", properties: { age: 28, location: "NYC", interests: ["tech", "audio"] }, segments: ["High Value", "Tech Enthusiast"] },
    { externalId: "user_1092", properties: { age: 35, location: "LA", interests: ["fashion", "eco"] }, segments: ["Browser", "Fashion"] },
    { externalId: "user_7723", properties: { age: 42, location: "Chicago", interests: ["premium", "cooking"] }, segments: ["Power User", "Premium"] },
    { externalId: "user_3301", properties: { age: 22, location: "Austin", interests: ["fitness", "sport"] }, segments: ["New User"] },
  ];

  for (const u of recUsers) {
    await prisma.recUser.upsert({
      where: { projectId_externalId: { projectId: project.id, externalId: u.externalId } },
      update: { ...u, projectId: project.id },
      create: { ...u, projectId: project.id },
    });
  }

  console.log(`Seeded ${recUsers.length} users`);
  console.log("Demo project ID:", project.id);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
