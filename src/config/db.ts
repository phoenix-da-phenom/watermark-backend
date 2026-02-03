import mongoose from "mongoose";

const connectDB = async  () : Promise<void>=>{
    try {
        //first make connection using connection string
        await mongoose.connect(process.env.MONGO_URI as string, {});
        console.log("MongoDb Connected")

    }catch(err){
        console.error("Error connecting to MONGODB", err);
        process.exit(1);
    }


}

export default connectDB;