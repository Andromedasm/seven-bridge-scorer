import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import Routes from "./routes";
import { initTheme } from "./lib/theme";
import { ToastProvider } from "./components/ui/toast";

export default function App() {
  useEffect(() => {
    initTheme();
  }, []);

  return (
    <ToastProvider>
      <BrowserRouter basename={import.meta.env.VITE_WEB_BASE}>
        <Routes />
      </BrowserRouter>
    </ToastProvider>
  );
}

