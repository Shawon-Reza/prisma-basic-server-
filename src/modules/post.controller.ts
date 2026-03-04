import type { Request, Response } from "express";
import { postService } from "./post.service";

declare global {
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}


// ====================== Create a new post ====================== \\
const createPost = async (req: Request, res: Response) => {
    try {
        console.log("---------------------------------------------------")
        console.log("Req.User:", req.user as any)
        console.log("---------------------------------------------------")
        console.log("Post Data From Controllers:", req.body);
        const result = await postService.createPost(req.body);
        console.log("Post created successfully:", result);


        res.status(201).json({
            success: true,
            message: "Post created successfully...",
            data: result
        });


    } catch (error) {
        console.error("Error creating post", error);
        res.status(500).json({
            success: false,
            message: "Failed to create post"
        });
    }
};






export const postController = {
    createPost
}