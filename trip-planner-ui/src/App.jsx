import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";
import LandingPage from "./pages/LandingPage";
import PlannerPage from "./pages/PlannerPage";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route element={<Layout />}>

          <Route path="/" element={<LandingPage />} />

          <Route path="/planner" element={<PlannerPage />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;