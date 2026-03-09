const POKEAPI_BASE = "https://pokeapi.co/api/v2";

const CACHE = new Map();

async function fetchWithCache(url) {
  if (CACHE.has(url)) {
    return CACHE.get(url);
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const data = await response.json();

  CACHE.set(url, data);

  return data;
}

function normalizePokemon(pokemon) {
  return {
    id: pokemon.id,
    name: pokemon.name,
    image: pokemon.sprites?.other?.["official-artwork"]?.front_default 
        || pokemon.sprites?.front_default,
    types: pokemon.types?.map(t => t.type.name) || [],
    abilities: pokemon.abilities?.map(a => a.ability.name) || [],
    stats: pokemon.stats?.map(s => ({
      name: s.stat.name,
      value: s.base_stat
    })) || [],
    height: pokemon.height,
    weight: pokemon.weight,
    generation: getGeneration(pokemon.id)
  };
}

export async function getPaginatedPokemons(offset = 0, limit = 10) {

  const data = await fetchWithCache(
    `${POKEAPI_BASE}/pokemon?offset=${offset}&limit=${limit}`
  );

  const promises = data.results.map(p =>
    fetchWithCache(p.url)
  );

  const results = await Promise.all(promises);

  return {
    pokemons: results.map(normalizePokemon),
    total: data.count,
    hasNext: data.next !== null
  };
}

export async function searchPokemonByName(name) {
  const pokemon = await fetchWithCache(
    `${POKEAPI_BASE}/pokemon/${name.toLowerCase()}`
  );

  return normalizePokemon(pokemon);
}

export async function getPokemonByType(type) {

  const data = await fetchWithCache(
    `${POKEAPI_BASE}/type/${type}`
  );

  const urls = data.pokemon
    .slice(0, 20)
    .map(p => p.pokemon.url);

  const pokemons = await Promise.all(
    urls.map(url => fetchWithCache(url))
  );

  return pokemons.map(normalizePokemon);
}

export async function getAllTypes() {
  const data = await fetchWithCache(
    `${POKEAPI_BASE}/type`
  );

  return data.results.map(t => t.name);
}

export async function getRandomPokemons(count = 10) {

  const ids = new Set();

  while (ids.size < count) {
    ids.add(Math.floor(Math.random() * 905) + 1);
  }

  const pokemons = await Promise.all(
    [...ids].map(id =>
      fetchWithCache(`${POKEAPI_BASE}/pokemon/${id}`)
    )
  );

  return pokemons.map(normalizePokemon);
}

function getGeneration(id) {
  if (id <= 151) return "Gen I";
  if (id <= 251) return "Gen II";
  if (id <= 386) return "Gen III";
  if (id <= 493) return "Gen IV";
  if (id <= 649) return "Gen V";
  if (id <= 721) return "Gen VI";
  if (id <= 809) return "Gen VII";
  return "Gen VIII+";
}
// // Pokemon API Service with pagination, caching, and filtering

// // Cambiar 'midominio.com' por tu dominio real en Hostinger
// const POKEAPI_BASE = 'https://fusion.je-innovate.com/backend/public/api';
// // const POKEAPI_BASE = 'https://fusion.je-innovate.com/backend/api';
// // Para desarrollo local:
// // const POKEAPI_BASE = 'http://localhost:8080/api';

// const CACHE = {};

// // Fetch from PokeAPI with caching
// async function fetchWithCache(url) {
//   if (CACHE[url]) {
//     return CACHE[url];
//   }
//   const response = await fetch(url);
//   if (!response.ok) throw new Error(`API Error: ${response.status}`);
//   const data = await response.json();
//   CACHE[url] = data;
//   return data;
// }

// // Get paginated Pokemon list
// export const getPaginatedPokemons = async (offset = 0, limit = 10) => {
//   try {
//     const data = await fetchWithCache(
//       `${POKEAPI_BASE}/pokemon?offset=${offset}&limit=${limit}`
//     );
    
//     const pokemonPromises = data.results.map(p => fetchPokemonDetail(p.url));
//     const pokemons = await Promise.all(pokemonPromises);
    
//     return {
//       pokemons: pokemons.filter(p => p !== null),
//       total: data.count,
//       hasNext: data.next !== null
//     };
//   } catch (err) {
//     console.error('getPaginatedPokemons error', err);
//     return { pokemons: [], total: 0, hasNext: false };
//   }
// };

// // Fetch detailed Pokemon information
// export const fetchPokemonDetail = async (url) => {
//   try {
//     const pokemon = await fetchWithCache(url);
//     return {
//       id: pokemon.id,
//       name: pokemon.name,
//       sprites: pokemon.sprites,
//       types: pokemon.types || [],
//       stats: pokemon.stats || [],
//       abilities: pokemon.abilities || [],
//       height: pokemon.height,
//       weight: pokemon.weight,
//       generation: getGeneration(pokemon.id)
//     };
//   } catch (err) {
//     console.error('fetchPokemonDetail error', err);
//     return null;
//   }
// };

// // Search Pokemon by name
// export const searchPokemonByName = async (name) => {
//   try {
//     const pokemon = await fetchWithCache(`${POKEAPI_BASE}/pokemon/${name.toLowerCase()}`);
//     return await fetchPokemonDetail(`${POKEAPI_BASE}/pokemon/${pokemon.id}`);
//   } catch (err) {
//     console.error('searchPokemonByName error', err);
//     return null;
//   }
// };

// // Get Pokemon by type
// export const getPokemonByType = async (typeName) => {
//   try {
//     const typeData = await fetchWithCache(`${POKEAPI_BASE}/type/${typeName}`);
//     const pokemonUrls = typeData.pokemon.slice(0, 20).map(p => p.pokemon.url);
//     const pokemons = await Promise.all(pokemonUrls.map(url => fetchPokemonDetail(url)));
//     return pokemons.filter(p => p !== null);
//   } catch (err) {
//     console.error('getPokemonByType error', err);
//     return [];
//   }
// };

// // Get all types
// export const getAllTypes = async () => {
//   try {
//     const data = await fetchWithCache(`${POKEAPI_BASE}/type`);
//     return data.results.map(t => t.name);
//   } catch (err) {
//     console.error('getAllTypes error', err);
//     return [];
//   }
// };

// // Get Pokemon generation based on ID
// function getGeneration(id) {
//   if (id <= 151) return 'Gen I';
//   if (id <= 251) return 'Gen II';
//   if (id <= 386) return 'Gen III';
//   if (id <= 493) return 'Gen IV';
//   if (id <= 649) return 'Gen V';
//   if (id <= 721) return 'Gen VI';
//   if (id <= 809) return 'Gen VII';
//   return 'Gen VIII+';
// }

// // Get random Pokemon
// export const getRandomPokemons = async (count = 10) => {
//   try {
//     const randomIds = [];
//     while (randomIds.length < count) {
//       const id = Math.floor(Math.random() * 905) + 1; // Up to Gen IX
//       if (!randomIds.includes(id)) randomIds.push(id);
//     }
//     const pokemons = await Promise.all(
//       randomIds.map(id => fetchPokemonDetail(`${POKEAPI_BASE}/pokemon/${id}`))
//     );
//     return pokemons.filter(p => p !== null);
//   } catch (err) {
//     console.error('getRandomPokemons error', err);
//     return [];
//   }
// };

// // Fusion helper: extract name segment until first vowel cluster
export const extractNameSegment = (name) => {
  const vowelCluster = /[aeiou]{2,}|[aeiou]/;
  const match = name.match(vowelCluster);
  if (match) {
    return name.substring(0, match.index + match[0].length);
  }
  return name.substring(0, Math.ceil(name.length / 2));
};

// Generate fused Pokemon name
export const generateFusedName = (pokemonNames) => {
  const segments = pokemonNames.map(extractNameSegment);
  // Shuffle segments
  for (let i = segments.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [segments[i], segments[j]] = [segments[j], segments[i]];
  }
  // Randomly join with or without hyphen
  const separator = Math.random() > 0.5 ? '-' : '';
  return segments.join(separator);
};

// Calculate average stats
export const calculateAverageStats = (pokemons) => {
  const statNames = ['hp', 'attack', 'defense', 'sp-atk', 'sp-def', 'speed'];
  const averageStats = statNames.map(statName => {
    const values = pokemons
      .flatMap(p => p.stats)
      .filter(s => s.name === statName)
      .map(s => s.value);
    const average = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
    return {
      name: statName.toUpperCase(),
      value: Math.min(average, 255) // Cap at 255
    };
  });
  return averageStats;
};

// Create fused Pokemon
export const createFusedPokemon = (selectedPokemons) => {
  const id = `fused-${Date.now()}`;
  const name = generateFusedName(selectedPokemons.map(p => p.name));
  const stats = calculateAverageStats(selectedPokemons);
  
  // Average height and weight
  const height = Math.round(
    selectedPokemons.reduce((a, p) => a + p.height, 0) / selectedPokemons.length
  );
  const weight = Math.round(
    selectedPokemons.reduce((a, p) => a + p.weight, 0) / selectedPokemons.length
  );
  
  // Combine types
  const types = [...new Set(selectedPokemons.flatMap(p => p.types))].slice(0, 2);
  
  return {
    id,
    name,
    stats,
    height,
    weight,
    types,
    image: selectedPokemons[0]?.image || selectedPokemons[0]?.sprites?.front_default,
    sprites: {
      front_default: selectedPokemons[0]?.sprites?.front_default
    },
    isFused: true,
    originalPokemons: selectedPokemons.map(p => ({ id: p.id, name: p.name })),
    generation: 'Fused'
  };
};  