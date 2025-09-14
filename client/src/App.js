import { useState } from "react";
import Navbar from "./components/Navbar";
import Guidebook from "./pages/Guidebook";
import ProductPage from "./pages/ProductPage";
import useTelegram from "./hooks/useTelegram";
import "./App.css";

function App() {
  useTelegram(); // Ініціалізація Telegram Web App

  const [selectedProductId, setSelectedProductId] = useState(null);

  return (
    <div>
      <Navbar />
      {selectedProductId ? (
        <ProductPage
          id={selectedProductId}
          goBack={() => setSelectedProductId(null)}
        />
      ) : (
        <Guidebook onSelectProduct={setSelectedProductId} />
      )}
    </div>
  );
}

export default App;

/*import AppRouter from "./router/router";
import Navbar from "./components/Navbar";
import "./App.css";
import useTelegram from "./hooks/useTelegram";

function App() {
  useTelegram();
  return (
    <div>
      <Navbar />
      <AppRouter />
    </div>
  );
}

export default App;
*/