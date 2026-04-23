import express, { Express, Request, Response } from 'express';
import { connectDB } from './db/dbconnection';
import userRoute from "./routes/user_route"

const app: Express = express();
const port = "3000";

app.use(express.json());
app.use("/api/user", userRoute)


async function startServer() {
    try {
        await connectDB();
        app.listen(port, () => {
            console.log("App running on port 3000");
        })
    } catch (error) {
        console.error(error)  
    }
}

startServer()