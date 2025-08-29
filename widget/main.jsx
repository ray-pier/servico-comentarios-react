import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("productId") || "default";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App productId={productId} />
  </React.StrictMode>
);
