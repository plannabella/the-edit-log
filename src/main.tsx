import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ContentPlanner from "./ContentPlanner";
import Privacy from "./Privacy";
import Terms from "./Terms";
import "./styles.css"
const path = window.location.pathname.replace(/\/$/, "");

const page =
  path === "/privacy" ? <Privacy /> :
  path === "/terms" ? <Terms /> :
  <ContentPlanner />;

createRoot(document.getElementById("root")!).render(<StrictMode>{page}</StrictMode>);