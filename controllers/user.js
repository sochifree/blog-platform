const userModel = require('../models/userModel')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


const createUser = async(req, res)=>{
    const { name, email, password, role, ...other } = req.body;

    if(!email || !password) {
        return res.send({message: 'Input valid credentials'})
    }

     const userExit = await userModel.findOne({email});

     if(userExit){
        return res.send({message:'user already exist'})
     }

     const hashedPassword = await bcrypt.hash(password, 10)

     try{
        const newUser = new userModel({
            name,
            email,
            password:hashedPassword,
            role, 
            ...other
        })
        console.log(newUser)

        const savedUser = await newUser.save()
        return res.json(savedUser)

     }catch(error){
        console.log(error.message)
        res.status(500).json({error})
     }

} 

const login = async(req, res)=>{
   const {email, password, ...others} = req.body

   try{
      const user = await userModel.findOne({email})
      if(!user){res.status(404).json({message: 'No user found'}) }

      const passwordMatch = await bcrypt.compare(password, user.password)

      if(!passwordMatch){return res.send('invalid credentials') }

      console.log('User logged in successfully')

      const token = jwt.sign(
         {userId:user._id, role:user.role}, 
         process.env.JWT_SECRET, 
        // {expiresIn:'1d'}
      );

    //   res.cookie('token', token, {
    //      httpOnly: true,
    //      maxAge:60 * 60 * 1000
    //   });

      return res.status(200).json({message: 'User logged in successfully',
         user: {
            user: user.name,
            email: user.email,
            token,
            userId: user._id,
            ...others
         }

      })

   }catch(err){
      console.log(err)
      return res.status(500).json({error: err})
   }
}

const getUser = async (req, res)=>{
   const { userId } = req.params

   try {
      const user = await userModel.findById(userId)
      .populate("posts")

      return res.json(user)

   } catch (error) {
      res.send(error.message)
   }
}


const getAllUsers = async (req, res)=>{

   try {
      const user = await userModel.find()
      .select('name email role posts')
      // .populate("posts")

      return res.json(user)

   } catch (error) {
      res.send(error.message)
   }
}

const deleteUser = async (req, res)=>{
   const { userId } = req.query;

   try {
      await userModel.findByIdAndDelete(userId);
      return res.send('user deleted successfully!')
   } catch (error) {
     return res.send(error.message)
   }
}

const updateUser = async(req, res)=>{
   const { userId, ...others } = req.body
  
   try {
      const updatedUser = await userModel.findByIdAndUpdate(
         userId,
         { ...others},
         { new: true } 
      )

      console.log(updatedUser)
      return res.json(updatedUser)

   }catch(error) {
      console.log(error.message)
      return res.send(error.message)
   }
}


module.exports = {
   createUser,
   login,
   getUser,
   getAllUsers,
   deleteUser,
   updateUser
}