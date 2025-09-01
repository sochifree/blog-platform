const express = require('express');
const { createPost, getSinglePost, deletePost, getUsersPosts, updatePost } = require('../controllers/post');

const { auth, verifyRole } = require('../middlewares/token')

const post = express.Router()

post.post('/create-post', auth, createPost);
post.get('/get-single-post/:id', getSinglePost);
post.delete('/delete-post', auth,  deletePost);
post.get('/users-post', getUsersPosts);
post.put('/update-post',auth, verifyRole('regular'),  updatePost);

module.exports = post
