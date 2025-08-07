import signModel from "../model/Sign.js";

import logModel from "../model/log.js";

const loguser = async (req, res) => {

    const {email,password}=req.body

    const user = await signModel.findOne({ 
        $or: [
          { email_address: email }
        ]
     });

    try {
          if (!user) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
          }

        if (user.confirm_password !== password) {
            return res.status(401).json({ success: false, message: "Incorrect password" });
        }

        const loguser = new logModel({
            email,
            password
        });
        // await loguser.save();
        console.log(loguser);

  res.status(200).json({ success: true, message: "Login successful", user });
    } 
    catch (error) {
        console.log(error)
        return res.status(500).json({ success: false, message: "Internal server eror" })
    }

}

export { loguser }