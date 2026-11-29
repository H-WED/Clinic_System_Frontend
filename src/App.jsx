import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import MainPage from "./pages/MainPage.jsx";
import ClinicDoctor from "./pages/ClinicDoctor.jsx";
import DoctorDiscription from "./pages/DoctorDiscription.jsx";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/Clinic/:id" element={<ClinicDoctor />} />
          <Route path="/Doctor/:id" element={<DoctorDiscription />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
