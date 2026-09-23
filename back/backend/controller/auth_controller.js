const model = require('../model/auth_model')
const jwt = require("../middleware/auth_middleware")


exports.login = async (req, res) => {
    const {username, password} = req.body
    try{
        const result = await model.login(username, password);
        if(!result) return res.status(400).json({message: "invalid username or password"})
        const token = await jwt.signtoken(result.user_id, result.username, result.email)
        if(!token) return res.status(401).json({message: " authorization failure"})
        res.status(200).json ({message: "login success" , Authorization: token});

        }catch(err){
            console.log("error login", err) 
            res.status(400).json({message: "request error"})
        
        }
    }

  exports.register = async (req, res) => {
    const { user_id, username, password, email, address } = req.body;
    try {
        const result = await model.register(user_id, username, password, email, address);
        if (!result) return res.status(400).json({ message: "register failed" });
        res.status(200).json({ message: "registered successfully" });
    }catch (err) {
        console.log(err);
        res.status(500).json({ message: "request error" });
    }
}

  exports.edit = async (req,res) => {
        const user_id = req.params.user_id
        const {username, password, email, address} = req.body
        try{
            const result = await model.updateUser(user_id, username, password, email, address);
            if(!result) return res.status(400).json({message: "edit failed"});
            res.status(200).json({message: "edit success"});
        }catch(err) {
            console.log(err);
            res.status(500).json({message: "request error"});
        }
   }

   exports.delete = async (req,res) => {
        const user_id = req.params.user_id;
        try{
            const result = await model.deleteUser(user_id);
            if(!result) return res.status(400).json({message: "delete failed"});
            res.status(200).json({message: "delete success"});
        }catch(err) {
            console.log(err);
            res.status(500).json({message: "request error"});
        }
   }