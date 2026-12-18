import express from "express"
import cors from "cors"
import multer from "multer";
import type {
    Request,
    Response,
    NextFunction
} from "express";
import { upload } from "./middleware/upload"
import { parsePdf } from "./utils/parsePdf"
import { resumeSchema } from "./schemas/resumeSchema"
import { extractResume } from "./utils/extractResume"
import adminRouter from "./routes/admin";
import clientRouter from "./routes/client";
import userRouter from "./routes/user";
import authRouter from "./routes/auth";


const app = express()
app.use(express.json())
app.use(cors())
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/client", clientRouter);
app.use("/api/v1/user", userRouter);
// //app.post("/api/v1/resume",upload.single("resume"),async(req,res)=>{
//     if (!req.file) {
//         return res.status(400).json({
//             message: "Resume is required"
//         });
//     }
//     try {
//         const resumeText = await parsePdf(req.file.buffer);
//         const resumejson = await extractResume(resumeText);
//         console.log(JSON.stringify(resumejson, null, 2));

//         res.json({
//             message: "Resume parsed successfully",
//             text: resumeText
//         });

//     } catch (error) {
//         console.error(error);

//         res.status(500).json({
//             message: "Failed to parse resume"
//         });
//     }

//})

app.use((error: Error,req: Request,res: Response,next: NextFunction) => {

    if (res.headersSent) {
        return next(error);
    }

    if (error instanceof multer.MulterError) {

        if (error.code === "LIMIT_FILE_SIZE") {
            return res.status(413).json({
                message: "Resume must not exceed 5 MB"
            });
        }

        return res.status(400).json({
            message: error.message
        });
    }

    if (error.message === "only the pdf are allowed") {
        return res.status(400).json({
            message: "Only PDF files are allowed"
        });
    }

    console.error(error);

    return res.status(500).json({
        message: "Internal server error"
    });

});

app.listen(4000,()=>{
    console.log("server is running")
})
