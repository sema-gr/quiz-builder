import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function Home() {
    return (
        <main className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Quiz Builder</h1>

                <nav className={styles.nav}>
                    <Link href="/create" className={styles.link}>
                        Create Quiz
                    </Link>
                    <Link href="/quizzes" className={styles.link}>
                        View Quizzes
                    </Link>
                </nav>
            </div>
        </main>
    );
}
