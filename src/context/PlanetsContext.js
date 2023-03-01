import { createContext, useMemo } from 'react';
import PropTypes from 'prop-types';
import useFetch from '../hooks/useFetch';

export const PlanetsContex = createContext();

function PlanetsProvider({ children }) {
  const { fetchApiPlanets, planets } = useFetch();
  const contextValue = useMemo(() => ({
    fetchApiPlanets,
    planets,
  }), [planets]);

  return (
    <PlanetsContex.Provider value={ contextValue }>
      { children }
    </PlanetsContex.Provider>
  );
}

PlanetsProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default PlanetsProvider;
