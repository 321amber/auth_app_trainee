import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import aurhRouter from "./routes/authRoutes.js";
dotenv.config();

const app  = express();
const PORT = process.env.PORT || 3005;

app.use(cors());
app.use(express.json());
app.use("/auth",aurhRouter)

app.listen(PORT, ()=>{
    console.log(`server is running at port ${PORT}`);
    
})
