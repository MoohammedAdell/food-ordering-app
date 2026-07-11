import mongoose from "mongoose";
import { User } from "../models/User";

export async function POST(req) {
  const body = await req.json();
  console.log(process.env.MONGO_URL);
  await mongoose.connect(process.env.MONGO_URL);
  const createUser = await User.create(body);
  return Response.json(createUser, { status: 201 });
}
