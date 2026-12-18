import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Contact from '../contact';

const mockContext = jest.fn();
jest.mock('@docusaurus/useDocusaurusContext', () => () => mockContext());

describe('Contact', () => {
  it('renders labelled fields', () => {
    mockContext.mockReturnValue({ siteConfig: { customFields: { turnstileSiteKey: 'key' } } });
    render(<Contact />);
    expect(screen.getByLabelText('Name')).toBeRequired();
    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email');
    expect(screen.getByLabelText('Message')).toBeRequired();
    expect(document.getElementById('cloudflare-turnstile')).not.toBeNull();
  });

  it('disables sending when Turnstile is not configured', () => {
    mockContext.mockReturnValue({ siteConfig: {} });
    render(<Contact />);
    expect(screen.getByRole('button', { name: 'Send message' })).toBeDisabled();
    expect(screen.getByText('The contact form is not available right now.')).toBeInTheDocument();
  });
});
