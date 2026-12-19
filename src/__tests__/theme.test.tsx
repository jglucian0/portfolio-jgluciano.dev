import '@testing-library/jest-dom';
import { act, renderHook } from '@testing-library/react';
import { themeInitScript, useTheme } from '@/components/ui/theme';

describe('theme', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
  });

  it('alterna o tema, aplica a classe e persiste no localStorage', () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe('dark');

    act(() => result.current.setTheme('light'));
    expect(result.current.theme).toBe('light');
    expect(document.documentElement).toHaveClass('light');
    expect(localStorage.getItem('theme')).toBe('light');

    act(() => result.current.setTheme('dark'));
    expect(document.documentElement).not.toHaveClass('light');
  });

  it('o script inicial restaura o tema salvo antes da hidratação', () => {
    localStorage.setItem('theme', 'light');
    new Function(themeInitScript)();
    expect(document.documentElement).toHaveClass('light');

    localStorage.removeItem('theme');
    new Function(themeInitScript)();
    expect(document.documentElement).not.toHaveClass('light');
  });
});
