export interface SubjectData {
count_eol: number;
percentage_eol: number;
count_fa: number;
percentage_fa: number;
count_sa: number;
percentage_sa: number;
descriptive_eol: string;
prescriptive_eol: string;
current_score: number;
predicted_score: number;
}


export interface StudentData {
username: string;
grades: {
[grade: string]: {
subjects: {
[subject: string]: SubjectData;
};
};
};
}