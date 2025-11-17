import { db } from "./db";
import { services, styles } from "@shared/schema";

const servicesData = [
  { name: "Haircut", type: "haircut", description: "Professional styling", iconUrl: "/haircut-icon.png" },
  { name: "Beard", type: "beard", description: "Grooming & styling", iconUrl: "/beard-icon.png" },
  { name: "Hair & Beard Color", type: "color", description: "Expert coloring", iconUrl: "/color-icon.png" },
  { name: "Massage", type: "massage", description: "Relaxation therapy", iconUrl: "/massage-icon.png" },
  { name: "Face Wash", type: "facewash", description: "Skincare treatment", iconUrl: "/facewash-icon.png" },
];

const stylesData = [
  // Haircut styles
  { serviceType: "haircut", name: "Classic Fade", description: "Timeless short sides with textured top", price: 500, imageUrl: "/haircut-fade.png" },
  { serviceType: "haircut", name: "Pompadour", description: "Sleek and voluminous swept back style", price: 700, imageUrl: "/haircut-pompadour.png" },
  { serviceType: "haircut", name: "Buzz Cut", description: "Clean and minimalist short cut", price: 300, imageUrl: "/haircut-buzz.png" },
  { serviceType: "haircut", name: "Textured Crop", description: "Modern messy fringe style", price: 600, imageUrl: "/haircut-crop.png" },
  
  // Beard styles
  { serviceType: "beard", name: "Full Beard", description: "Complete beard shaping and styling", price: 300, imageUrl: "/beard-full.png" },
  { serviceType: "beard", name: "Goatee", description: "Classic chin and mustache styling", price: 250, imageUrl: "/beard-goatee.png" },
  { serviceType: "beard", name: "Stubble", description: "Short even facial hair trim", price: 200, imageUrl: "/beard-stubble.png" },
  { serviceType: "beard", name: "Mustache", description: "Upper lip grooming", price: 150, imageUrl: "/beard-mustache.png" },
  
  // Color styles
  { serviceType: "color", name: "Brown Balayage", description: "Natural-looking brown highlights", price: 2500, imageUrl: "/color-balayage.png" },
  { serviceType: "color", name: "Platinum Blonde", description: "Full platinum blonde color", price: 3000, imageUrl: "/color-blonde.png" },
  { serviceType: "color", name: "Ash Gray", description: "Contemporary silver highlights", price: 2800, imageUrl: "/color-gray.png" },
  { serviceType: "color", name: "Hair & Beard Match", description: "Coordinated hair and beard coloring", price: 3500, imageUrl: "/color-matched.png" },
  
  // Massage styles
  { serviceType: "massage", name: "Head Massage", description: "Relaxing scalp massage therapy", price: 400, imageUrl: "/massage-head.png" },
  { serviceType: "massage", name: "Shoulder & Neck", description: "Upper body tension relief", price: 600, imageUrl: "/massage-shoulder.png" },
  { serviceType: "massage", name: "Hot Stone", description: "Luxurious heated stone therapy", price: 1000, imageUrl: "/massage-stone.png" },
  
  // Face wash styles
  { serviceType: "facewash", name: "Facial Cleansing", description: "Gentle foam face wash treatment", price: 350, imageUrl: "/facewash-cleansing.png" },
  { serviceType: "facewash", name: "Deep Cleanse", description: "Pore cleansing exfoliation", price: 500, imageUrl: "/facewash-deep.png" },
  { serviceType: "facewash", name: "Charcoal Mask", description: "Detoxifying charcoal treatment", price: 600, imageUrl: "/facewash-charcoal.png" },
  { serviceType: "facewash", name: "Cucumber Refresh", description: "Hydrating cucumber facial", price: 450, imageUrl: "/facewash-cucumber.png" },
];

async function seed() {
  console.log("Seeding database...");
  
  // Check if services already exist
  const existingServices = await db.select().from(services);
  
  if (existingServices.length > 0) {
    console.log("Database already seeded. Skipping...");
    return;
  }
  
  // Insert services
  const insertedServices = await db.insert(services).values(servicesData).returning();
  console.log(`Inserted ${insertedServices.length} services`);
  
  // Create a map of service type to service id
  const serviceMap = new Map(insertedServices.map(s => [s.type, s.id]));
  
  // Insert styles with correct service IDs
  const stylesWithServiceIds = stylesData.map(style => ({
    serviceId: serviceMap.get(style.serviceType)!,
    name: style.name,
    description: style.description,
    price: style.price,
    imageUrl: style.imageUrl,
  }));
  
  const insertedStyles = await db.insert(styles).values(stylesWithServiceIds).returning();
  console.log(`Inserted ${insertedStyles.length} styles`);
  
  console.log("Database seeded successfully!");
}

seed()
  .catch((error) => {
    console.error("Error seeding database:", error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
