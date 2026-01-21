import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from '../../styles/Quizzes.module.css';
import { Quiz } from '../types';
import { deleteQuiz, getQuizzes } from '@/services/api';

export default function QuizList() {
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchQuizzes() {
            const response = await getQuizzes();
            if (response.status === 'success') {
                setQuizzes(response.data);
            } else {
                setQuizzes([]);
                alert(response.message || 'Failed to load quizzes');
            }
            setLoading(false);
        }
        fetchQuizzes();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this quiz?')) return;

        try {
            await deleteQuiz(id);
            setQuizzes((q) => q.filter((quiz) => quiz.id !== id));
        } catch (error) {
            alert(
                'Failed to delete quiz' +
                    (error instanceof Error ? `: ${error.message}` : ''),
            );
        }
    };

    if (loading) return <p>Loading...</p>;

    if (quizzes.length === 0) return <p>No quizzes found.</p>;

    return (
        <div className={styles.container}>
            <Link href="/" className={styles.link}>
                &larr; Back
            </Link>
            <h1 className={styles.title}>Quizzes</h1>
            <ul className={styles.quizList}>
                {quizzes.map(({ id, title, _count }) => (
                    <li key={id} className={styles.quizItem}>
                        <Link
                            href={`/quizzes/${id}`}
                            className={styles.quizLink}
                        >
                            {title} ({_count.questions} questions)
                        </Link>

                        <button
                            className={styles.deleteBtn}
                            onClick={() => handleDelete(id)}
                            aria-label="Delete quiz"
                        >
                            &#x2716;
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
