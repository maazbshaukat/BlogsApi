import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import connectDb from './config/db.js';
import postRoutes from './routes/postRoutes.js'

// Load environment variables
dotenv.config();

const app = express();

//Middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

connectDb();

//Routes
app.use('/api/posts' , postRoutes);

const port = process.env.PORT;


app.listen(port , () => {
    console.log(`Server Running on http://localhost:${port}`);
})