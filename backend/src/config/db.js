import mongoose from 'mongoose';

export const connectDB = async () => {
    const Atlas = process.env.MONGODB_URI
    const local = process.env.LOCAL_MONGODB_URI


    try {
         await mongoose.connect(Atlas);

         console.log('✅MongoDB connected successfully!')

    } catch (error) {

        console.error("Error connecting to MongoDB" ,error)
        setTimeout(connectDB,5000);
        process.exit(1); 

    }
}