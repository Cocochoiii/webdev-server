// The attempt routes grade a quiz and keep each student's last attempt
import AttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";
export default function AttemptRoutes(app) {
  const dao = AttemptsDao();
  const quizzesDao = QuizzesDao();
  const findMyAttempts = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findAttemptsForUser(currentUser._id);
    res.json(attempts);
  };
  const findMyAttemptsForQuiz = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findAttemptsForUserAndQuiz(currentUser._id, req.params.quizId);
    res.json(attempts);
  };
  const previewQuiz = async (req, res) => {
    const quiz = await quizzesDao.findQuizById(req.params.quizId);
    res.json(dao.gradeQuiz(quiz, req.body.answers || []));
  };
  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const { quizId } = req.params;
    const quiz = await quizzesDao.findQuizById(quizId);
    const previous = await dao.findAttemptsForUserAndQuiz(currentUser._id, quizId);
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (previous.length >= allowed) {
      res.status(400).json({ message: "No attempts left for this quiz" });
      return;
    }
    const graded = dao.gradeQuiz(quiz, req.body.answers || []);
    const attempt = await dao.createAttempt({
      ...graded,
      quiz: quizId,
      user: currentUser._id,
      attempt: previous.length + 1,
    });
    res.json(attempt);
  };
  app.get("/api/users/current/attempts", findMyAttempts);
  app.get("/api/quizzes/:quizId/attempts", findMyAttemptsForQuiz);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.post("/api/quizzes/:quizId/preview", previewQuiz);
}
