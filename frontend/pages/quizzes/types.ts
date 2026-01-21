import { Question } from '../types';

export interface IQuiz {
    id?: number;
    title: string;
    questions: Question[];
}
