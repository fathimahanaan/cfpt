import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import csv from "csv-parser";
import * as dotenv from "dotenv";
dotenv.config();
import Food from "../models/FoodModel.js";
//generated with the help of chatgpt
async function main() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB Atlas");

    const collections = await mongoose.connection.db
      .listCollections({ name: "foods" })
      .toArray();
    if (collections.length > 0) {
      await mongoose.connection.db.dropCollection("foods");
      console.log("Existing 'foods' collection dropped.");
    }

    const csvFile = path.join("./data/Food_Product_Emissions.csv");
    const data = [];

    fs.createReadStream(csvFile)
      .pipe(
        csv({
          mapHeaders: ({ header }) => header.trim(),
        }),
      )
      .on("data", (row) => {
        const food = row["Food product"]?.trim();
        const emission =
          row["Total Global Average GHG Emissions per kg"]?.trim();
        if (food && emission) {
          data.push({
            foodProduct: food,
            totalEmission: Number(emission),
          });
        }
      })
      .on("end", async () => {
        try {
          await Food.insertMany(data);
          console.log(`${data.length} records inserted into MongoDB Atlas!`);
          const foods = await Food.find();
          console.log(`\nTotal foods: ${foods.length}\n`);
          foods.forEach((f) => {
            console.log(
              `Food: ${f.foodProduct}, Total Emission: ${f.totalEmission}`,
            );
          });
        } catch (err) {
          console.error("Error inserting data:", err);
        } finally {
          mongoose.connection.close();
        }
      });
  } catch (err) {
    console.error(err);
    mongoose.connection.close();
  }
}

main();
