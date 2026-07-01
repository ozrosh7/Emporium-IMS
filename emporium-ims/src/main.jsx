import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { NextUIProvider } from '@nextui-org/react';
import App from "./App.jsx";
import { Provider } from "./provider.jsx";
import "@/styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
    <NextUIProvider>
      <Provider>
        <App />
      </Provider>
      </NextUIProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
