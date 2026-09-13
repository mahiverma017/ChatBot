import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRouters from "./routes/chat.js";

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(cors());

app.use("/api", chatRouters);


app.listen(PORT, () => {
  console.log(`server running on ${PORT}`);
  connectDB();
});


const connectDB = async() => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected with Database!");
  } catch(err) {
    console.log("Failed to connect with Db", err);
  }

};


// app.post("/test", async (req, res) => {
//   const options = {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       "x-goog-api-key": process.env.GEMINI_API_KEY,
//     },
//     body: JSON.stringify({
//       contents: [{
//         role: "user",
//         parts: [{
//           text: req.body.message
//         }]
//       }]
//     })
//   };

//   try {
//     const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent", options);
//     const data = await response.json();
//     console.log(data.candidates[0].content.parts[0].text);
//     res.send(data.candidates[0].content.parts[0].text);
//   } catch (err) {
//     console.log(err);
//   }
// });