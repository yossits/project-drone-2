import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./theme/theme-provider";
import MainLayout from "./components/MainLayout";
import DashboardPage from "./pages/DashboardPage";
import FlightControllerPage from "./pages/FlightControllerPage";
import FlightMapPage from "./pages/FlightMapPage";
import GroundStationPage from "./pages/GroundStationPage";
import ModemPage from "./pages/ModemPage";
import CameraPage from "./pages/CameraPage";
import NetworksPage from "./pages/NetworksPage";
import UsersPage from "./pages/UsersPage";
import ApplicationPage from "./pages/ApplicationPage";

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="drone-ui-theme">
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route
              path="/flight-controller"
              element={<FlightControllerPage />}
            />
            <Route path="/flight-map" element={<FlightMapPage />} />
            <Route path="/ground-station" element={<GroundStationPage />} />
            <Route path="/modem" element={<ModemPage />} />
            <Route path="/camera" element={<CameraPage />} />
            <Route path="/networks" element={<NetworksPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/application" element={<ApplicationPage />} />
          </Routes>
        </MainLayout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
