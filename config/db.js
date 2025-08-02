import mongoose from "mongoose";

const connectDb = async () => {
    try {
       const connection = await mongoose.connect(process.env.MONGO_URI);
    
    console.log(`MongoDb Connected`);
    }
    catch (error) {
        console.error(`Error: ${error.message}`)
    }
}
export default connectDb;