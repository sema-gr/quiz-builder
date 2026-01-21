import { Router } from "express";
import { quizController } from "./quizController";

const router = Router();

router.post("/", quizController.createQuiz);
router.get("/", quizController.getQuizzes);
router.get("/:id", quizController.getQuizById);
router.delete("/:id", quizController.deleteQuiz);

export default router;
