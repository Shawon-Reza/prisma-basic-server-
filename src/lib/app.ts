
import express, { type Application } from 'express';
import postRoute from '../modules/post.router';
import { toNodeHandler } from 'better-auth/node';
import { auth } from './auth';
import { requireAuth } from '../middleware/middleware';
import cors from "cors";

export const app: Application = express();

app.use(express.json());
app.use(cors({
    origin: "*",
    credentials: true
}
));

app.all('/api/auth/*splat', toNodeHandler(auth));


// ====================== Routes Redirects ====================== \\ 
app.use("/posts", requireAuth, postRoute);


app.get("/", (req, res) => {
    res.send("Server is running..");
});

