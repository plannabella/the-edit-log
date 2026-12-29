import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ContentPlanner from "./ContentPlanner";

createRoot(document.getElementById("root")!).render(<StrictMode><ContentPlanner /></StrictMode>);
