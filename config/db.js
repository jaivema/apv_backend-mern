import mongoose from "mongoose";

const clientOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };

function handleError(error) {
  console.log(`error: ${error.message}`);
  process.exit(1);
}

function handleSuccess(dbConected) {
  console.log(`MongoDB Conectado: ${dbConected.connection.host}:${dbConected.connection.port}`);
  console.log("Pinged your deployment. You successfully connected to MongoDB!");
}

const conectarDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, clientOptions);
    handleSuccess(conn);

  } catch (error) {
    handleError(error);
    
  }
}
export default conectarDB;