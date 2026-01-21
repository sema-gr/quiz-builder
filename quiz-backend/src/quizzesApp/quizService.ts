import { quizRepository } from "./quizRepository";
import { QuizData, QuizWithQuestions, QuizSummary } from "./types";
import { IError, IOkWithData, IOk } from "../types";

async function createQuiz(data: QuizData): Promise<IOkWithData<QuizWithQuestions> | IError> {
	if (!data.title.trim()) {
		return { status: "error", message: "Title cannot be empty" };
	}

	if (!data.questions.length) {
		return { status: "error", message: "At least one question is required" };
	}

	const quiz = await quizRepository.createQuiz(data);

	return {
		status: "success",
		data: quiz,
	};
}

async function getAllQuizzes(): Promise<IOkWithData<QuizSummary[]> | IError> {
	const quizzes = await quizRepository.getAllQuizzes();

	if (!quizzes.length) {
		return { status: "error", message: "No quizzes available" };
	}

	return {
		status: "success",
		data: quizzes,
	};
}

async function getQuizById(id: number): Promise<IOkWithData<QuizWithQuestions> | IError> {
	const quiz = await quizRepository.getQuizById(id);

	if (!quiz) {
		return { status: "error", message: "Quiz not found" };
	}

	return {
		status: "success",
		data: quiz,
	};
}

async function deleteQuiz(id: number): Promise<IOk | IError> {
	const quiz = await quizRepository.getQuizById(id);

	if (!quiz) {
		return { status: "error", message: "Quiz not found" };
	}

	await quizRepository.deleteQuiz(id);

	return {
		status: "success",
		message: "Quiz deleted",
	};
}

export const quizService = {
	createQuiz,
	getAllQuizzes,
	getQuizById,
	deleteQuiz,
};
