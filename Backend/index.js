import express from 'express';
import dotenv from 'dotenv';
import connectdb from './config/db.js';
import cors from 'cors';
import userRoutes from './routes/user.routes.js'
import cookieParser from 'cookie-parser';
import uploadRoutes from './routes/uploadRoutes.js'
import reportRoutes from './routes/reportRoutes.js'

dotenv.config();
const app=express();
connectdb();
app.use(cors())
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser())


app.use('/api/v1/user/',userRoutes)
app.use('/api/v1/file/',uploadRoutes)
app.use('/api/v1/report/',reportRoutes)



const Port=process.env.PORT || 4000;
app.get('/',(req,res)=>{
    res.send('Hello World');
})


app.listen(Port,()=>{
    console.log(`Server is running on ${Port}`);
});