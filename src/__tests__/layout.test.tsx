import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import RootLayout from '@/app/[lang]/layout';

jest.mock('next/navigation', () => ({
  notFound: () => { throw new Error('NEXT_NOT_FOUND'); },
  usePathname: () => '/pt',
}));

describe('RootLayout', () => {
  beforeAll(() => {
    jest.spyOn(console, 'error').mockImplementation(() => { });
  });

  afterAll(() => {
    jest.restoreAllMocks();
  });

  it('deve renderizar o layout com children sem quebrar', async () => {
    render(
      await RootLayout({
        children: <div data-testid="test-child">Conteúdo de Teste</div>,
        params: Promise.resolve({ lang: 'pt' }),
      })
    );

    expect(screen.getByRole('link', { name: /início/i })).toBeInTheDocument();
    expect(screen.getByTestId('test-child')).toBeInTheDocument();
  });

  it('exibe o seletor de idioma com os três idiomas', async () => {
    render(
      await RootLayout({ children: <div />, params: Promise.resolve({ lang: 'en' }) })
    );

    expect(screen.getByRole('link', { name: 'EN' })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('link', { name: 'ES' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument();
  });
});
