import { NavLink } from 'react-router-dom';

export const SubjectRail = ({ subjects }: { subjects: string[] }) => (
    <nav aria-label="Subjects">
        {subjects.map(sub => (
            <NavLink
                key={sub}
                to={`/subject/${sub}`}
                className={({ isActive }) => isActive ? 'active' : ''}
            >
                {sub}
            </NavLink>
        ))}
    </nav>
);