export const InfoBox = ({ title, text }: { title: string; text: string }) => (
    <article>
        <h3>{title}</h3>
        <p>{text || 'No data available'}</p>
    </article>
);