'use client';
import { Box, CircularProgress, InputAdornment, Stack, TextField, Typography } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import CircleIcon from '@mui/icons-material/Circle';

import { useDebounce, useFetch } from "../utils/hooks";
import { formatTimeRange } from "../utils/convertDate";
import { useMemo, useState } from "react";
import { DataGridComponent } from "./DataGrid/DataGridComponent";
import { veryableBlue } from "@/theme/globalStyles";


export default function Home() {
  const { data, loading, error } = useFetch('https://frontend-challenge.veryableops.com/');
  const [checkins, setCheckins] = useState<Record<string, 'in' | 'out'>>(() => {
    try {
      const stored = localStorage.getItem('operatorChecks');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);


  const filteredData = useMemo(() => {
    if (!data || !debouncedSearch) return data;

    const q = debouncedSearch.toLowerCase();

    return data.filter(op =>
      op.opTitle.toLowerCase().includes(q) ||
      op.publicId.toLowerCase().includes(q) ||
      op.operators.some(o =>
        `${o.firstName} ${o.lastName}`.toLowerCase().includes(q)
      )
    );
  }, [data, debouncedSearch]);

  const handleToggle = (id: string, checked: boolean) => {
    setCheckins(prev => {
      const value: 'in' | 'out' = checked ? 'in' : 'out';
      const updated = { ...prev, [id]: value };
      localStorage.setItem('operatorChecks', JSON.stringify(updated));
      return updated;
    });
  };

  if (loading) {
    return (
      <Box
        sx={{
          width: '100%',
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography color="error">Failed to load data.</Typography>
      </Box>
    );
  }

  // UI text is hardcoded for this task
  // In real applications, labels should be fetched from the API
  // or a shared i18n/labels object to support localization

  return (
    <Stack sx={{ p: 4 }} spacing={4}>
      <Typography variant="h1" sx={{ textAlign: 'center' }}>Ops Dashboard</Typography>
      <TextField
        placeholder="Search by Operation Title, Public ID or Operator Name"
        value={search}
        onChange={e => setSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" style={{ color: veryableBlue }} />
            </InputAdornment>
          ),
        }}
      />
      {filteredData && filteredData.map(op => (
        <Box key={op.publicId} sx={{ mb: 4 }}>
          <Typography variant="h5">{op.opTitle}</Typography>
          <Typography variant="h5">
            Public ID: {op.publicId}
            <CircleIcon sx={{ fontSize: 8, mx: 1, verticalAlign: 'middle', color: veryableBlue }} />
            Operators Needed: {op.operatorsNeeded}
          </Typography>
          <Typography variant="h5">
            {formatTimeRange(op.startTime, op.endTime)}
          </Typography>

          <Box sx={{ height: 300, mt: 2 }}>
            <DataGridComponent
              ops={op.operators}
              checkins={checkins}
              onToggle={handleToggle}
            />
          </Box>
        </Box>
      ))}
    </Stack>
  );
}
