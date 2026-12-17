import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FormField from '../components/common/FormField';
import Pagination from '../components/common/Pagination';
import QuizCard from '../components/QuizCard';

describe('Reusable UI Component Tests', () => {
  it('FormField displays validation error when touched and invalid', () => {
    render(
      <FormField
        id="test-email"
        name="email"
        label="Email Address"
        value=""
        onChange={() => {}}
        required
        touched
        error="Email is required"
      />
    );

    const input = screen.getByLabelText(/Email Address/i);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Email is required');
  });

  it('Pagination invokes onPageChange when clicking Next and page buttons', () => {
    const onPageChange = vi.fn();
    render(
      <Pagination
        currentPage={1}
        totalPages={3}
        totalItems={9}
        pageSize={3}
        onPageChange={onPageChange}
      />
    );

    expect(screen.getByText(/Showing/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Page 2$/i }));
    expect(onPageChange).toHaveBeenCalledWith(2);

    fireEvent.click(screen.getByRole('button', { name: /Go to next page/i }));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('QuizCard tracks answer selection and computes final score', () => {
    const mockQuestions = [
      {
        id: 'q1',
        question: 'Which article guarantees free elementary education in India?',
        options: ['Article 14', 'Article 21-A', 'Article 32'],
        correctIndex: 1,
        explanation: 'Article 21-A guarantees the Right to Education.'
      }
    ];

    render(<QuizCard questions={mockQuestions} quizTitle="RTE Check" />);
    expect(screen.getByText(/Question 1 of 1/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Article 21-A/i }));
    expect(screen.getByText(/Article 21-A guarantees the Right to Education/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /View Final Results/i }));
    expect(screen.getByText(/Quiz Completed!/i)).toBeInTheDocument();
    expect(screen.getByText(/You scored/i)).toHaveTextContent('You scored 1 out of 1!');
  });
});
