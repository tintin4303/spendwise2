import React from 'react';
import { Grid, TextField, MenuItem, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const FilterControls = ({
  categories,
  months,
  selectedMonth,
  setSelectedMonth,
  selectedCategory,
  setSelectedCategory,
  searchKeyword,
  setSearchKeyword,
}) => {
  return (
    <>
    {/* Month */}
    <Grid container spacing={2} alignItems="center">
      <Grid item xs={12} sm={6}> 
        <TextField
          select
          label="Month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          fullWidth
          variant="outlined"
          sx={{ display: 'flex' }}
          SelectProps={{ displayEmpty: true }}
          InputLabelProps={{ shrink: true }}

        >
          <MenuItem value="">All Months</MenuItem>
          {months.map((month) => (
            <MenuItem key={month} value={month}>
              {month}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      {/* Category Selector */}
      <Grid item xs={12}> 
        <TextField
          select
          label="Category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          fullWidth
          variant="outlined"
          sx={{ display: 'flex' }}
          SelectProps={{ displayEmpty: true }}
          InputLabelProps={{ shrink: true }}
        >
          <MenuItem value="">All Categories</MenuItem>
          {categories.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {cat}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      {/* Search box */}
      <Grid item xs={12} className="custom-search"> 
        <TextField
          label="Search"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          fullWidth
          variant="outlined"
          sx={{ display: 'flex' }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Grid>
      </Grid>

      </>
  );
};

export default FilterControls;