import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import App from '../App';
import PlanetsProvider from '../context/PlanetsContext';
import userEvent from '@testing-library/user-event';

it('Testando tela principal', async () => {
  render(
    <PlanetsProvider>
      <App />
    </PlanetsProvider>
  );

  const search = screen.getByRole('textbox')
  const inputColumn = screen.getByTestId('column-filter')
  const inputComparison = screen.getByTestId('comparison-filter')
  const valor = screen.getByRole('spinbutton')
  const filterBtn = screen.getByRole('button', {
    name: /filtrar/i
  })

userEvent.click(filterBtn)

await waitFor(() => {
  const Coruscant = screen.getByRole('cell', {
    name: /coruscant/i,
  });
  expect(Coruscant).toBeInTheDocument();
}, { timeout: 10000 })


  expect(valor).toBeInTheDocument()
  expect(search).toBeInTheDocument();
  expect(filterBtn).toBeInTheDocument()
  expect(inputColumn).toBeInTheDocument()
  expect(inputComparison).toBeInTheDocument()
});
