import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Box,
  Button,
  Grid,
  Pagination,
  CircularProgress,
  Badge,
  Snackbar,
  Alert
} from '@mui/material';
import { Flame as FlameIcon } from 'lucide-react';
import PokemonCard from './components/PokemonCard';
import PokemonDetail from './components/PokemonDetail';
import FusionScreen from './components/FusionScreen';
import Filters from './components/Filters';
import Status from './components/Status';
import {
  getPaginatedPokemons,
  getPokemonByType
} from './services/pokemonApi';
import './styles/App.css';

const FAVORITES_KEY = 'pokemon_favorites';
const FUSED_KEY = 'pokemon_fused';
const PAGE_SIZE = 10;

function App() {
  // State Management
  const [pokemons, setPokemons] = useState([]);
  const [filteredPokemons, setFilteredPokemons] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedDetailPokemon, setSelectedDetailPokemon] = useState(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedPokemons, setSelectedPokemons] = useState([]);
  const [fusionDialogOpen, setFusionDialogOpen] = useState(false);
  const [favorites, setFavorites] = useState(new Set());
  const [fusedPokemons, setFusedPokemons] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [filters, setFilters] = useState({ type: '', name: '', generation: '' });

  // Load favorites and fused from localStorage
  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    const savedFused = JSON.parse(localStorage.getItem(FUSED_KEY) || '[]');
    setFavorites(new Set(savedFavorites));
    setFusedPokemons(savedFused);
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
  }, [favorites]);

  // Save fused to localStorage
  useEffect(() => {
    localStorage.setItem(FUSED_KEY, JSON.stringify(fusedPokemons));
  }, [fusedPokemons]);

  // Load Pokemons effect
  useEffect(() => {
    loadPokemons();
  }, [currentPage, filters.type, fusedPokemons]);

  const loadPokemons = async () => {
    setLoading(true);
    setStatus({ state: 'loading', title: 'Cargando', text: 'Obteniendo pokémones...' });
    try {
      let allPokemonList = [];

      if (filters.type) {
        allPokemonList = await getPokemonByType(filters.type);
      } else {
        const offset = (currentPage - 1) * PAGE_SIZE;
        const data = await getPaginatedPokemons(offset, PAGE_SIZE);
        allPokemonList = data.pokemons || [];
        setTotalPages(Math.ceil(data.total / PAGE_SIZE));
      }

      const combinedPokemons = [...allPokemonList, ...fusedPokemons];
      setPokemons(combinedPokemons);
      setFilteredPokemons(combinedPokemons);
      setStatus(null);
      setLoading(false);
    } catch (err) {
      console.error('loadPokemons error', err);
      setStatus({ state: 'error', title: 'Error', text: 'No se pudieron cargar los pokémones.' });
      setLoading(false);
    }
  };

  // Apply filters
  useEffect(() => {
    let result = [...pokemons];

    if (filters.name) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }

    if (filters.generation && !filters.type) {
      result = result.filter(p => p.generation === filters.generation);
    }

    setFilteredPokemons(result);
  }, [pokemons, filters]);

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    if (newFilters.type !== filters.type && newFilters.type !== '') {
      setCurrentPage(1);
    }
  };

  // Toggle favorite
  const handleToggleFavorite = (pokemonId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(pokemonId)) {
      newFavorites.delete(pokemonId);
    } else {
      newFavorites.add(pokemonId);
    }
    setFavorites(newFavorites);
  };

  // Toggle selection for fusion
  const handleToggleSelect = (pokemon) => {
    if (selectedPokemons.find(p => p.id === pokemon.id)) {
      setSelectedPokemons(selectedPokemons.filter(p => p.id !== pokemon.id));
    } else {
      if (selectedPokemons.length < 3) {
        setSelectedPokemons([...selectedPokemons, pokemon]);
      } else {
        setSnackbar({
          open: true,
          message: 'Maximum 3 Pokémon can be selected for fusion',
          severity: 'warning'
        });
      }
    }
  };

  // Handle fusion complete
  const handleFusionComplete = (fusedPokemon) => {
    setFusedPokemons([...fusedPokemons, fusedPokemon]);
    setPokemons([...pokemons, fusedPokemon]);
    setFilteredPokemons([...filteredPokemons, fusedPokemon]);
    setSelectedPokemons([]);
    setFusionDialogOpen(false);
    setSnackbar({
      open: true,
      message: `${fusedPokemon.name.toUpperCase()} has been created and added to your collection!`,
      severity: 'success'
    });
  };

  // Handle info click
  const handleInfoClick = (pokemon) => {
    setSelectedDetailPokemon(pokemon);
    setDetailDialogOpen(true);
  };

  // Handle card click
  const handleCardClick = (pokemon) => {
    handleInfoClick(pokemon);
  };

  const handleOpenFusion = () => {
    if (selectedPokemons.length < 2) {
      setSnackbar({
        open: true,
        message: 'Select at least 2 Pokémon to fuse',
        severity: 'warning'
      });
    } else {
      setFusionDialogOpen(true);
    }
  };

  return (
    <Box className="app-container">
      <Box className="glassmorphism-container">
        {status && (
          <Status {...status} onClose={() => setStatus(null)} />
        )}

        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Filters onFilterChange={handleFilterChange} loading={loading} />

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
              <CircularProgress sx={{ color: '#667eea' }} />
            </Box>
          ) : (
            <>
              <Grid container spacing={3} sx={{ mb: 4 }}>
                {filteredPokemons.map(pokemon => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={pokemon.id}>
                    <PokemonCard
                      pokemon={pokemon}
                      isFavorite={favorites.has(pokemon.id)}
                      isSelected={selectedPokemons.some(p => p.id === pokemon.id)}
                      selectionCount={selectedPokemons.findIndex(p => p.id === pokemon.id) + 1 || 0}
                      onToggleFavorite={() => handleToggleFavorite(pokemon.id)}
                      onToggleSelect={() => handleToggleSelect(pokemon)}
                      onCardClick={() => handleCardClick(pokemon)}
                      onInfoClick={(e) => {
                        e.stopPropagation();
                        handleInfoClick(pokemon);
                      }}
                    />
                  </Grid>
                ))}
              </Grid>

              {totalPages > 1 && !filters.type && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={(e, page) => setCurrentPage(page)}
                    sx={{
                      '& .MuiPaginationItem-root': {
                        color: 'rgba(255,255,255,0.7)',
                        borderColor: 'rgba(255,255,255,0.2)',
                        '&.Mui-selected': {
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          borderColor: '#667eea'
                        },
                        '&:hover': {
                          backgroundColor: 'rgba(102,126,234,0.1)',
                          borderColor: '#667eea'
                        }
                      }
                    }}
                  />
                </Box>
              )}
            </>
          )}
        </Container>
      </Box>

      {selectedPokemons.length > 0 && (
        <Box className="fusion-button-container">
          <Badge badgeContent={selectedPokemons.length} color="error">
            <Button
              variant="contained"
              size="large"
              onClick={handleOpenFusion}
              startIcon={<FlameIcon size={20} />}
              sx={{
                background: 'linear-gradient(135deg, #FF6B6B 0%, #FFB84D 100%)',
                color: 'white',
                fontWeight: 700,
                fontSize: '1.1rem',
                py: 1.5,
                px: 4,
                borderRadius: 3,
                textTransform: 'uppercase',
                letterSpacing: 1,
                boxShadow: '0 8px 24px rgba(255, 107, 107, 0.3)',
                '&:hover': {
                  boxShadow: '0 12px 32px rgba(255, 107, 107, 0.5)',
                  transform: 'translateY(-2px)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Fuse Pokémon
            </Button>
          </Badge>
        </Box>
      )}

      <PokemonDetail
        pokemon={selectedDetailPokemon}
        open={detailDialogOpen}
        onClose={() => setDetailDialogOpen(false)}
        isFavorite={selectedDetailPokemon && favorites.has(selectedDetailPokemon.id)}
        onToggleFavorite={() => {
          if (selectedDetailPokemon) {
            handleToggleFavorite(selectedDetailPokemon.id);
          }
        }}
      />

      <FusionScreen
        open={fusionDialogOpen}
        onClose={() => setFusionDialogOpen(false)}
        selectedPokemons={selectedPokemons}
        onFusionComplete={handleFusionComplete}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default App;
