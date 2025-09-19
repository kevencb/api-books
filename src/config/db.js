import mongoose from "mongoose";

const connectDB = () => {
    const mongoUri = process.env.MONGODB_URI;
    try {
        mongoose.connect(mongoUri);
        console.log("BD conectada")
    } catch (error) {
        console.error("Error de conexión: ", error)
    }
}

export default connectDB; 