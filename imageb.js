import express from "express";
import {userRouter} from "./routes/user.routes.js";
import {userController} from "./controllers/user.controller.js";



const app = express();
const PORT = Number(process.env.PORT) || 4000;
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "sever health is ok",
    });
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

