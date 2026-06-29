import React from 'react';
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button Component', () => {
  it('renders with default props', () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
  });

  it('renders primary variant correctly', () => {
    render(<Button variant="primary">Primary Button</Button>);
    const button = screen.getByRole('button', { name: /primary button/i });
    expect(button).toHaveClass('bg-deep-saffron');
  });

  it('renders outline variant correctly', () => {
    render(<Button variant="outline">Outline Button</Button>);
    const button = screen.getByRole('button', { name: /outline button/i });
    expect(button).toHaveClass('border-2');
    expect(button).toHaveClass('border-deep-saffron');
  });

  it('renders ghost variant correctly', () => {
    render(<Button variant="ghost">Ghost Button</Button>);
    const button = screen.getByRole('button', { name: /ghost button/i });
    expect(button).toHaveClass('bg-transparent');
    expect(button).toHaveClass('text-royal-navy');
  });

  it('renders small size correctly', () => {
    render(<Button size="sm">Small Button</Button>);
    const button = screen.getByRole('button', { name: /small button/i });
    expect(button).toHaveClass('text-sm');
    expect(button).toHaveClass('min-h-[44px]');
  });

  it('renders medium size correctly', () => {
    render(<Button size="md">Medium Button</Button>);
    const button = screen.getByRole('button', { name: /medium button/i });
    expect(button).toHaveClass('text-base');
    expect(button).toHaveClass('min-h-[48px]');
  });

  it('renders large size correctly', () => {
    render(<Button size="lg">Large Button</Button>);
    const button = screen.getByRole('button', { name: /large button/i });
    expect(button).toHaveClass('text-lg');
    expect(button).toHaveClass('min-h-[56px]');
  });

  it('handles disabled state correctly', () => {
    render(<Button disabled>Disabled Button</Button>);
    const button = screen.getByRole('button', { name: /disabled button/i });
    expect(button).toBeDisabled();
    expect(button).toHaveClass('disabled:opacity-50');
    expect(button).toHaveClass('disabled:cursor-not-allowed');
  });

  it('applies custom className', () => {
    render(<Button className="custom-class">Custom Button</Button>);
    const button = screen.getByRole('button', { name: /custom button/i });
    expect(button).toHaveClass('custom-class');
  });

  it('handles onClick event', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click Handler</Button>);
    const button = screen.getByRole('button', { name: /click handler/i });
    button.click();
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('meets minimum touch target size of 44px', () => {
    render(<Button size="sm">Touch Target</Button>);
    const button = screen.getByRole('button', { name: /touch target/i });
    expect(button).toHaveClass('min-h-[44px]');
    expect(button).toHaveClass('min-w-[44px]');
  });

  it('uses Montserrat font', () => {
    render(<Button>Font Test</Button>);
    const button = screen.getByRole('button', { name: /font test/i });
    expect(button).toHaveClass('font-montserrat');
  });
});
