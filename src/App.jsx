import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import MainPage from "./pages/MainPage.jsx";
import Doctor from "./pages/Doctor.jsx";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/Clinic/:id" element={<Doctor />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
