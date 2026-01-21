import prisma from "../prismaClient";
import { QuizData } from "./types";

async function createQuiz(data: QuizData) {
	try {
		return await prisma.quiz.create({
			data: {
				title: data.title,
				questions: {
					create: data.questions.map((q) => ({
						questionText: q.questionText,
						type: q.type,
						options: q.options,
						correctAnswers: q.correctAnswers,
					})),
				},
			},
			include: { questions: true },
		});
	} catch (error) {
		throw new Error("Failed to create quiz");
	}
}

async function getAllQuizzes() {
	try {
		return await prisma.quiz.findMany({
			select: {
				id: true,
				title: true,
				_count: {
					select: { questions: true },
				},
			},
		});
	} catch (error) {
		throw new Error("Failed to fetch quizzes");
	}
}

async function getQuizById(id: number) {
	try {
		return await prisma.quiz.findUnique({
			where: { id },
			include: { questions: true },
		});
	} catch (error) {
		throw new Error("Failed to fetch quiz");
	}
}

async function deleteQuiz(id: number) {
	try {
		return await prisma.quiz.delete({
			where: { id },
		});
	} catch (error) {
		throw new Error("Failed to delete quiz");
	}
}

export const quizRepository = {
	createQuiz,
	getAllQuizzes,
	getQuizById,
	deleteQuiz,
};
