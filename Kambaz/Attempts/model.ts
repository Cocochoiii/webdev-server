// The attempt model reads and writes the attempts collection
import mongoose from "mongoose";
import schema from "./schema";
const model = mongoose.model("AttemptModel", schema);
export default model;
