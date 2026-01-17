import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchStudentData } from "../services/dataService";

export const SubjectDetail = () => {
    const { name } = useParams();
    const [subject, setSubject] = useState<any>(null);
    console.log("subject", subject)

    useEffect(() => {
        fetchStudentData().then(data => {
            const gradeKey = Object.keys(data.grades)[0];
            setSubject(data.grades[gradeKey].subjects[name!]);
        });
    }, [name]);

    if (!subject) return null;

    return (
        <>
            <div className="header">Subject detail : {name} Learning Pathway</div>

            <main className="container">
                <h3>{name} - Grade 8</h3>

                <div className="tiles">
                    {[
                        ["EOL Tasks", subject.count_eol, subject.percentage_eol],
                        ["FA Tasks", subject.count_fa, subject.percentage_fa],
                        ["SA Tasks", subject.count_sa, subject.percentage_sa],
                    ].map(([title, count, percent]: any) => (
                        <div key={title} className="card">
                            <div className="tile-title">{title}</div>
                            <p><strong>{count}</strong> Tasks &nbsp; {percent}%</p>
                            <div className="tile-bar">
                                <div
                                    className="tile-fill"
                                    style={{ width: `${percent}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="card">
                    <h4 style={{ color: "#2563eb" }}>Predicted Score</h4>
                    <div className="score">{subject.predicted_score}%</div>
                </div>

                <div className="card">
                    <h4 style={{ color: "#2563eb" }}>Progress to Next Grade</h4>
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${subject.current_score}%` }}
                        />
                    </div>
                    <p>
                        You’re on track! Aim for 85% to secure an A grade.
                    </p>
                </div>

                <div className="two-column">
                    <div className="card">
                        <h4 style={{ color: "#2563eb" }}>
                            Descriptive ({name})
                        </h4>
                        <p>{subject.descriptive_eol}</p>
                    </div>

                    <div className="card">
                        <h4 style={{ color: "#2563eb" }}>
                            Prescriptive ({name})
                        </h4>
                        <p>{subject.prescriptive_eol}</p>
                    </div>
                </div>
            </main>
        </>
    );
};
