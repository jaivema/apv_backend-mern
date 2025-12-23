import mongoose from "mongoose";

const clientOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };

const conectarDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, clientOptions);

    console.log(`MongoDB Conectado: ${conn.connection.host}:${conn.connection.port}`);
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } catch (error) {
    console.log(`error: ${error.message}`);
    process.exit(1);
  }
  finally {
    await mongoose.disconnect();
  }
}
export default conectarDB;