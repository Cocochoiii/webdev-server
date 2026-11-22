// The quiz model reads and writes the quizzes collection with the schema
import mongoose from "mongoose";
import schema from "./schema";
const model = mongoose.model("QuizModel", schema);
export default model;
