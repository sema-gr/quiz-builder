export type QuestionType = 'boolean' | 'input' | 'checkbox';

export interface Question {
    id: number;
    questionText: string;
    type: QuestionType;
    options: string[];
    correctAnswers: boolean | string | string[];
}

export interface Quiz {
    id: number;
    title: string;
    _count: {
        questions: number;
    };
}

export interface IApiResponse<T> {
    status: 'success' | 'error' | 'info';
    data: T;
    message?: string;
}
