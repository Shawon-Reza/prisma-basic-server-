import { Router } from "express";
import { postController } from "./post.controller";

const postRoute = Router();

postRoute.get("/", (req, res) => {
    console.log(" Get request")
    res.send("rras");
});

// ====================== Create a new post ====================== \\
postRoute.post("/", postController.createPost);

export default postRoute;