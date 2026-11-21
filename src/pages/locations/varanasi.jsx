// Entry for /italy-education-consultants-varanasi/ — mirror the structure of the existing guide-page entries
// (same React/ReactDOM imports and global CSS import they use).
import React from "react";
import { createRoot } from "react-dom/client";
import "../../index.css";
import LocationPage from "../../components/LocationPage.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LocationPage id="L9" />
  </React.StrictMode>
);
