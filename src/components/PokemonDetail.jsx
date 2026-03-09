import React from 'react';
import {
  Dialog,
  DialogContent,
  Typography,
  Box,
  Chip,
  Grid,
  LinearProgress,
  IconButton
} from '@mui/material';
import { Close as CloseIcon, Favorite as FavoriteIcon, FavoriteBorder as FavoriteBorderIcon } from '@mui/icons-material';
import { getTypeColor } from './PokemonCard';

function PokemonDetail({ pokemon, open, onClose, isFavorite, onToggleFavorite }) {
  if (!pokemon) return null;

  const renderStat = (stat) => {
    // Handle both API stats and fused pokemon stats
    const statName = stat.stat?.name || stat.name || 'unknown';
    const statValue = stat.base_stat || stat.value || 0;
    const percentage = (statValue / 255) * 100;
    
    return (
      <Box key={statName} sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {statName.toUpperCase()}
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {statValue}
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={percentage}
          sx={{
            height: 6,
            borderRadius: 3,
            backgroundColor: '#eee',
            '& .MuiLinearProgress-bar': {
              backgroundColor: getTypeColor(pokemon.types?.[0]?.type?.name || 'normal')
            }
          }}
        />
      </Box>
    );
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <Box sx={{ position: 'relative', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', p: 2 }}>
        <IconButton
          onClick={onClose}
          sx={{ position: 'absolute', right: 8, top: 8, color: 'white' }}
        >
          <CloseIcon />
        </IconButton>
        
        <IconButton
          onClick={onToggleFavorite}
          sx={{ position: 'absolute', right: 50, top: 8, color: 'white' }}
        >
          {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>

        <Box sx={{ textAlign: 'center' }}>
          <img
            src={pokemon.image || pokemon.sprites?.front_default || 'https://via.placeholder.com/200'}
            alt={pokemon.name}
            style={{ width: 180, height: 180, objectFit: 'contain' }}
          />
        </Box>
      </Box>

      <DialogContent sx={{ pt: 3 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, textAlign: 'center' }}>
          {pokemon.name?.charAt(0).toUpperCase() + pokemon.name?.slice(1)}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 2, flexWrap: 'wrap' }}>
          {pokemon.types?.map(type => (
            <Chip
              key={type.type?.name}
              label={type.type?.name?.charAt(0).toUpperCase() + type.type?.name?.slice(1)}
              sx={{
                backgroundColor: getTypeColor(type.type?.name),
                color: 'white',
                fontWeight: 600
              }}
            />
          ))}
        </Box>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={6}>
            <Typography variant="body2" color="text.secondary">Height</Typography>
            <Typography variant="h6">{(pokemon.height * 0.1).toFixed(1)}m</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="body2" color="text.secondary">Weight</Typography>
            <Typography variant="h6">{(pokemon.weight * 0.1).toFixed(1)}kg</Typography>
          </Grid>
        </Grid>

        <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
          Base Stats
        </Typography>
        {pokemon.stats?.map(renderStat)}

        {pokemon.abilities && pokemon.abilities.length > 0 && (
          <>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mt: 3 }}>
              Abilities
            </Typography>
            {pokemon.abilities.map(ability => (
              <Chip
                key={ability.ability?.name}
                label={ability.ability?.name?.replace('-', ' ').toUpperCase()}
                variant="outlined"
                sx={{ mr: 1, mb: 1 }}
              />
            ))}
          </>
        )}

        {pokemon.generation && (
          <Box sx={{ mt: 3, p: 1.5, backgroundColor: '#f0f0f0', borderRadius: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Generation: {pokemon.generation}
            </Typography>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default PokemonDetail;
