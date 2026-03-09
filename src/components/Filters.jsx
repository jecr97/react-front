import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Button,
  CircularProgress
} from '@mui/material';
import { getAllTypes } from '../services/pokemonApi';

function Filters({ onFilterChange, loading }) {
  const [types, setTypes] = useState([]);
  const [selectedType, setSelectedType] = useState('');
  const [searchName, setSearchName] = useState('');
  const [generation, setGeneration] = useState('');
  const [typesLoading, setTypesLoading] = useState(true);

  useEffect(() => {
    loadTypes();
  }, []);

  const loadTypes = async () => {
    const typesList = await getAllTypes();
    setTypes(typesList);
    setTypesLoading(false);
  };

  const handleTypeChange = (event) => {
    const value = event.target.value;
    setSelectedType(value);
    onFilterChange({ type: value, name: searchName, generation });
  };

  const handleNameChange = (event) => {
    const value = event.target.value;
    setSearchName(value);
    onFilterChange({ type: selectedType, name: value, generation });
  };

  const handleGenerationChange = (event) => {
    const value = event.target.value;
    setGeneration(value);
    onFilterChange({ type: selectedType, name: searchName, generation: value });
  };

  const handleReset = () => {
    setSelectedType('');
    setSearchName('');
    setGeneration('');
    onFilterChange({ type: '', name: '', generation: '' });
  };

  return (
    <Box sx={{
      background: 'rgba(255,255,255,0.08)',
      backdropFilter: 'blur(10px)',
      borderRadius: 2,
      p: 2,
      mb: 3,
      border: '1px solid rgba(255,255,255,0.1)'
    }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <TextField
          label="Search Pokémon Name"
          value={searchName}
          onChange={handleNameChange}
          size="small"
          sx={{
            flex: 1,
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
              '&:hover fieldset': { borderColor: '#667eea' },
              color: 'white'
            },
            '& .MuiInputBase-input::placeholder': { color: 'rgba(255,255,255,0.5)' },
            '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.7)' }
          }}
        />

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Type</InputLabel>
          <Select
            value={selectedType}
            onChange={handleTypeChange}
            label="Type"
            sx={{
              color: 'white',
              '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' },
              '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#667eea' },
              '& .MuiSvgIcon-root': { color: 'white' }
            }}
          >
            <MenuItem value="">All Types</MenuItem>
            {typesLoading ? (
              <MenuItem disabled><CircularProgress size={20} /></MenuItem>
            ) : (
              types.map(type => (
                <MenuItem key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </MenuItem>
              ))
            )}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Generation</InputLabel>
          <Select
            value={generation}
            onChange={handleGenerationChange}
            label="Generation"
            sx={{
              color: 'white',
              '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' },
              '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#667eea' },
              '& .MuiSvgIcon-root': { color: 'white' }
            }}
          >
            <MenuItem value="">All Generations</MenuItem>
            <MenuItem value="Gen I">Gen I</MenuItem>
            <MenuItem value="Gen II">Gen II</MenuItem>
            <MenuItem value="Gen III">Gen III</MenuItem>
            <MenuItem value="Gen IV">Gen IV</MenuItem>
            <MenuItem value="Gen V">Gen V</MenuItem>
            <MenuItem value="Gen VI">Gen VI</MenuItem>
            <MenuItem value="Gen VII">Gen VII</MenuItem>
            <MenuItem value="Gen VIII+">Gen VIII+</MenuItem>
          </Select>
        </FormControl>

        <Button
          onClick={handleReset}
          variant="outlined"
          sx={{
            color: 'white',
            borderColor: 'rgba(255,255,255,0.3)',
            '&:hover': { borderColor: '#667eea', backgroundColor: 'rgba(102,126,234,0.1)' }
          }}
        >
          Reset
        </Button>
      </Stack>
    </Box>
  );
}

export default Filters;
