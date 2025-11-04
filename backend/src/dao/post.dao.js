import postmodel from "../models/post.model.js";


export async function createPostdao(data) {
    const {mentions,image,caption,user} = data;

    return await postmodel.create({
        image,
        caption,
        user,
        mentions
    })
} {
    
}

export async function getposts(skip=0,limit=10) {
    const posts = await postmodel
    .find()
    .sort({ createAt: -1})
    .skip(skip)
    .limit(limit)
    
    return posts
    
}
 