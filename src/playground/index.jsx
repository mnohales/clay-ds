import { Navigate, Route, Routes } from 'react-router-dom';
import PlaygroundLayout from './layout/PlaygroundLayout';
import Color from './sections/Color';
import Typography from './sections/Typography';
import Spacing from './sections/Spacing';
import Radius from './sections/Radius';
import Grid from './sections/Grid';
import BrandMood from './sections/BrandMood';

export default function Playground() {
  return (
    <Routes>
      <Route element={<PlaygroundLayout />}>
        <Route index element={<Navigate to="/pg/color" replace />} />
        <Route path="color"      element={<Color />} />
        <Route path="typography" element={<Typography />} />
        <Route path="spacing"    element={<Spacing />} />
        <Route path="radius"     element={<Radius />} />
        <Route path="grid"       element={<Grid />} />
        <Route path="brand-mood" element={<BrandMood />} />
      </Route>
    </Routes>
  );
}
