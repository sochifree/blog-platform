const userModel = require('../models/userModel')
const postModel = require('../models/postModel')

const createPost = async (req, res)=>{
    const userId = req.user.userId;
    const body = req.body;
    
    try{
        const newPost = new postModel({ creator: userId, ...body })
        const savedPost = await newPost.save()

        //add post ID to user's post array
        await userModel.findByIdAndUpdate(userId, 
            { $push: {posts: savedPost._id}},
            { new: true }
        );

        console.log(savedPost)
        return res.json(savedPost);

    } catch (error){
        res.status(500).json({error})
    }
}

const getSinglePost = async (req, res)=>{
   const { id: postId } = req.params

   try{
      
      if(!postId) {
         return res.json({message: 'User ID is required'})
      }
      
      const post = await postModel.findById(postId)

      if(!post){
        return res.json({message:"post not found"})
      }

      console.log("post ID:", req.params.id)
      res.json( post.toObject() )

   }catch(err){
       console.log(err)
      return res.status(500).json({error: err})
   }
}

const getUsersPosts = async (req, res)=>{
    const { userId } = req.query;

    try {
        const posts = await postModel.find({creator: userId});
        return res.json(posts)
    } catch (error) {
        return res.send(error.message)
    }
}

const updatePost = async(req, res)=>{
    const { postId } = req.query;
    const userId = req.user.userId;
    const body = req.body;

    const post = await postModel.findById(postId);
    if(!post) {
        return res.send('Post not found')
    }

    if(userId != post.creator) {
        return res.send('You can only update your post')
        }

    try {
        await postModel.findByIdAndUpdate(postId, {...body}, {new: true})
        return res.send('Post updated successfully')

    } catch (error) {
        return res.send(error.message)
    }
}

const deletePost =async (req, res)=>{
    const { postId } = req.query;
    const  userId  = req.user.userId;

try {
    const post = await postModel.findById(postId);

    if(!post){
        return res.send('Post not found')
    }

    if(userId != post.creator){
        return res.status(401).send('unauthorised')
    }
    
        await postModel.findByIdAndDelete(postId);
        return res.send('post has been deleted')

    } catch (error) {
        console.log(error.message)
        return res.send(error.message)
    }
}


module.exports = { 
    createPost, 
    getSinglePost, 
    deletePost, 
    getUsersPosts, 
    updatePost
}