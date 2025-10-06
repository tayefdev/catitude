import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { preloadCriticalResources, addResourceHints, cleanupCache } from "./utils/performance";

// Initialize performance optimizations
preloadCriticalResources();
addResourceHints();
cleanupCache();

createRoot(document.getElementById("root")!).render(<App />);
