import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { patchDomForTranslation } from "./i18n/reactDomPatch";

// Keeps React stable when the page is machine-translated into Kannada or Hindi.
patchDomForTranslation();

createRoot(document.getElementById("root")!).render(<App />);
