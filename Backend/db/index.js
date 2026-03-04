import mongoose from "mongoose";

const connectDB = async () => {
    try {
        console.log("ENV VALUE:", process.env.MONGODB_URI);  // 👈 YEH LINE ADD KARO

        const response = await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB Connected...");
    } catch (error) {
        console.error("Error connecting to MongoDB\n\n", error);
        process.exit(1);
    }
};

export default connectDB;