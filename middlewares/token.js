const jwt = require('jsonwebtoken');

const auth = (req, res, next)=>{
   
    const token = req.header('auth-token');

    if(!token) {return res.status(401).send('Unauthorised')
}
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;

        console.log(decoded)
        next();

    } catch(error){
        res.send(error.message)
    }
};

const verifyRole = (...roles)=>{
    return (req, res, next)=>{
        if(!roles.includes(req.user.role)){
            return res.status(401).json({message: "You do not have access to this resource"})
        }
        next()
    }
}

module.exports = { auth, verifyRole };