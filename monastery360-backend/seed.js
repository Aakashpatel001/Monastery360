import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { Monastery } from "./Monastery.js";
import { seedTravelData } from "./seedTravelData.js";
import { monasteries as sampleMonasteries } from "./sampleData.js";

export async function seedIfNeeded() {
  const count = await Monastery.countDocuments();
  if (count === 0) {
    console.log("🌱 Seeding monasteries...");
    await Monastery.insertMany(sampleMonasteries);
    console.log("✅ Monasteries seeded");
  }

  // Seed travel data
  await seedTravelData();
}

// Allow running directly
import process from "process";
import { fileURLToPath } from "url";

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  (async () => {
    await mongoose.connect(process.env.MONGO_URI);
    await seedIfNeeded();
    process.exit(0);
  })();
}
