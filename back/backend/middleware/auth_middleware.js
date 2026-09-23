const jwt = require('jsonwebtoken');

async function signtoken(user_id,username, email) {
    const token = await jwt.sign(
        { 
           user_id:user_id,
           username:username,
           email:email
        },
            process.env.JWT_SECRET,
           {expiresIn: '2h'}
    );
    console.log(token)
    return token;
}   

module.exports = {signtoken};
        