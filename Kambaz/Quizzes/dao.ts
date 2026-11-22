// The quizzes DAO reads and changes the quizzes collection
import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function QuizzesDao() {
  const sumPoints = (questions) =>
    questions.reduce((total, question) => total + (question.points || 0), 0);
  function findQuizzesForCourse(courseId) {
    return model.find({ course: courseId });
  }
  function findQuizById(quizId) {
    return model.findById(quizId);
  }
  function createQuiz(quiz) {
    const questions = quiz.questions || [];
    const newQuiz = { ...quiz, _id: uuidv4(), questions, points: sumPoints(questions) };
    return model.create(newQuiz);
  }
  function deleteQuiz(quizId) {
    return model.deleteOne({ _id: quizId });
  }
  function updateQuiz(quizId, quizUpdates) {
    const updates = { ...quizUpdates };
    if (updates.questions) {
      updates.points = sumPoints(updates.questions);
    }
    return model.updateOne({ _id: quizId }, { $set: updates });
  }
  return { findQuizzesForCourse, findQuizById, createQuiz, deleteQuiz, updateQuiz };
}
