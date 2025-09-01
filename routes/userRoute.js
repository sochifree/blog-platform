const express = require('express');
const { auth, verifyRole } = require('../middlewares/token')
const { 
    createUser,
     login, 
     getUser, 
     deleteUser, 
     updateUser,
     getAllUsers
    } = require('../controllers/user')

const route = express.Router()

route.post('/create-user', createUser);
route.post('/login-user', login);
route.get('/get-all-users', getAllUsers);
route.get('/get-user/:userId', getUser);
route.delete('/delete-user',auth,  verifyRole("regular"), deleteUser);
route.patch('/update-user',auth,  verifyRole ("regular"), updateUser);


module.exports = route
