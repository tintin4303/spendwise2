import React from 'react';
import { Paper, Typography, TextField, MenuItem, Button, Grid, Box } from '@mui/material';
import dayjs from 'dayjs';

function Journal() {
  const [description, setDescription] = React.useState('');
  const [category, setCategory] = React.useState('');
  const [otherCategory, setOtherCategory] = React.useState('');
  const [amount, setAmount] = React.useState('');
  const [date, setDate] = React.useState(dayjs().format('YYYY-MM-DD'));

  const categories = [
    { value: 'food', label: 'Food' },
    { value: 'transport', label: 'Transport' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'utilities', label: 'Utilities' },
    { value: 'other', label: 'Other' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalCategory = category === 'other' ? otherCategory : category;

    const newEntry = {
      description,
      category: finalCategory,
      amount: parseFloat(amount),
      date,
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/spendings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newEntry),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const savedEntry = await response.json();
      console.log('Saved:', savedEntry);

      // Clear form
      setDescription('');
      setCategory('');
      setOtherCategory('');
      setAmount('');
      setDate(dayjs().format('YYYY-MM-DD'));
      // Maybe show a success message here in the future
    } catch (error) {
      console.error('Error adding spending:', error);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h5" component="h1" gutterBottom>
        Add New Spending
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid xs={12}> 
            <TextField
              label="Description"
              variant="outlined"
              fullWidth
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </Grid>
          <Grid xs={12}> 
            <TextField
              label="Amount (Baht)"
              type="number"
              variant="outlined"
              fullWidth
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              inputProps={{ min: 0, step: 0.01 }}
              required
            />
          </Grid>
          <Grid xs={12} sm={6}> 
            <TextField
              label="Date"
              type="date"
              fullWidth
              value={date}
              onChange={(e) => setDate(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
              required
            />
          </Grid>
          <Grid xs={12} sm={6}> 
            <TextField
              select
              label="Category"
              variant="outlined"
              fullWidth
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              sx={{ display: 'flex' }}
              SelectProps={{ displayEmpty: true }}
              InputLabelProps={{ shrink: true }} 
            >
              <MenuItem value="" disabled>Select a category</MenuItem> 
              {categories.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          {category === 'other' && (
            <Grid xs={12}> 
              <TextField
                label="Specify Other Category"
                variant="outlined"
                fullWidth
                value={otherCategory}
                onChange={(e) => setOtherCategory(e.target.value)}
                required
              />
            </Grid>
          )}
        </Grid>
      </form>
      <Button
        variant="contained"
        color="primary"
        size="large"
        fullWidth
        sx={{ mt: 3 }}
        onClick={handleSubmit}
      >
        Add Spending
      </Button>
      {(description || amount || category || date) && (
      <Grid xs={12}> 
        <Box sx={{ mt: 2, p: 2, bgcolor: 'action.hover', borderRadius: 1 }}>
          <Typography variant="subtitle1">Preview:</Typography>
          <Typography><strong>Description:</strong> {description}</Typography>
          <Typography><strong>Amount:</strong> Baht {amount}</Typography>
          <Typography><strong>Date:</strong> {date}</Typography>
          <Typography><strong>Category:</strong> {category === 'other' ? otherCategory : category}</Typography>
        </Box>
      </Grid>
      )}
    </Paper>
  );
}

export default Journal;
