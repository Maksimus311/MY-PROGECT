import React from 'react';

// Роутер — только из react-router-dom
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// UI — только из MUI
import { AppBar, Toolbar, Typography, Button } from '@mui/material';

import Home from './pages/Home';
import ActiveSprint from './pages/ActiveSprint';
import AdminPanel from './pages/AdminPanel';

function App() {
  return (
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Мой проект
          </Typography>

          <Button color="inherit" component={Link} to="/">Домой</Button>
          <Button color="inherit" component={Link} to="/active">Активные спринты</Button>
          <Button color="inherit" component={Link} to="/admin">Админ</Button>
        </Toolbar>
      </AppBar>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/active" element={<ActiveSprint />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
