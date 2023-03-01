import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

function Table({ planets, search, clickFiltered }) {
  const [planetsApi, setPlanetsApi] = useState(planets);

  useEffect(() => {
    const filtersUsed = clickFiltered;
    let planetsFilter = planets;
    filtersUsed.forEach((filt) => {
      if (filt.comparisonFilter === 'maior que') {
        planetsFilter = planetsFilter
          .filter((planet) => +planet[filt.columnFilter] > +filt.num);
      }
      if (filt.comparisonFilter === 'menor que') {
        planetsFilter = planetsFilter
          .filter((planet) => +planet[filt.columnFilter] < +filt.num);
      }
      if (filt.comparisonFilter === 'igual a') {
        planetsFilter = planetsFilter
          .filter((planet) => +planet[filt.columnFilter] === +filt.num);
      }
    });
    setPlanetsApi(planetsFilter);
  }, [clickFiltered, planets]);

  useEffect(() => {
    const filterSearch = planets.filter((planet) => planet.name.toLowerCase()
      .includes(search.toLowerCase()));
    setPlanetsApi(filterSearch);
  }, [search, planets]);

  return (
    <div className="table-container">
      <table className="table is-bordered is-narrow ">
        <thead>
          <tr className="is-selected">
            <th>Name</th>
            <th>Rotation Period</th>
            <th>Orbital Period</th>
            <th>Diameter</th>
            <th>Climate</th>
            <th>Gravity</th>
            <th>Terrain</th>
            <th>Surface Water</th>
            <th>Population</th>
            <th>Films</th>
            <th>Created</th>
            <th>Edited</th>
            <th>URL</th>
          </tr>
        </thead>
        <tbody>
          {
            planetsApi.map((planet) => (
              <tr key={ planet.name }>
                <td>{ planet.name }</td>
                <td>{ planet.rotation_period }</td>
                <td>{ planet.orbital_period }</td>
                <td>{ planet.diameter }</td>
                <td>{ planet.climate }</td>
                <td>{ planet.gravity }</td>
                <td>{ planet.terrain }</td>
                <td>{ planet.surface_water }</td>
                <td>{ planet.population }</td>
                <td>{ planet.films.join('\r\n') }</td>
                <td>{ planet.created }</td>
                <td>{ planet.edited }</td>
                <td>{ planet.url }</td>
              </tr>
            ))

          }
        </tbody>
      </table>
    </div>
  );
}

Table.propTypes = {
  planets: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
    rotation_period: PropTypes.string.isRequired,
    orbital_period: PropTypes.string.isRequired,
    diameter: PropTypes.string.isRequired,
    climate: PropTypes.string.isRequired,
    gravity: PropTypes.string.isRequired,
    terrain: PropTypes.string.isRequired,
    surface_water: PropTypes.string.isRequired,
    population: PropTypes.string.isRequired,
    films: PropTypes.arrayOf(PropTypes.string).isRequired,
    created: PropTypes.string.isRequired,
    edited: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
  })).isRequired,
  search: PropTypes.string.isRequired,
  filter: PropTypes.shape({
    columnFilter: PropTypes.string,
    comparisonFilter: PropTypes.string,
    num: PropTypes.string,
    click: PropTypes.bool,
  }).isRequired,
  clickFiltered: PropTypes.arrayOf(PropTypes.shape({
    columnFilter: PropTypes.string,
    comparisonFilter: PropTypes.string,
    num: PropTypes.string,
  })).isRequired,
};

export default Table;
