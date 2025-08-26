import React, { useState, useEffect, useMemo } from 'react';
import { Grid, Typography, Paper } from '@mui/material';
import FilterControls from '../components/FilterControls';
import SummaryCards from '../components/SummaryCards';
import SpendingsTable from '../components/SpendingsTable';
import SpendingsPieChart from '../components/SpendingsPieChart';
import "./Dashboard.css";

function Dashboard() {
  const [spendings, setSpendings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');

  const fetchSpendings = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/spendings`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setSpendings(data || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpendings();
  }, []);

  const filteredSpendings = useMemo(() => {
    let filtered = spendings;
    if (selectedMonth) {
      filtered = filtered.filter((s) => s.date.startsWith(selectedMonth));
    }
    if (selectedCategory) {
      filtered = filtered.filter((s) => s.category === selectedCategory);
    }
    if (searchKeyword) {
      const lowercasedKeyword = searchKeyword.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.description.toLowerCase().includes(lowercasedKeyword) ||
          s.category.toLowerCase().includes(lowercasedKeyword)
      );
    }
    return filtered;
  }, [spendings, selectedMonth, selectedCategory, searchKeyword]);

  const { uniqueMonths, uniqueCategories, totalSpendingsAllTime, filteredTotal } = useMemo(() => {
    const uniqueMonths = [...new Set(spendings.map((s) => s.date.slice(0, 7)))].sort().reverse();
    const uniqueCategories = [...new Set(spendings.map((s) => s.category))];
    const totalSpendingsAllTime = spendings.reduce((acc, s) => acc + s.amount, 0);
    const filteredTotal = filteredSpendings.reduce((acc, s) => acc + s.amount, 0);
    return { uniqueMonths, uniqueCategories, totalSpendingsAllTime, filteredTotal };
  }, [spendings, filteredSpendings]);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/spendings/delete?id=${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      fetchSpendings();
    } catch (error) {
      console.error('Error deleting spending:', error);
    }
  };

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  if (error) {
    return <Typography color="error">Error: {error}</Typography>;
  }

  return (
    <Grid className="custom-container">
        {/* Pie Chart */}
        <Grid className="custom-summary-piechart" spacing={3}> 
          <Grid xs={12}> 
             <SummaryCards className="custom-summary-cards"
             totalSpendings={totalSpendingsAllTime} 
             filteredTotal={filteredTotal} 
             cardSx={{ width: 250, minWidth: 250, maxWidth: 250 }}
             />
          </Grid>
          <Grid xs={12}> 
            <SpendingsPieChart data={filteredSpendings} />
          </Grid>
        </Grid>

      {/* Right Column: Table */}
      <Grid xs={12} lg={6}> 
        <Grid xs={12}> 
          <Paper sx={{ p: 2, mb: 2 }}>
            <FilterControls
              months={uniqueMonths}
              categories={uniqueCategories}
              selectedMonth={selectedMonth}
              setSelectedMonth={setSelectedMonth}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              searchKeyword={searchKeyword}
              setSearchKeyword={setSearchKeyword}
            />
          </Paper>
        </Grid>
        <SpendingsTable spendings={filteredSpendings} onDelete={handleDelete} />
      </Grid>
    </Grid>
  );
}

export default Dashboard;
