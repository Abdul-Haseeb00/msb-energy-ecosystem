import mongoose from "mongoose";
import Product from "../models/product.js";
import { v2 as cloudinary } from "cloudinary";
import { readdirSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = resolve(__dirname, "..");        // one level up from scripts/
dotenv.config({ path: resolve(rootDir, ".env") });

// Use the Cloudinary config from your config file
import "../config/Cloudinary.js";   // adjust path as needed

// ─── MongoDB connection ─────────────────────────────────────────────────
const MONGODB_URI = "mongodb://localhost:27017/econLPG";

// ─── Product data ──────────────────────────────────────────────────────
const productData = [
  {
    name: "6kg Domestic Cylinder",
    description: "Compact 6kg LPG cylinder ideal for small households and camping.",
    category: "Domestic",
    capacityKg: 6,
    cylinderPrice: 2800,
    deliveryCharges: 250,
    exchangePrice: 800,
    sku: "DOM-6KG-001",
    stockFull: 100,
    stockEmpty: 20,
    lowStockThreshold: 5,
    allowRefill: true,
    allowExchange: true,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isHot: false,
    status: "Available",
    isActive: true,
  },
  {
    name: "11.8kg Domestic Cylinder",
    description: "Standard 11.8kg cylinder for everyday household use.",
    category: "Domestic",
    capacityKg: 11.8,
    cylinderPrice: 4500,
    deliveryCharges: 300,
    exchangePrice: 1200,
    sku: "DOM-11.8KG-002",
    stockFull: 200,
    stockEmpty: 30,
    lowStockThreshold: 10,
    allowRefill: true,
    allowExchange: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isHot: true,
    status: "Available",
    isActive: true,
  },
  {
    name: "15kg Domestic Cylinder",
    description: "Large 15kg LPG cylinder for high‑consumption homes.",
    category: "Domestic",
    capacityKg: 15,
    cylinderPrice: 5800,
    deliveryCharges: 350,
    exchangePrice: 1500,
    sku: "DOM-15KG-003",
    stockFull: 150,
    stockEmpty: 25,
    lowStockThreshold: 8,
    allowRefill: true,
    allowExchange: true,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    isHot: false,
    status: "Available",
    isActive: true,
  },
  {
    name: "45kg Commercial Cylinder",
    description: "Industrial 45kg LPG cylinder for restaurants and businesses.",
    category: "Commercial",
    capacityKg: 45,
    cylinderPrice: 12000,
    deliveryCharges: 500,
    exchangePrice: 4000,
    sku: "COM-45KG-004",
    stockFull: 80,
    stockEmpty: 15,
    lowStockThreshold: 5,
    allowRefill: true,
    allowExchange: true,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isHot: false,
    status: "Available",
    isActive: true,
  },
];

// ─── Helper: upload a single image to Cloudinary ────────────────────────
async function uploadImage(filePath, folder = "lpg-products") {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: "image",
    });
    return result.secure_url;
  } catch (err) {
    console.error(`  ❌ Failed to upload ${filePath}: ${err.message}`);
    return null;
  }
}

// ─── Main seed function ─────────────────────────────────────────────────
async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing products with same category + capacity
    for (const prod of productData) {
      await Product.deleteMany({
        category: prod.category,
        capacityKg: prod.capacityKg,
      });
    }
    console.log("🧹 Removed conflicting existing products");

    // Prepare seed images directory
    const imagesDir = resolve(rootDir, "seed-images");

    // 🔥 CORRECTED map: keys are the numeric string (no "kg")
    const imageMap = {
      "6": "6kg.png",
      "11.8": "11.8kg.jpg",   // still JPG – change to .png if you have PNG
      "15": "15kg.png",
      "45": "45kg.png",
    };

    for (const prod of productData) {
      const key = prod.capacityKg.toString();   // "6", "11.8", "15", "45"
      const imageFileName = imageMap[key] || `${key}kg.png`; // fallback to PNG now
      const imagePath = resolve(imagesDir, imageFileName);

      if (existsSync(imagePath)) {
        console.log(`📷 Uploading image for ${prod.name}...`);
        const url = await uploadImage(imagePath);
        if (url) {
          prod.images = [url];
          console.log(`   ✅ Uploaded: ${url}`);
        } else {
          prod.images = [];
        }
      } else {
        console.log(`⏭️  No image found for ${prod.name} (${imagePath}), skipping upload.`);
        prod.images = [];
      }
    }

    // Insert all products
    const created = await Product.insertMany(productData);
    console.log(`\n🌱 Seeded ${created.length} products successfully:`);
    created.forEach((p) =>
      console.log(`  - ${p.name} (${p.sku}) – ${p.images.length ? p.images[0] : "no image"}`)
    );

    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();