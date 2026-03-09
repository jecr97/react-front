import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Button,
  Chip,
  Grid,
  LinearProgress
} from '@mui/material';
import { createFusedPokemon } from '../services/pokemonApi';
import { getTypeColor } from './PokemonCard';

function FusionScreen({ open, onClose, selectedPokemons, onFusionComplete }) {
  const [fusedPokemon, setFusedPokemon] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (open && selectedPokemons.length > 0) {
      performFusion();
    }
  }, [open, selectedPokemons]);

  const performFusion = () => {
    setIsCreating(true);
    // Simulate fusion animation
    setTimeout(() => {
      const newFused = createFusedPokemon(selectedPokemons);
      setFusedPokemon(newFused);
      setIsCreating(false);
    }, 1500);
  };

  const handleAccept = () => {
    if (fusedPokemon) {
      onFusionComplete(fusedPokemon);
      onClose();
    }
  };

  const handleRegenerate = () => {
    performFusion();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', fontWeight: 700 }}>
        🔥 Pokémon Fusion Engine 🔥
      </DialogTitle>

      <DialogContent sx={{ pt: 3, background: 'linear-gradient(to bottom, #1a1a2e 0%, #16213e 100%)', minHeight: 400 }}>
        {isCreating ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" sx={{ color: 'white', mb: 2 }}>
              Fusing Pokémon...
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 4 }}>
              {selectedPokemons.map((p, i) => (
                <Box key={i} sx={{ animation: 'pulse 1.5s infinite' }}>
                  <img
                    src={p.image || p.sprites?.front_default}
                    alt={p.name}
                    style={{ width: 80, height: 80, objectFit: 'contain' }}
                  />
                </Box>
              ))}
            </Box>
            <LinearProgress sx={{ mb: 2 }} />
          </Box>
        ) : fusedPokemon ? (
          <Box>
            {/* Parent Pokemons */}
            <Typography variant="body2" sx={{ color: '#aaa', textAlign: 'center', mb: 2 }}>
              Parents: {selectedPokemons.map(p => p.name).join(' + ')}
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 3 }}>
              {selectedPokemons.map((p, i) => (
                <Box key={i} sx={{ textAlign: 'center' }}>
                  <img
                    src={p.image || p.sprites?.front_default}
                    alt={p.name}
                    style={{ width: 70, height: 70, objectFit: 'contain', opacity: 0.7 }}
                  />
                  <Typography variant="body2" sx={{ color: '#aaa', fontSize: '0.75rem' }}>
                    {p.name}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box sx={{ textAlign: 'center', my: 2 }}>
              <Typography sx={{ color: '#FFD700', fontSize: '2rem' }}>⚡</Typography>
            </Box>

            {/* Fused Pokemon */}
            <Box sx={{
              background: 'linear-gradient(135deg, rgba(255,200,0,0.1) 0%, rgba(255,100,0,0.1) 100%)',
              borderRadius: 2,
              p: 2,
              textAlign: 'center',
              border: '2px solid #FFD700'
            }}>
              <img
                    src={fusedPokemon.image || fusedPokemon.sprites?.front_default}
                style={{ width: 120, height: 120, objectFit: 'contain' }}
              />

              <Typography variant="h5" sx={{ color: '#FFD700', fontWeight: 700, mt: 1 }}>
                {fusedPokemon.name.toUpperCase()}
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, my: 1, flexWrap: 'wrap' }}>
                {fusedPokemon.types?.map((type, i) => (
                  <Chip
                    key={i}
                    label={type.type?.name?.charAt(0).toUpperCase() + type.type?.name?.slice(1)}
                    sx={{
                      backgroundColor: getTypeColor(type.type?.name),
                      color: 'white',
                      fontWeight: 600
                    }}
                    size="small"
                  />
                ))}
              </Box>

              {/* Stats */}
              <Box sx={{ mt: 2, textAlign: 'left' }}>
                <Typography variant="body2" sx={{ color: '#aaa', fontWeight: 600, mb: 1 }}>
                  STATS
                </Typography>
                <Grid container spacing={1}>
                  {fusedPokemon.stats?.map((stat, i) => (
                    <Grid item xs={6} key={i}>
                      <Box sx={{ background: 'rgba(255,255,255,0.05)', p: 1, borderRadius: 1 }}>
                        <Typography variant="caption" sx={{ color: '#aaa' }}>
                          {stat.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#FFD700', fontWeight: 700 }}>
                          {stat.value}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Box>
          </Box>
        ) : null}
      </DialogContent>

      <DialogActions sx={{ background: '#1a1a2e', gap: 1, p: 2 }}>
        {!isCreating && fusedPokemon && (
          <Button
            onClick={handleRegenerate}
            variant="outlined"
            sx={{ color: '#FFD700', borderColor: '#FFD700' }}
          >
            Regenerate
          </Button>
        )}
        <Button onClick={onClose} sx={{ color: '#aaa' }}>
          Cancel
        </Button>
        {!isCreating && fusedPokemon && (
          <Button
            onClick={handleAccept}
            variant="contained"
            sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
          >
            Accept
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

export default FusionScreen;
