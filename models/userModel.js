const mongoose = require('mongoose');
const postModel = require('./postModel');

const userSchema = new mongoose.Schema({
    userId:{ type: mongoose.Schema.Types.ObjectId},
    name: {type: String, required: true },
    email: {type: String, required: true, uniqe: true },
    password: {type: String, required: true },
    role: { type: String, enum: ['admin', 'regular'], required: true},
    posts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Post' }]
},
    { timestamps: true}

);

module.exports = mongoose.model('User', userSchema)