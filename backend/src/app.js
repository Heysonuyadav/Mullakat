import express from "express"
import cookieParser  from "cookie-parser"
import authRoute from "./routes/auth.route.js"
import errorHandler from "./middlewares/errorHandler.js";
import chatRoute from "./routes/chat.routes.js"
import post from './routes/post.route.js' ;
import cors from "cors"


const app = express();
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))




app.use(express.json());
app.use(cookieParser());
app.use(errorHandler)
app.use('/auth',authRoute)
app.use('/posts',post)
app.use('/chat',chatRoute)

export default app; 