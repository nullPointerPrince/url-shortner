import mongoose from 'mongoose';

const connectDb = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI,{
            useNewUrlParser:true,
            useUnifiedTopology:true
        });
        console.log("MongoDB Connected!");
    }catch(err){
        return res.status(500).json("Error in DB connection");
    }
}
export default connectDb;
