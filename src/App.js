import React, { useContext, useEffect, useState } from 'react';
import './App.css';
import 'bulma/css/bulma.css';
import Table from './components/Table';
import { PlanetsContex } from './context/PlanetsContext';

function App() {
  const {
    fetchApiPlanets,
    planets,
  } = useContext(PlanetsContex);
  const [columItems, setColumItems] = useState(['population', 'orbital_period',
    'diameter', 'rotation_period', 'surface_water']);
  const comparisonItems = ['maior que', 'menor que', 'igual a'];
  useEffect(() => {
    const dataPlanets = async () => {
      const data = await fetchApiPlanets();
      if (data) {
        setPlanets(data);
      }
    };
    dataPlanets();
  }, []);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({
    columnFilter: 'population',
    comparisonFilter: 'maior que',
    num: '0',
  });

  const [clickFiltered, setClickFiltered] = useState([]);

  const handleChange = ({ target }) => {
    setFilter({
      ...filter,
      [target.name]: target.value,
    });
  };

  const handleClick = () => {
    setFilter({
      ...filter,
      columnFilter: 'population',
      comparisonFilter: 'maior que',
      num: '0',
    });
    setClickFiltered([
      ...clickFiltered,
      {
        columnFilter: filter.columnFilter,
        comparisonFilter: filter.comparisonFilter,
        num: filter.num,
      }]);
    setColumItems(columItems.filter((item) => item !== filter.columnFilter));
  };

  const excluirFiltro = ({ target }) => {
    setClickFiltered(clickFiltered.filter((filtro) => target.id !== filtro.columnFilter));
    setColumItems([...new Set([...columItems, target.id])]);
  };

  const excluirTodos = () => {
    setClickFiltered([]);
    setColumItems(['population', 'orbital_period',
      'diameter', 'rotation_period', 'surface_water']);
  };

  return (
    <>
      <div>
        <label htmlFor="name">
          <input
            data-testid="name-filter"
            className="input"
            type="text"
            name="name"
            placeholder="Digite o nome de um planeta"
            onChange={ ({ target }) => setSearch(target.value) }
            value={ search }
          />
        </label>
      </div>
      <div>
        <select
          name="columnFilter"
          id="columnFilter"
          data-testid="column-filter"
          onChange={ handleChange }
          value={ filter.columnFilter }
        >
          { columItems.map((option) => (
            <option value={ option } key={ option }>{ option }</option>
          ))}
        </select>
        <select
          name="comparisonFilter"
          id="comparisonFilter"
          data-testid="comparison-filter"
          onChange={ handleChange }
          value={ filter.comparisonFilter }
        >
          { comparisonItems.map((option) => (
            <option value={ option } key={ option }>{ option }</option>
          ))}
        </select>
        <label htmlFor="value-filter">
          <input
            type="number"
            name="num"
            data-testid="value-filter"
            placeholder="digite uma população"
            onChange={ handleChange }
            value={ filter.num }
          />
        </label>
        <button
          type="button"
          data-testid="button-filter"
          onClick={ handleClick }
        >
          Filtrar
        </button>
        <button
          type="button"
          data-testid="button-remove-filters"
          onClick={ excluirTodos }
        >
          Remover Filtros
        </button>
      </div>
      {clickFiltered.map((fill, index) => (
        <div
          key={ index }
          data-testid="filter"
        >
          <span>
            {fill.columnFilter}
            {' '}
            {fill.comparisonFilter}
            {' '}
            {fill.num}
            {' '}

          </span>
          {' '}
          <button
            type="button"
            id={ fill.columnFilter }
            onClick={ excluirFiltro }
          >
            {' '}
            X
          </button>

        </div>
      ))}
      <Table
        planets={ planets }
        search={ search }
        clickFiltered={ clickFiltered }
        filter={ filter }
      />
    </>
  );
}

export default App;
