import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { setupMockServer } from "./api/mock-server";

// Initialize mock API server
setupMockServer();

createRoot(document.getElementById("root")!).render(<App />);
