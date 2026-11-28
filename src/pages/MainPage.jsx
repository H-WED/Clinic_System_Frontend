import ClinicList from "../components/clinicpart/ClinicList.jsx";
import apiURL from "../api/apiUrl.js";
import useLoad from "../api/useload.js";
import { useNavigate } from "react-router-dom";

function MainPage() {
  // State ---------------------------
  const clinicURL = `${apiURL}/clinic`;

  const [clinic, loadmessages] = useLoad(clinicURL);
  const navigate = useNavigate();
  // Handlers ------------------------

  if (loadmessages === null)
    return (
      <p className="error">Could not load clinics. Please try again later.</p>
    );
  if (clinic === null) return <p>Loading clinics...</p>;

  return (
    <>
      <ClinicList
        clinics={clinic}
        onClick={(clinic) => {
          navigate(`/Clinic/${clinic.Clinic_ID}`);
        }}
      />
    </>
  );
}

export default MainPage;
