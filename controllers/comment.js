const Post = require('../models/postModel')
const User = require('../models/userModel')
const Comment = require('../models/commentModel')

const makeComment = async (req, res)=>{
    const { comment, postId }  = req.body
    const  userId  = req.user.userId

    try {

        const post = await Post.findById( postId )
            if(!post) {
                return res.status(404).json({ message: 'Post not found'})
            }
        
        const newComment = new Comment({
            user: userId,
            post: post._id,
            comment
        })

        const savedComment = await newComment.save()

        post.comments.push(savedComment._id)
        await post.save()

        console.log(savedComment)
        return res.status(201).json({ comment: savedComment })

    } catch (error) {
        console.log(error.message)
        res.status(500).json(error.message)
    }
}

const updateComment = async (req, res)=>{
    const { commentId } = req.query;
    const { comment } = req.body;

    try {
        const existingComment = await Comment.findById(commentId)
        if(!existingComment) {
            return res.status(404).json('comment not found')
        }

           const updatedComment = await Comment.findByIdAndUpdate(
            commentId, 
            { comment }, 
            {new: true})

            await updatedComment.save()

            console.log(updatedComment)
            res.status(200).json({
                message:"updatedComment",
                updatedComment: comment
            })

    } catch (error) {
        console.log(error.message)
        res.status(500).json(error.message)
    }
}

const getComment = async(req, res)=>{
    const { commentId } = req.params
    const user = req.user.userId

    console.log(req.params)
    console.log(commentId)

    try {
        const comment = await Comment.findById(commentId)
        .select( 'user post comment')

        console.log(comment)
        res.status(200).json(comment)

    } catch (error) {
           console.log(error.message)
        res.status(500).json(error.message)
    }
}

const getAllComments = async(req, res)=>{
    const user = req.user.userId
    try {
        const allComments = await Comment.find()
        .select('user post comment')

        return res.status(200).json(allComments)
    } catch (error) {
        console.log(error.message)
        res.status(500).json(error.message)
    }
}

const deleteComment = async(req, res)=>{
    const { commentId } = req.params
    const user = req.user.userId

    try {
        const comment = await Comment.findById(commentId)
        if(!comment){
            return res.status(404).json('comment not found')
        }
        await Comment.findByIdAndDelete(commentId)

        console.log('comment has been deleted successfully')
        res.status(200).json('comment deleted successfully')
        
    } catch (error) {
        console.log(error.message)
        res.status(500).json(error.message)
    }
}



module.exports = { 
    makeComment,
    updateComment,
    getComment,
    getAllComments,
    deleteComment
}