import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import 'leaflet/dist/leaflet.css';
import { LoaderProvider } from "./utils/useLoader";
import { AlertProvider } from "./utils/AlertContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AlertProvider>
        <LoaderProvider>
          <App />
        </LoaderProvider>
      </AlertProvider>
    </BrowserRouter>
  </React.StrictMode>
);
