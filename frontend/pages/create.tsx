import { useState } from 'react';
import styles from '../styles/CreateQuiz.module.css';
import { Question, QuestionType } from './types';
import { createQuiz } from '@/services/api';

export default function CreateQuiz() {
    const [title, setTitle] = useState('');
    const [questions, setQuestions] = useState<Question[]>([]);

    function addQuestion() {
        setQuestions((question) => [
            ...question,
            {
                id: Date.now(),
                type: 'boolean',
                questionText: '',
                options: ['True', 'False'],
                correctAnswers: '',
            },
        ]);
    }

    function updateQuestion(id: number, updated: Partial<Question>) {
        setQuestions((q) =>
            q.map((item) => (item.id === id ? { ...item, ...updated } : item)),
        );
    }

    function removeQuestion(id: number) {
        setQuestions((q) => q.filter((item) => item.id !== id));
    }

    function addOption(id: number) {
        setQuestions((q) =>
            q.map((item) =>
                item.id === id
                    ? { ...item, options: [...item.options, ''] }
                    : item,
            ),
        );
    }

    function updateOption(qid: number, index: number, value: string) {
        setQuestions((q) =>
            q.map((item) => {
                if (item.id === qid) {
                    const newOptions = [...item.options];
                    newOptions[index] = value;
                    return { ...item, options: newOptions };
                }
                return item;
            }),
        );
    }

    function removeOption(qid: number, index: number) {
        setQuestions((q) =>
            q.map((item) => {
                if (item.id === qid) {
                    const newOptions = item.options.filter(
                        (_, i) => i !== index,
                    );
                    return { ...item, options: newOptions };
                }
                return item;
            }),
        );
    }

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (!title.trim()) {
            alert('Please enter quiz title');
            return;
        }
        if (questions.length === 0) {
            alert('Add at least one question');
            return;
        }

        try {
            await createQuiz({ title, questions });
            alert('Quiz created successfully!');
            console.log({ title, questions });
            setTitle('');
            setQuestions([]);
        } catch (err) {
            alert('Error creating quiz: ' + err);
        }
    }

    return (
        <main className={styles.main}>
            <h1 className={styles.heading}>Create Quiz</h1>

            <form onSubmit={onSubmit}>
                <div className={styles.formGroup}>
                    <label className={styles.title}>
                        Quiz Title:
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter quiz title"
                            className={styles.inputFull}
                            required
                        />
                    </label>
                </div>

                <div>
                    <h2 className={styles.title}>Questions</h2>

                    {questions.map((q, i) => (
                        <div key={q.id} className={styles.questionBlock}>
                            <label className={styles.questionTextInput}>
                                Question #{i + 1} Type:
                                <select
                                    value={q.type}
                                    onChange={(e) =>
                                        updateQuestion(q.id, {
                                            type: e.target
                                                .value as QuestionType,
                                            options:
                                                e.target.value === 'checkbox'
                                                    ? ['']
                                                    : [],
                                            correctAnswers: '',
                                        })
                                    }
                                    className={
                                        styles.selectMargin +
                                        ' ' +
                                        styles.select
                                    }
                                >
                                    <option value="boolean">
                                        Boolean (True/False)
                                    </option>
                                    <option value="input">
                                        Input (Short Text)
                                    </option>
                                    <option value="checkbox">
                                        Checkbox (Multiple Choice)
                                    </option>
                                </select>
                            </label>

                            <label className={styles.questionTextInput}>
                                Question Text:
                                <input
                                    type="text"
                                    value={q.questionText}
                                    onChange={(e) =>
                                        updateQuestion(q.id, {
                                            questionText: e.target.value,
                                        })
                                    }
                                    placeholder="Enter question text"
                                    className={styles.inputFull}
                                    required
                                />
                            </label>

                            {q.type === 'boolean' && (
                                <div style={{ marginTop: 12 }}>
                                    <p>Correct Answer:</p>
                                    <label style={{ marginRight: 12 }}>
                                        <input
                                            type="radio"
                                            name={`correctAnswer-${q.id}`}
                                            checked={q.correctAnswers === true}
                                            onChange={() =>
                                                updateQuestion(q.id, {
                                                    correctAnswers: true,
                                                })
                                            }
                                        />{' '}
                                        True
                                    </label>
                                    <label>
                                        <input
                                            type="radio"
                                            name={`correctAnswer-${q.id}`}
                                            checked={q.correctAnswers === false}
                                            onChange={() =>
                                                updateQuestion(q.id, {
                                                    correctAnswers: false,
                                                })
                                            }
                                        />{' '}
                                        False
                                    </label>
                                </div>
                            )}

                            {q.type === 'input' && (
                                <div style={{ marginTop: 12 }}>
                                    <label>
                                        Correct Answer:
                                        <input
                                            type="text"
                                            value={
                                                typeof q.correctAnswers ===
                                                'string'
                                                    ? q.correctAnswers
                                                    : ''
                                            }
                                            onChange={(e) =>
                                                updateQuestion(q.id, {
                                                    correctAnswers:
                                                        e.target.value,
                                                })
                                            }
                                            placeholder="Enter correct answer"
                                            className={styles.inputFull}
                                            style={{
                                                width: '50%',
                                                marginLeft: 8,
                                            }}
                                            required
                                        />
                                    </label>
                                </div>
                            )}

                            {q.type === 'checkbox' && (
                                <div style={{ marginTop: 12 }}>
                                    <p>Options:</p>
                                    {q.options.map((opt, idx) => (
                                        <div
                                            key={idx}
                                            className={styles.optionRow}
                                        >
                                            <input
                                                type="text"
                                                value={opt}
                                                onChange={(e) =>
                                                    updateOption(
                                                        q.id,
                                                        idx,
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder={`Option ${idx + 1}`}
                                                className={styles.optionInput}
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeOption(q.id, idx)
                                                }
                                                className={
                                                    styles.btnRemoveOption
                                                }
                                            >
                                                X
                                            </button>
                                        </div>
                                    ))}

                                    <button
                                        type="button"
                                        onClick={() => addOption(q.id)}
                                        className={styles.btnAddOption}
                                    >
                                        + Add Option
                                    </button>

                                    <div style={{ marginTop: 12 }}>
                                        <p>
                                            Correct Answers (select one or
                                            more):
                                        </p>
                                        {q.options.map((opt, idx) => {
                                            const checked = Array.isArray(
                                                q.correctAnswers,
                                            )
                                                ? q.correctAnswers.includes(opt)
                                                : false;
                                            return (
                                                <label
                                                    key={idx}
                                                    className={
                                                        styles.correctAnswerCheckboxLabel
                                                    }
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={checked}
                                                        onChange={(e) => {
                                                            let newAnswers =
                                                                Array.isArray(
                                                                    q.correctAnswers,
                                                                )
                                                                    ? [
                                                                          ...q.correctAnswers,
                                                                      ]
                                                                    : [];
                                                            if (
                                                                e.target.checked
                                                            ) {
                                                                newAnswers.push(
                                                                    opt,
                                                                );
                                                            } else {
                                                                newAnswers =
                                                                    newAnswers.filter(
                                                                        (a) =>
                                                                            a !==
                                                                            opt,
                                                                    );
                                                            }
                                                            updateQuestion(
                                                                q.id,
                                                                {
                                                                    correctAnswers:
                                                                        newAnswers,
                                                                },
                                                            );
                                                        }}
                                                    />{' '}
                                                    {opt || `Option ${idx + 1}`}
                                                </label>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={() => removeQuestion(q.id)}
                                className={styles.btnDelete}
                            >
                                Delete Question
                            </button>
                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={addQuestion}
                        className={styles.btnAddQuestion}
                    >
                        + Add Question
                    </button>
                </div>

                <button type="submit" className={styles.btnSubmit}>
                    Create Quiz
                </button>
            </form>
        </main>
    );
}
