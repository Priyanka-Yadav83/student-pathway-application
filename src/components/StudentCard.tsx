interface Props {
    name: string;
    grade: string;
}

export const StudentCard = ({ name, grade }: Props) => (
    <section>
        <h2>{name}</h2>
        <p>{grade}</p>
    </section>
);