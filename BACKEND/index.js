import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js'
dotenv.config()
const app = express();
const PORT = 4000;

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGODB_URI).then(()=> console.log(`MONGODB IS CONNECTED SUCCESSFULLY!`)).catch((error)=> console.log(`Catching error from backend - file index.js from mongodb conection => ${error.message}`));

app.use("/auth", authRoutes);

app.listen(PORT, ()=> console.log(`Server is running on http://localhost:${PORT}`))


