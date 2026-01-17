export const ProgressBar = ({ value }: { value: number }) => (
    <div aria-label="Progress">
        <div style={{ width: `${value}%`, background: '#4caf50', height: 8 }} />
    </div>
);