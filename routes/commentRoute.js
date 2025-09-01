const express = require('express')
const { auth, verifyRole } = require('../middlewares/token')

const { makeComment, getComment, updateComment, getAllComments, deleteComment } = require('../controllers/comment')

const comment = express.Router()

comment.post('/create-comment', auth, makeComment)
comment.get('/getcomment/:commentId', auth, getComment)
comment.patch('/update-comment', auth,verifyRole('regular'), updateComment)
comment.get('/getallcomments', auth, getAllComments)
comment.delete('/deletecomment/:commentId', auth, verifyRole('regular'), deleteComment)


module.exports = comment