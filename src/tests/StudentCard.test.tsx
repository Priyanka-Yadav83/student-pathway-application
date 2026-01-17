import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { StudentCard } from '../components/StudentCard';

test('renders student name and grade', () => {
  render(<StudentCard name="Priyanka" grade="Grade 8A" />);
  expect(screen.getByText('Priyanka')).toBeInTheDocument();
  expect(screen.getByText('Grade 8A')).toBeInTheDocument();
});

