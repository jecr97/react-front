import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  IconButton,
  Tooltip,
  Badge
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  CheckCircle as CheckCircleIcon,
  Info as InfoIcon
} from '@mui/icons-material';

// Type colors matching official Pokémon games
export function getTypeColor(type) {
  const colors = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC'
  };
  return colors[type] || '#68A090';
}

function PokemonCard({
  pokemon,
  isFavorite,
  isSelected,
  onToggleFavorite,
  onToggleSelect,
  onCardClick,
  onInfoClick,
  selectionCount
}) {
  const mainType = pokemon.types?.[0]?.type?.name || 'normal';
  const typeColor = getTypeColor(mainType);

  return (
    <Box
      sx={{
        perspective: '1000px',
        '&:hover .card-inner': {
          transform: 'translateY(-8px)',
          boxShadow: `0 20px 40px rgba(${parseInt(typeColor.slice(1).slice(0, 2), 16)}, ${parseInt(typeColor.slice(1).slice(2, 4), 16)}, ${parseInt(typeColor.slice(1).slice(4, 6), 16)}, 0.3)`
        }
      }}
    >
      <Card
        className="card-inner"
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer',
          background: isSelected ? `linear-gradient(135deg, ${typeColor}22 0%, ${typeColor}11 100%)` : 'white',
          border: isSelected ? `3px solid ${typeColor}` : '1px solid #e0e0e0',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: `linear-gradient(90deg, ${typeColor}, transparent)`,
            zIndex: 1
          }
        }}
        onClick={onCardClick}
      >
        {/* Selection Badge */}
        {isSelected && (
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              zIndex: 2,
              background: typeColor,
              color: 'white',
              width: 32,
              height: 32,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '1rem'
            }}
          >
            {selectionCount}
          </Box>
        )}

        {/* Image Container */}
        <Box sx={{
          background: `linear-gradient(135deg, ${typeColor}15 0%, transparent 100%)`,
          p: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: 160,
          position: 'relative'
        }}>
          <img
            src={pokemon.image || pokemon.sprites?.front_default || 'https://via.placeholder.com/140x140'}
            alt={pokemon.name}
            style={{
              width: 120,
              height: 120,
              objectFit: 'contain',
              filter: isSelected ? 'drop-shadow(0 0 8px rgba(255,255,255,0.5))' : 'none'
            }}
          />
        </Box>

        <CardContent sx={{ flexGrow: 1, pb: 1 }}>
          {/* Name */}
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 700,
              color: typeColor,
              mb: 0.5,
              fontSize: '1.1rem'
            }}
          >
            {pokemon.name?.charAt(0).toUpperCase() + pokemon.name?.slice(1)}
          </Typography>

          {/* ID & Generation */}
          <Typography variant="caption" sx={{ color: '#999', mb: 1, display: 'block' }}>
            #{pokemon.id} • {pokemon.generation || 'Unknown'}
          </Typography>

          {/* Types */}
          <Box sx={{ display: 'flex', gap: 0.5, mb: 1.5, flexWrap: 'wrap' }}>
            {pokemon.types?.slice(0, 2).map(type => (
              <Chip
                key={type.type?.name}
                label={type.type?.name?.charAt(0).toUpperCase() + type.type?.name?.slice(1)}
                size="small"
                sx={{
                  backgroundColor: getTypeColor(type.type?.name),
                  color: 'white',
                  fontWeight: 600,
                  height: 24
                }}
              />
            ))}
          </Box>

          {/* Main Stats */}
          {pokemon.stats && pokemon.stats.length > 0 && (
            <Box sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 0.5,
              mb: 1,
              p: 1,
              backgroundColor: '#f5f5f5',
              borderRadius: 1
            }}>
              {['hp', 'attack', 'defense'].map((statName) => {
                const stat = pokemon.stats?.find(s => s.stat?.name === statName);
                const displayName = statName === 'hp' ? 'HP' : statName.slice(0, 3).toUpperCase();
                return (
                  <Box key={statName} sx={{ textAlign: 'center' }}>
                    <Typography variant="caption" sx={{ color: '#666', fontWeight: 600 }}>
                      {displayName}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        color: typeColor,
                        fontSize: '0.95rem'
                      }}
                    >
                      {stat?.base_stat || '-'}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          )}

          {/* Fused Indicator */}
          {pokemon.isFused && (
            <Box sx={{
              p: 0.75,
              backgroundColor: '#FFD70015',
              borderRadius: 1,
              border: '1px solid #FFD700',
              mb: 1
            }}>
              <Typography variant="caption" sx={{ color: '#FFD700', fontWeight: 700 }}>
                ✨ FUSED • RE-FUSIBLE
              </Typography>
            </Box>
          )}
        </CardContent>

        {/* Action Buttons */}
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 0.5,
          p: 1,
          borderTop: '1px solid #eee'
        }} onClick={(e) => e.stopPropagation()}>
          <Tooltip title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
            <IconButton
              size="small"
              onClick={onToggleFavorite}
              sx={{
                color: isFavorite ? '#FF6B6B' : '#ccc',
                '&:hover': { color: '#FF6B6B' }
              }}
            >
              {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
          </Tooltip>

          <Tooltip title={isSelected ? 'Deselect for fusion' : 'Select for fusion'}>
            <IconButton
              size="small"
              onClick={onToggleSelect}
              sx={{
                color: isSelected ? typeColor : '#ccc',
                '&:hover': { color: typeColor }
              }}
              disabled={!isSelected && selectionCount >= 3}
            >
              <CheckCircleIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="View details">
            <IconButton
              size="small"
              onClick={onInfoClick}
              sx={{
                color: '#667eea',
                '&:hover': { color: '#764ba2' }
              }}
            >
              <InfoIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Card>
    </Box>
  );
}

export default PokemonCard;
