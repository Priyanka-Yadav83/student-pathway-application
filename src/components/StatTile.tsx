export const StatTile = ({ label, count, percent }: any) => (
    <div>
        <h4>{label}</h4>
        <p>{count || 0} tasks</p>
        <p>{percent || 0}%</p>
    </div>
);