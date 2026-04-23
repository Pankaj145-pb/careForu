import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { connectDB } from "../db/dbconnection";
import {Request, Response} from "express"


export const loginUser = async(req: Request, res: Response) => {
    try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const db = await connectDB();
    const usersCollection = db.collection("users");

    const user = await usersCollection.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      message: "Login successful",
      token
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Login failed", error });
  }
}
 
export const registerUser = async (req: Request, res: Response) => {
    try {
    const { name, email, phoneno, password } = req.body;

    if (!name || !email || !phoneno || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const db = await connectDB();
    const usersCollection = db.collection("users");

    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await usersCollection.insertOne({
      name,
      email,
      phoneno,
      password: hashedPassword,
      createdAt: new Date()
    });

    return res.status(201).json({
      message: "User registered successfully",
      userId: result.insertedId
    });
  } catch (error) {
    return res.status(500).json({ message: "Registration failed", error });
  }
};

export const Allusers = async(req: Request, res: Response) => {
    try {
        const db = await connectDB();
        const usersCollection = db.collection("users");
        const users = await usersCollection.find({}).toArray();
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ message: "Failed to fetch users", error });
    }
}


module.exports = {
loginUser,
registerUser
}