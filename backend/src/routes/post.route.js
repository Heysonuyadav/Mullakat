import express from "express";
import multer from "multer";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createPostController,getPostController,createCommentController,createLikeController } from "../controllers/post.controller.js";
import { createCommentValidator, createLikeValidator, getPostValidator } from "../middlewares/validator.middleware.js";


const upload = multer({ storage: multer.memoryStorage()});

const router = express.Router();

router.post('/post', authMiddleware, upload.single('image'), createPostController);
router.get('/',authMiddleware,getPostValidator,getPostController)
router.post('/comment',authMiddleware,createCommentValidator,createCommentController)
router.post('/like',authMiddleware,createLikeValidator,createLikeController)
export default router;
