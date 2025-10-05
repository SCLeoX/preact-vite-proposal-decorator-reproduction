import { render } from "preact";
import { App } from "./app.tsx";
import "./index.css";
import { reproduction } from "./reproduction.ts";

render(<App />, document.getElementById("app")!);

reproduction();
