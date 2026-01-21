import { Request, Response } from "express";
import { quizService } from "./quizService";

async function createQuiz(req: Request, res: Response) {
	const quiz = await quizService.createQuiz(req.body);
	if (quiz.status == "error") {
		res.status(400).json({ status: "error", message: quiz.message });
	} else {
		res.status(201).json(quiz);
	}
}

async function getQuizzes(req: Request, res: Response) {
	const quizzes = await quizService.getAllQuizzes();
	res.json(quizzes);
}

async function getQuizById(req: Request, res: Response) {
	const id = Number(req.params.id);

	if (isNaN(id)) {
		res.status(400).json({ error: "Invalid ID" });
		return;
	}

	const quiz = await quizService.getQuizById(id);
	res.json(quiz);
}

async function deleteQuiz(req: Request, res: Response) {
	const id = Number(req.params.id);

	if (isNaN(id)) {
		res.status(400).json({ error: "Invalid ID" });
		return;
	}

	await quizService.deleteQuiz(id);
	res.json({ message: "Quiz deleted" });
}

export const quizController = {
	createQuiz,
	getQuizzes,
	getQuizById,
	deleteQuiz,
};
