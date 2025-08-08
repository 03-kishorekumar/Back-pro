import signModel from "../model/Sign.js";

const sign=async(req,res)=>{
  try {

    console.log("Request Body :",req.body);

   const {full_name,email_address,password,confirm_password}=req.body

   const existingUser = await signModel.findOne({ email_address });
   if (existingUser) {
    return res.status(400).json({ success: false, message: "User already exists" });
   }

   const Newuser=  new signModel({
    full_name ,
    email_address,
    password,
    confirm_password
   })

   await Newuser.save()

   res.status(200).json({success:true,message:"Account Created Successfully.", Newuser})

  } catch (error) {
    console.log(error)
  return  res.status(500).json({success:false,message:"Internal server eror"})
  }
}

const getall=async(req,res)=>{
  try {
    const alluser=await signModel.find()
    res.status(200).json({success:true,message:"User Data Fetched Successfully.",alluser})
  } catch (error) {
    console.log(error)
  return  res.status(500).json({success:false,message:"Internal server eror"})
  }
}

const singleid=async(req,res)=>{
  try {
    const {id}=req.params
    const user=await signModel.findById(id)
    res.status(200).json({success:true,message:`User Data Fetched Successfully for id ${id}.`,user})
  } catch (error) {
    console.log(error)
    return  res.status(500).json({success:false,message:"Internal server eror"})
  }
}


const Updated=async(req,res)=>{
  try {
    const {id}=req.params
    const user=await signModel.findByIdAndUpdate(id,req.body,{new:true})
    res.status(200).json({success:true,message:`User Data Updated Successfully for id ${id}.`,user})
  } catch (error) {
    console.log(error)
    return  res.status(500).json({success:false,message:"Internal server eror"})
  }
}

const deleted=async(req,res)=>{
  try{
    const {id} = req.params
    const delete_user=await signModel.findByIdAndDelete(id)
    res.status(200).json({success:true,message:`User Data Deleted Successfully for id ${id}.`,delete_user})
  }catch(error){
    console.log(error)
    return  res.status(500).json({success:false,message:"Internal server eror"})
  }
  }
  

export {sign,getall,singleid,Updated,deleted}