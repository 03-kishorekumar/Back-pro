import express from 'express';
import dotenv from 'dotenv';
import routers from './routes/routes.js';         
import cors from 'cors';
import dbCon from './utils/db.js';



dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

dbCon();

app.use("/api", routers);

app.listen(process.env.PORT,()=>{
    console.log('server is running')
})