import User from '../models/User.js';
import sendResponse from '../helpers/sendResponse.js';



export const signup = async (req,res)=>{
   try{
     const {name, email, password, profile, bio} = req.body;
    const findUser = await User.findOne({email: email});
    if(findUser) return sendResponse(res, 409, null, true, "User Already registered, try with different email.");
    const user = await User.create({
        name: name,
        email: email,
        password: password,
        profile: profile,
        bio: bio
    })

    sendResponse(res, 200, user, false, "User created Successfully!")
   }catch(error){
    console.log(`catching error from backend - controllers - authControllers.js - signup() => ${error.message}`);
    sendResponse(res, 500, null, true, `catching error from backend - controllers - authControllers.js - signup() => ${error.message}`)
   }
}

