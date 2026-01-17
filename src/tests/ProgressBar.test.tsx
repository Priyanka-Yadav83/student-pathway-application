import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { ProgressBar } from '../components/ProgressBar';

test('renders ProgressBar with correct value', () => {
  render(<ProgressBar value={50} />);

  // Check if the outer div with aria-label exists
  const progress = screen.getByLabelText('Progress');
  expect(progress).toBeInTheDocument();

  // Check if the inner div has correct width style
  const innerDiv = progress.firstChild as HTMLElement;
  expect(innerDiv).toHaveStyle('width: 50%');
  expect(innerDiv).toHaveStyle('background: #4caf50');
  expect(innerDiv).toHaveStyle('height: 8px');
});
