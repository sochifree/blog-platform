const mongoose = require('mongoose');
const userModel = require('./userModel')

const postSchema = new mongoose.Schema({
    postId: { type: mongoose.Schema.Types.ObjectId},
    title: { type: String, required: true },
    desc: { type: String, required: true},
    detailPix: { type: String, required: true},
    previewPix: { type: String, required: true},
    creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment'}]
},
    { timestamps: true } 
)

module.exports = mongoose.model("Post", postSchema)