import { Route, Routes } from 'react-router-dom';
import Playground from './playground/index.jsx';

function Home() {
  return (
    <div>
      <h1>Clay DS</h1>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pg/*" element={<Playground />} />
    </Routes>
  );
}
