import bcrypt from "bcryptjs"
import userModel from "../models/user.model.js";
import { createUser, findUser, findOneUser } from "../dao/user.dao.js";
import config from "../config/config.js";
import jwt from "jsonwebtoken"


export async function registerController(req, res) {
    const { username, email, password } = req.body;


    const isUserExist = await findOneUser({
        $or: [
            {
                username
            },
            {
                email
            }
        ]
    })

    if (isUserExist) {

        return res.status(400).json({
            message: "user already exist"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await createUser({

        username,
        email,
        password: hashedPassword
    });

    const token = jwt.sign({_id:user._id },config.api_secret)

    res.cookie("token",token)

    return res.status(201).json({
        message: "user register succesfully",

        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            bio: user.bio,
            image: user.image
        }

        })
}

export async function loginController(req,res,next) {
    
    const {email,password,username} = req.body

    const user = await findOneUser({
        $or:[
            {
                email
            },
            {
                username
            }
        ]
    })

    if(!user){
        return res.status(400).json({
            message:"Inavlid email or password"
        })
    }

    const isPassWordValid = await bcrypt.compare(password,user.password)

    if(!isPassWordValid){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const token = jwt.sign({_id:user._id },config.api_secret) 

    res.cookie("token",token)

    return res.status(200).json({
        message:"User logged in successfully",

        user:{
            id:user._id,
            username: user.username,
            email:user.email,
            bio:user.bio,
            image:user.image
        }
    })
}