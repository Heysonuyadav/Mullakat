import { Server } from "socket.io";
import cookies from "cookies"
import jwt from "jsonwebtoken";

import { createMessage } from "../dao/message.dao.js";



const users = {}
function setupSocket(server) {
    const io = new Server(server, {})

    io.use((socket, next) => {
        const cookie = socket.request.headers.cookie
        const { token } = cookie.parse(cookies || "")


        if (!token) {
            return next(new Error("Authentication error"))
        }

        try {
            const decoded = jwt.verify(token, process.env.api_secret)
            socket.user = decoded;
            next();
        } catch (err) {
            return next(new Error("Authentication error"))

        }
    })

    io.on("connection", (socket) => {
        users[socket.user._id] = socket._id
        console.log(users)

        socket.on("disconnect", () => {
            console.log("A user disconnected")
        })

        socket.on("message", async (smg) => {

            const { receiver, message } = smg
            socket.to(users[receiver]).emit("messase", message)
            await createMessage({
                receiver,
                sender: socket.user._id,
                text: message
            })
        })
    })
}

export default setupSocket;