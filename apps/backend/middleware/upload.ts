import multer from "multer";

export const upload = multer({
    storage:multer.memoryStorage(),
    limits:{
        fileSize:5*1024*1024
    }, 
    fileFilter: (req,file,cb)=>{
        if(file.originalname.toLowerCase().endsWith(".pdf") && file.mimetype === "application/pdf"){
            cb(null,true);
        } else {
            cb(new Error("only the pdf are allowed"))
        }
    }
})