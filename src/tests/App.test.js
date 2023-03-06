import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import App from '../App';
import PlanetsProvider from '../context/PlanetsContext';
import userEvent from '@testing-library/user-event';
import testData from '../../cypress/mocks/testData';

describe('Testandoa aplicação', () => {
  beforeEach(() => {
    global.fetch = jest.fn().mockResolvedValue({
      json: jest.fn().mockResolvedValue(testData) 
    });
  })

  const VALOR = '200000';
  const MENOR_QUE = 'menor que';
  const IGUAL_A = 'igual a';

  it('Testando tela principal', async () => {
    render(
      <PlanetsProvider>
        <App />
      </PlanetsProvider>
    );

    const buttons = screen.queryAllByRole('button');
    expect(buttons.length).toBe(2);
  
    const search = screen.getByRole('textbox')
    const inputColumn = screen.getByTestId('column-filter')
    const inputComparison = screen.getByTestId('comparison-filter')
    const valor = screen.getByTestId('value-filter');
    const filterBtn = screen.getByTestId('button-filter')
    const removeAllBtn = screen.getByRole('button', {
      name: /remover filtros/i
    })

    userEvent.type(search, 'b');
    await waitFor(() => {
      const lines = screen.getAllByRole('row');
      expect(lines.length).toBe(4);
    });

    userEvent.clear(search);
    await waitFor(() => {
      const linePlanets = screen.getAllByRole('row');
      expect(linePlanets.length).toBe(11);
    });
  
    userEvent.click(filterBtn)
    
    await waitFor(() => {
        const coruscant = screen.getByRole('cell', {
            name: /coruscant/i,
          });
          expect(coruscant).toBeInTheDocument();
        }, { timeout: 10000 })
        
        const filtro = screen.getByText(/population maior que 0/i)
        
        expect(filtro).toBeInTheDocument()
        
        userEvent.click(removeAllBtn)
  
  await waitFor(() => {
    const dagobah = screen.getByRole('cell', {
      name: /dagobah/i,
    });
    expect(dagobah).toBeInTheDocument();
  })
    expect(valor).toBeInTheDocument()
    expect(search).toBeInTheDocument();
    expect(filterBtn).toBeInTheDocument()
    expect(removeAllBtn).toBeInTheDocument()
    expect(inputColumn).toBeInTheDocument()
    expect(inputComparison).toBeInTheDocument()
  });

  test('Verifica se os dados são renderizados na tabela com filtro menor que', async () => {
    render(
      <PlanetsProvider>
        <App />
      </PlanetsProvider>
    );
    await waitFor(() => {
      expect(screen.getByRole('cell', {name: /Hoth/i})).toBeInTheDocument();    
    })
    const value = screen.getByTestId('value-filter');
    expect(value).toBeInTheDocument();
    userEvent.clear(screen.getByTestId('value-filter'))
    userEvent.type(value, VALOR);

    userEvent.selectOptions(screen.getByTestId('comparison-filter'), [MENOR_QUE])
    expect(screen.getByRole('option', {name: MENOR_QUE}).selected).toBe(true)

    const button = screen.getByTestId('button-filter');
    userEvent.click(button)
    expect(screen.getByText('Yavin IV')).toBeInTheDocument();
  });

  test('Verifica se os dados são renderizados na tabela com filtro igual a', async () => {
    render(
      <PlanetsProvider>
        <App />
      </PlanetsProvider>
    );
    await waitFor(() => {
      expect(screen.getByRole('cell', {name: /Hoth/i})).toBeInTheDocument();    
    })
    const value = screen.getByTestId('value-filter');
    expect(value).toBeInTheDocument();
    userEvent.clear(screen.getByTestId('value-filter'))
    userEvent.type(value, VALOR);

    userEvent.selectOptions(screen.getByTestId('comparison-filter'), [IGUAL_A])
    expect(screen.getByRole('option', {name: IGUAL_A}).selected).toBe(true)

    const button = screen.getByTestId('button-filter');
    userEvent.click(button)
    expect(screen.getByText('Tatooine')).toBeInTheDocument();
  });

  it('verifica se a função fetch é chamada', () => {
    render(
      <PlanetsProvider>
        <App />
      </PlanetsProvider>
    );

    expect(global.fetch).toHaveBeenCalledTimes(1);
    global.fetch.mockClear();
  })
})
