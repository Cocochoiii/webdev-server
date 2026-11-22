// The quiz routes are nested under a course for GET and POST
import QuizzesDao from "./dao";
import AttemptsDao from "../Attempts/dao";
export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const attemptsDao = AttemptsDao();
  const findQuizzesForCourse = async (req, res) => {
    const quizzes = await dao.findQuizzesForCourse(req.params.courseId);
    res.json(quizzes);
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    res.json(quiz);
  };
  const createQuizForCourse = async (req, res) => {
    const { courseId } = req.params;
    const quiz = await dao.createQuiz({ ...req.body, course: courseId });
    res.json(quiz);
  };
  const updateQuiz = async (req, res) => {
    const { quizId } = req.params;
    await dao.updateQuiz(quizId, req.body);
    const quiz = await dao.findQuizById(quizId);
    res.json(quiz);
  };
  const deleteQuiz = async (req, res) => {
    const { quizId } = req.params;
    await attemptsDao.deleteAttemptsForQuiz(quizId);
    const status = await dao.deleteQuiz(quizId);
    res.send(status);
  };
  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", createQuizForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
}
