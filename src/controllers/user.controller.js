import { parse } from "zod";
import jwt from "jsonwebtoken"
import {UserSchema} from "../utils/validate/auth.validation.js";
import { LogSchema } from "../utils/validate/auth.validation.js";
import { prisma } from "../lib/prisma.js";
import bcrypt from "bcrypt"

const isPasswordCorrect =async (savedPassword, password) => {
    return await bcrypt.compare(password, savedPassword)
}

//login
export async function login(req,res){
    console.log("this is req body", req.body)
    const parsed = LogSchema.safeParse(req.body)
   
    if(!parsed.success){
        console.log("this is vaidation error", parsed.error.message)
        res.status(401).json({message:" validation error",})
        return
    }
    try{
        const  user = await prisma.user.findUnique({
            where:{
                email:parsed.data.email
            }
        })
        if(!user){
            console.log("user not found")
           res.status(401).json({message:"user not found"}) 
           return
        }
        const isValidPassword = await isPasswordCorrect(user.password, parsed.data.password)
        if(!isValidPassword) {
            res.status(400).json({message: "Invalid passwolrd"})
            return
        }
        console.log("user found", user)
        const token = jwt.sign({id: user.id, role: user.role, email: user.email}, process.env.TOKEN_SECRET, {expiresIn: "1h"})

        res.status(200).json({message: "user found", data: {user, token}})

    }catch(err) {
        console.log("this is error", err)
        res.status(500).json({message:"Internal Server Error"})

    }
}

//register
export async function Register(req, res){
    console.log("this is req body", req.body)
    const parsed = UserSchema.safeParse(req.body)
    if(!parsed.success){
        console.log("this is vaidation error", parsed.error.message)
        res.status(401).json({message:"validation Failed"})
        
        return 
    }
   
    try{
        const user = await prisma.user.findUnique({
            where:{
                email: parsed.data.email 
            }
        })
        if(user) {
              
            res.status(400).json({message: "User already exists"})
            return
        }
        const hashedPassword = await bcrypt.hash(parsed.data.password, 10)

        const createdUser = await prisma.user.create({
            data: {
                username: parsed.data.username,
                email: parsed.data.email,
                phone: parsed.data.phone,
                password: hashedPassword,
                role:parsed.data.role,
                
            }
        });
        if(!createdUser) {
            res.status(400).json({message:"unable to create the account"})
            return
        }
       
        res.status(200).json({mesage:"user created successfully",
            userdata: createdUser
        })

    }catch(errr) {
        console.log("ksfkjfkdshf",errr)
        res.status(500).json({message:"Internal Server Error"})
    }

}

//logout
export async function logOut(req,res){
    res.cookie("auth_token", "")
    res.status(200).json({message: "Logout success"})
}
//detail update 

// user update
export async function userUpdate(req, res) {
  const parsed = UserSchema.safeParse(req.body);
  if (!parsed.success) {
    console.log("this is vaidation error", parsed.error.message)
    return res.status(401).json({ message: "Validation Failed" });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const updatedUser = await prisma.user.update({
      where: { email: parsed.data.email },
      data: {
        username: parsed.data.username,
        phone: parsed.data.phone,
        password: parsed.data.password, 
      },
    });

    return res
      .status(200)
      .json({ message: "User updated successfully", data: updatedUser });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}