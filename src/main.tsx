import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { getHeroByOwner } from "./bases/08-import-export.ts";
import { Owner } from "./bases/data/heroes.data.ts";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
console.log(getHeroByOwner(Owner.DC));
