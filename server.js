import express from 'express';
import MongoDb from'mongoose';
import multer from 'multer';
import path from 'path';
import {file} from './Models/Files.js';
import dotenv from 'dotenv';
dotenv.config();
const app = express();

import { v2 as cloudinary } from 'cloudinary';
 // Configuration
    cloudinary.config({ 
        cloud_name: 'dudi53geu', 
        api_key: '247726684725298', 
        api_secret: process.env.cloudinary_api_secret // Click 'View API Keys' above to copy your API secret
    });
const mongourl=process.env.MongoDbUrl;
MongoDb.connect(mongourl,{
  dbName:"NodeJS_Study"
}).then(()=>{
  console.log("MongoDb is connected successfully");
}).catch((err)=>{
  console.log("MongoDb connection err ",err);
})

app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
    res.render("index.ejs",{url:null});
})

const storage = multer.diskStorage({
 // destination: "./public/uploads",
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + uniqueSuffix)
  }
})
const upload = multer({ storage: storage })

app.post('/upload',upload.single('file'),async(req, res)=>{
  const File = req.file.path;
  const cloudinaryres = await cloudinary.uploader.upload(File,{
    folder:"NodeJs_Study"
  })

  const db = await file.create({
    filename:req.file.originalname,
    public_id:cloudinaryres.public_id,
    secure_url:cloudinaryres.secure_url
  })

  res.render("index.ejs",{url:cloudinaryres.secure_url});
})

const port =8080;
app.listen(port,()=>{
  console.log(`server is listening on port${port}`);
})