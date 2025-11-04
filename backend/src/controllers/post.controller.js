import { uploadFile } from "../services/user.service.js";
import { generateCaption } from "../services/ai.service.js";
import { v4 as uuidv4 } from "uuid";
import { createPostdao, getposts } from "../dao/post.dao.js";
import { createComment } from "../dao/comment.dao.js";
import { createLike, deleteLike, isLikeExists } from "../dao/like.dao.js";



export async function createPostController(req, res) {
  try {
    console.log("file -->", req.file);

    if (!req.file) {
      return res.status(400).json({ message: "Image file is required" });
    }

    const { mentions } = req.body;

    
    const [file, caption] = await Promise.all([
      uploadFile(req.file),
      generateCaption(req.file),
    ]);

    console.log("Cloudinary response -->", file);

    if (!file?.secure_url) {
      return res.status(500).json({ message: "Image upload failed" });
    }

    const postData = await createPostdao({
      mentions,
      image: file.secure_url, 
      caption,
      user: req.user._id,
    });

    return res.status(201).json({
      message: "Post created successfully",
      post: postData,
    });

    
  }  catch (err) {
  console.error("Upload Error:", err);
  res.status(500).json({ message: "Image upload failed", error: err.message });
}


}


export async function getPostController(req, res) {

    const posts = await getposts(req.query.skip, req.query.limit && req.query.limit > 20 ? 20 : req.query.limit)

    return res.status(200).json({
        message: "Posts fetched succesfully",
        posts
    })
}

export async function createCommentController(req, res) {

    const { post, text } = req.body
    const user = req.user

    const comment = await createComment({
        user: user._id,
        post,
        text
    })

    return res.status(201).json({
        message: "comment Created successfully",
        comment
    })

}

export async function createLikeController(req,res) {
try{
    const {post} = req.body
    const user = req.user

    const isLikeAlreadyExists = await isLikeExists({user:user._id,post})

    if(isLikeAlreadyExists){
        await deleteLike({user:user._id,post })
        await incrementLikeCount(post,-1)
         return res.status(200).json({
            message:"Like removed succesfully",
            isLiked:false
         })
    }
    
     await incrementLikeCount(post,-1)
    const like = await createLike({user: user._id,post})
    
    res.status(201).json({
        message: "Post liked successfully",
        like
    })
} catch (err) {
      console.error("Controller Error:", err);
      res.status(500).json({
          message: "Something went wrong",
          error: err.message
      });

}
}