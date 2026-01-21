import { IQuiz } from '@/pages/quizzes/types';
import { IApiResponse, Quiz } from '@/pages/types';

export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getQuizzes(): Promise<IApiResponse<Quiz[]>> {
    const res = await fetch(`${API_URL}/quizzes`);
    return res.json();
}

export async function getQuiz(id: string): Promise<IApiResponse<IQuiz>> {
    const res = await fetch(`${API_URL}/quizzes/${id}`);
    return res.json();
}

export async function createQuiz(data: IQuiz): Promise<void> {
    await fetch(`${API_URL}/quizzes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
}

export async function deleteQuiz(id: number): Promise<void> {
    await fetch(`${API_URL}/quizzes/${id}`, {
        method: 'DELETE',
    });
}
