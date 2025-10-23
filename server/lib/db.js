import {Pool} from "pg";
import dotenv from "dotenv";
dotenv.config();

const db = new Pool({
    user: process.env.AUTHUSER,
    host: process.env.AUTHHOST,
    password: process.env.AUTHPASSWORD,
    port: process.env.AUTHPORT,
    database: process.env.AUTHDATABASE
})

export default db;