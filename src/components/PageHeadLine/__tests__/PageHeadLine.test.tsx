import React from 'react';
import { render, screen } from '../../../test-utils/test-utils';
import '@testing-library/jest-dom';
import PageHeadLine from '..';

// Mock the @docusaurus/Link component
jest.mock('@docusaurus/Link', () => {
  return {
    __esModule: true,
    default: ({ children, to }) => <a href={to}>{children}</a>,
  };
});

// Mock the @docusaurus/useBaseUrl hook
jest.mock('@docusaurus/useBaseUrl', () => {
  return {
    __esModule: true,
    default: (path) => path,
  };
});

describe('PageHeadLine Component', () => {
  it('renders all text elements correctly', () => {
    render(<PageHeadLine />);
    expect(screen.getByText('Print')).toBeInTheDocument();
    expect(screen.getByText('colorful Tables')).toBeInTheDocument();
    expect(screen.getByText('on Console, directly from')).toBeInTheDocument();
    expect(screen.getByText('JSON string')).toBeInTheDocument();
  });

  it('renders the get started button with correct link', () => {
    render(<PageHeadLine />);
    const link = screen.getByText('READ THE DOCS');
    expect(link).toHaveAttribute('href', 'docs');
  });

  it('renders the feature demo animation', () => {
    render(<PageHeadLine />);
    const demo = screen.getByAltText('Animated demo: the same JSON data printed as a table in different styles');
    expect(demo).toHaveAttribute('src', 'img/features-demo-v5.gif');
  });

  it('renders the GitHub stars and weekly downloads badges with links', () => {
    render(<PageHeadLine />);
    expect(screen.getByAltText('GitHub stars').closest('a')).toHaveAttribute(
      'href',
      'https://github.com/console-table-printer/console-table-printer'
    );
    expect(screen.getByAltText('npm downloads per week').closest('a')).toHaveAttribute(
      'href',
      'https://www.npmjs.com/package/console-table-printer'
    );
  });

  it('renders colored words in order', () => {
    render(<PageHeadLine />);
    const coloredWords = screen.getAllByText(/colorful Tables|JSON string/);
    expect(coloredWords[0]).toHaveTextContent('colorful Tables');
    expect(coloredWords[1]).toHaveTextContent('JSON string');
  });

  it('has correct structure and nesting', () => {
    render(<PageHeadLine />);
    const getStarted = screen.getByText('READ THE DOCS');
    expect(getStarted).toBeInTheDocument();
    expect(screen.queryByAltText('CTP Logo')).not.toBeInTheDocument();
  });
}); 