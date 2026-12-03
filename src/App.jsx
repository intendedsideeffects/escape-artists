import Barplot from "./components/Barplot";
import { data } from "./data/data";
import "./App.css";

export default function App() {
  return (
    <main>
      <header>
        <h1>Escape artists</h1>
        <p>Number of laboratory-acquired infections, 1970–2021</p>
      </header>

      <Barplot
        width={700}
        height={425}
        data={data}
      />

      <footer>
        <p>
          Sources: Laboratory-Acquired Infection Database;
          American Biological Safety Association
        </p>
        <p className="credit">Inspired by The Economist</p>
      </footer>
    </main>
  );
}
