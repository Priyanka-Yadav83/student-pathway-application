import { useEffect, useState } from "react";
import { fetchStudentData } from "../services/dataService";
import { NavLink } from "react-router-dom";

export const Overview = () => {
    const [data, setData] = useState<any>(null);
    console.log("data", data)

    useEffect(() => {
        fetchStudentData().then(setData);
    }, []);

    if (!data) return null;

    const gradeKey = Object.keys(data.grades)[0];
    const subjects = Object.keys(data.grades[gradeKey].subjects);
    console.log("sub", subjects);

    return (
        <>
            <div className="header">
                Student Personalised Learning Pathway
            </div>

            <main className="container overview-grid">
                {/* LEFT */}
                <div>
                    <div className="card student">
                        <img
                            src="https://as1.ftcdn.net/v2/jpg/12/21/25/32/1000_F_1221253205_WxBlQ1yScI7bYK3rIY0RtZKi1IlLM6c8.jpg"
                            alt="Profile"
                            className="avatar"
                        />
                        <div>
                            <h3>Student</h3>
                            <a href={`mailto:${data.username}`} className="email">
                                {data.username}
                            </a>
                            <br />
                            <strong>Grade: 8</strong>
                        </div>
                    </div>

                    <div className="card">
                        <div className="section-title">Descriptive (Overall)</div>
                        <p>
                            {data.grades[gradeKey]?.descriptive_overall || "No data available"}
                        </p>
                    </div>
                    <div className="card">
                        <div className="section-title">Prescriptive (Overall)</div>
                        <p>
                            {data.grades[gradeKey]?.prescriptive_overall || "No data available"}
                        </p>
                    </div>
                </div>

                {/* RIGHT */}
                <div className="subject-rail">
                    {subjects.map((sub) => (
                        <NavLink
                            key={sub}
                            to={`/subject/${sub}`}
                            className={`subject-${sub.toLowerCase()}`}
                        >
                            {sub}
                        </NavLink>
                    ))}
                </div>
            </main>
        </>
    );
};
