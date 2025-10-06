import { render } from "preact";
import { App } from "./app.tsx";
import "./index.css";
import { reproduction, reproduction2 } from "./reproduction.ts";

render(<App />, document.getElementById("app")!);

reproduction();
reproduction2();
