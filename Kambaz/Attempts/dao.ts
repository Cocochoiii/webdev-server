// The attempts DAO grades answers and remembers each student's attempts
import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function AttemptsDao() {
  const isCorrect = (question, answer) => {
    const given = (answer ?? "").trim();
    if (question.type === "TRUE_FALSE") {
      return given === String(question.correctAnswer);
    }
    if (question.type === "FILL_IN_BLANK") {
      return question.answers.some(
        (possible) => possible.trim().toLowerCase() === given.toLowerCase(),
      );
    }
    const correctChoice = question.choices.find((choice) => choice.correct);
    return correctChoice !== undefined && correctChoice._id === given;
  };
  function gradeQuiz(quiz, answers) {
    const graded = quiz.questions.map((question) => {
      const given = answers.find((a) => a.question === question._id);
      const answer = given ? given.answer : "";
      return { question: question._id, answer, correct: isCorrect(question, answer) };
    });
    const score = quiz.questions.reduce(
      (total, question, index) => total + (graded[index].correct ? question.points : 0),
      0,
    );
    return { answers: graded, score, points: quiz.points };
  }
  function findAttemptsForUserAndQuiz(userId, quizId) {
    return model.find({ user: userId, quiz: quizId });
  }
  function findAttemptsForUser(userId) {
    return model.find({ user: userId });
  }
  function createAttempt(attempt) {
    return model.create({ ...attempt, _id: uuidv4(), submittedAt: new Date() });
  }
  function deleteAttemptsForQuiz(quizId) {
    return model.deleteMany({ quiz: quizId });
  }
  return {
    gradeQuiz,
    findAttemptsForUserAndQuiz,
    findAttemptsForUser,
    createAttempt,
    deleteAttemptsForQuiz,
  };
}
