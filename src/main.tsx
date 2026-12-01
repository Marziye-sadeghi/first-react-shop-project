import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";
import { CartProvider } from "./context/cardcontext";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <CartProvider>
    <App />
  </CartProvider>
);