import dotenv from 'dotenv';
import mongoose from 'mongoose';
dotenv.config();

console.log("PORT:", process.env.PORT);
console.log("MONGO_URL exists:", !!process.env.MONGO_URL);

console.log(
  "URL starts correctly:",
  process.env.MONGO_URL?.startsWith("mongodb+srv://")
);

mongoose
.connect(process.env.MONGO_URL as string,{})
.then((data) => {
          console.log("MongoDB connecton succeed")
          const PORT = process.env.PORT ?? 3003;
     })
.catch((err) => console.log("ERROR on connection MongoDB", err));