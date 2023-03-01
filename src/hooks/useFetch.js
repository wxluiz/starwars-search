import { useState } from 'react';

function useFetch() {
  const [planets, setPlanets] = useState([]);
  const fetchApiPlanets = async () => {
    try {
      const response = await fetch('https://swapi.dev/api/planets');

      const data = await response.json();
      const result = data.results.map((planet) => {
        delete planet.residents;
        return planet;
      });
      setPlanets(result);
    } catch (error) {
      console.log(error);
    }
  };

  return { fetchApiPlanets, planets };
}

export default useFetch;
