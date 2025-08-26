import React from 'react';
import { Grid, Card, CardContent, Typography } from '@mui/material';

const SummaryCard = ({ title, value, color, sx }) => (
  <Card elevation={2} sx={sx}> 
    <CardContent>
      <Typography color="text.secondary" gutterBottom>
        {title}
      </Typography>
      <Typography variant="h5" component="div" sx={{ color: color || 'text.primary', fontWeight: 'bold' }}>
        Baht {value.toFixed(2)}
      </Typography>
    </CardContent>
  </Card>
);

const SummaryCards = ({ totalSpendings, filteredTotal, cardSx }) => { 
  return (
    <Grid container spacing={3}>
      <Grid sm={6}>
        <SummaryCard title="Total Spending (All Time)" value={totalSpendings} sx={cardSx} /> 
      </Grid>
      <Grid  sm={6}>
        <SummaryCard title="Total of Filtered" value={filteredTotal} color="primary.main" sx={cardSx} /> 
      </Grid>
    </Grid>
  );
};

export default SummaryCards;
