import { Question, Quiz } from "@prisma/client";

export type QuestionType = "boolean" | "input" | "checkbox";

export interface QuestionData {
	questionText: string;
	type: QuestionType;
	options: string[];
	correctAnswers: boolean | string | string[];
}

export interface QuizData {
	title: string;
	questions: QuestionData[];
}

export interface QuizWithQuestions extends Quiz {
	questions: Question[];
}

export interface QuizSummary {
	id: number;
	title: string;
	_count: {
		questions: number;
	};
}
