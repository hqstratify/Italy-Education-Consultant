import React from 'react';
import { createRoot } from 'react-dom/client';
import LocationsHub from './LocationsHub.jsx';
import '../index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LocationsHub />
  </React.StrictMode>
);
