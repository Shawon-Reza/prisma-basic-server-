import type { Prisma } from "../../generated/prisma/browser";
import { prisma } from "../lib/prisma";


const createPost = async (data: Prisma.PostCreateInput) => {
    console.log("Post Data From Service: ", data)
    try {
        const result = await prisma.post.create({
            data
        });
        return result;
    } catch (error) {
        console.log("Error creating post in service", error);
        throw error;
    }
}






export const postService = {
    createPost
}

