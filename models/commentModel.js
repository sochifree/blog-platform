const mongoose = require('mongoose')

const commentSchema = new mongoose.Schema({
   commentId:{ type: mongoose.Schema.Types.ObjectId},
    user: {type: mongoose.Schema.Types.ObjectId, ref: "User", require: true},
    post: {type: mongoose.Schema.Types.ObjectId, ref: "Post", require: true},
    comment: { type: String, required: true}
},
    { timestamps: true}
)

module.exports = mongoose.model("Comment", commentSchema)