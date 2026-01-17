
import data from '../data/grade8A_dev (1).json';
import type { StudentData } from '../types/student';


export const fetchStudentData = () => {
  return new Promise<any>((resolve) => {
    setTimeout(() => resolve(data[0]), 300);
  });
};



