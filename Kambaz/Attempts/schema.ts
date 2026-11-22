// An attempt stores what one student answered and the score they got
import mongoose from "mongoose";
const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    user: { type: String, ref: "UserModel" },
    attempt: { type: Number, default: 1 },
    score: { type: Number, default: 0 },
    points: { type: Number, default: 0 },
    answers: [{ question: String, answer: String, correct: Boolean }],
    submittedAt: { type: Date, default: Date.now },
  },
  { collection: "attempts" },
);
export default attemptSchema;
