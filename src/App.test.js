// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders cssmagic title', () => {
    render(<App />);
    const titleElement = screen.getByText(/cssmagic/i);
    expect(titleElement).toBeInTheDocument();
});
