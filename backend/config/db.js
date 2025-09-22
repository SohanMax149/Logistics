import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://sohanjshetty1999_db_user:SohanMax178@cluster0.sy8rwbw.mongodb.net/Logistics')
        .then(() => console.log("DB CONNECTED"))
}