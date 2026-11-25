import React from 'react';
import { createRoot } from 'react-dom/client';
import SimpleLocationPage from '../../components/SimpleLocationPage.jsx';
import '../../index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SimpleLocationPage slug="bangladesh" />
  </React.StrictMode>
);
