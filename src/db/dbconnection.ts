import { MongoClient, Db } from "mongodb";
import dotenv from "dotenv";

dotenv.config()

const uri = process.env.MONGODB_URI as string;
const dbName = process.env.MONGODB_DB as string;

if(!uri){
    console.log("mongoDb uri is not available")
}

if(!dbName){
    console.log("mongodb db is not present")
}

const client = new MongoClient(uri)
let db: Db;

export async function connectDB(): Promise<Db> {
    if(db) return db

    await client.connect()
    console.log("Successfully connected to mongoDb")

    db = client.db(dbName)
    return db
}
