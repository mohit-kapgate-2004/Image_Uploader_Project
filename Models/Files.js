import MongoDb from 'mongoose';

const ImageSchema = new MongoDb.Schema({
  filename:String,
  public_id:String,
  secure_url:String
})

export const file = MongoDb.model("cloudinary",ImageSchema);

