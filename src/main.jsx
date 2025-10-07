import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import NoteApp from "./components/NoteApp";
import "./styles/styles.css";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";

const root = createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <ThemeProvider>
      <LanguageProvider>
        <NoteApp />
      </LanguageProvider>
    </ThemeProvider>
  </BrowserRouter>
);
