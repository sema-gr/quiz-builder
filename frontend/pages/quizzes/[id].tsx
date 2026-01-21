import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import styles from '../../styles/QuizDetail.module.css';
import { IQuiz } from './types';
import { getQuiz } from '@/services/api';
import { IApiResponse } from '../types';
import Link from 'next/link';

export default function QuizDetail() {
    const router = useRouter();
    const { id } = router.query;

    const [quizResponse, setQuizResponse] =
        useState<IApiResponse<IQuiz> | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        async function fetchQuiz() {
            try {
                const response = await getQuiz(id as string);
                setQuizResponse(response);
            } catch (error) {
                alert(`Failed to load quiz: ${(error as Error).message}`);
                setQuizResponse(null);
            } finally {
                setLoading(false);
            }
        }

        fetchQuiz();
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (!quizResponse) return <p>Quiz not found.</p>;
    if (quizResponse.status !== 'success')
        return <p>{quizResponse.message || 'Error loading quiz'}</p>;

    const quiz = quizResponse.data;

    return (
        <div className={styles.container}>
            <Link href="/" className={styles.link}>
                &larr; Back
            </Link>
            <h1 className={styles.title}>{quiz.title}</h1>
            <div>
                {quiz.questions.map((q, idx) => (
                    <div key={q.id} className={styles.questionBlock}>
                        <p>
                            <strong>Question {idx + 1}:</strong>{' '}
                            {q.questionText}
                        </p>
                        {/* <p>
                            <em>Type:</em> {q.type}
                        </p> */}

                        {q.type === 'boolean' && (
                            <p>
                                Correct answer:{' '}
                                {q.correctAnswers === true ? 'True' : 'False'}
                            </p>
                        )}

                        {q.type === 'input' && (
                            <p>
                                Correct answer:{' '}
                                {typeof q.correctAnswers === 'string'
                                    ? q.correctAnswers
                                    : ''}
                            </p>
                        )}

                        {q.type === 'checkbox' && (
                            <div>
                                <p>Options:</p>
                                <ul>
                                    {q.options.map((opt, i) => {
                                        const isCorrect =
                                            Array.isArray(q.correctAnswers) &&
                                            q.correctAnswers.includes(opt);
                                        return (
                                            <li
                                                key={i}
                                                style={{
                                                    fontWeight: isCorrect
                                                        ? 'bold'
                                                        : 'normal',
                                                    color: isCorrect
                                                        ? '#10b981'
                                                        : 'inherit',
                                                }}
                                            >
                                                {opt} {isCorrect && '(correct)'}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
