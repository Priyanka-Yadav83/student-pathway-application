import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { InfoBox } from '../components/InfoBox';

describe('InfoBox component', () => {
  test('renders title and text when text is provided', () => {
    render(<InfoBox title="Performance" text="Excellent progress" />);

    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(
      'Performance'
    );

    expect(screen.getByText('Excellent progress')).toBeInTheDocument();
  });

  test('renders fallback text when text is empty', () => {
    render(<InfoBox title="Performance" text="" />);

    expect(screen.getByText('No data available')).toBeInTheDocument();
  });
});
