import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Home from '@/app/[lang]/page';

jest.mock('next/navigation', () => ({
  notFound: () => { throw new Error('NEXT_NOT_FOUND'); },
  usePathname: () => '/pt',
}));

const renderHome = async (lang: string) =>
  render(await Home({ params: Promise.resolve({ lang }) }));

describe('Página Home', () => {
  it('deve renderizar a página inicial sem quebrar', async () => {
    await renderHome('pt');
    expect(screen.getByRole('heading', { name: /João Gabriel Luciano/i })).toBeInTheDocument();
  });

  it('deve renderizar a seção de experiências', async () => {
    await renderHome('pt');
    expect(screen.getByRole('heading', { name: /Experiências/i })).toBeInTheDocument();
  });

  it('deve renderizar a seção de projetos recentes', async () => {
    await renderHome('pt');
    expect(screen.getByRole('heading', { name: /Projetos recentes/i })).toBeInTheDocument();
  });

  it('renders the English version', async () => {
    await renderHome('en');
    expect(screen.getByRole('heading', { name: /Recent projects/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Experience$/i })).toBeInTheDocument();
  });

  it('renderiza la versión en español', async () => {
    await renderHome('es');
    expect(screen.getByRole('heading', { name: /Proyectos recientes/i })).toBeInTheDocument();
  });

  it('rejeita idiomas não suportados', async () => {
    await expect(renderHome('fr')).rejects.toThrow('NEXT_NOT_FOUND');
  });
});
