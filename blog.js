const express = require ('express');
const mongoose = require ('mongoose');
require ('dotenv').config()
const cookieParser = require("cookie-parser")

const userRoute = require('./routes/userRoute')
const postRoute = require('./routes/postRoute')
const commentRoute = require('./routes/commentRoute')

const app = express()

const port = process.env.PORT || 7000
const mongoURI = process.env.MONGO_URI

mongoose.connect(mongoURI)
    .then(()=> console.log('DB connected'))
    .catch((error)=> console.log(error))

app.use(express.json());
app.use(cookieParser());

app.use(express.text({type:[ 
    "text/plain",
    "application/javascript",
    "text/html",
    "application/xml"
]
    }
))

app.use(express.urlencoded());

app.get('/', (req, res)=>{
    console.log('App is Running')
    res.status(200)
})

app.use('/user', userRoute)
app.use('/post', postRoute)
app.use('/comment', commentRoute)

app.listen(port, ()=>{
    console.log(`speak Lord! your servant  on port: ${port} is listening`)
})