

import connectDB from "./db/index.js";
import dotenv from "dotenv";
import { app } from "./app.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "./.env") });

console.log("ACCESS:", process.env.ACCESS_TOKEN_SECRET);

connectDB()
.then(
    app.listen(process.env.PORT || 5000, () => {
        console.log("Server running on port 5000");
    })
)
.catch(
    (error) => console.error("Error connecting to MongoDB", error)
);