import ClinicList from "../components/clinic/ClinicList.jsx";
import apiURL from "../api/apiUrl.js";
import useLoad from "../api/useload.js";

function MainPage() {
  const clinicURL = `${apiURL}/clinic`;
  const [clinic, loadmessages] = useLoad(clinicURL);

  if (loadmessages === null)
    return (
      <p className="error">Could not load clinics. Please try again later.</p>
    );
  if (clinic === null) return <p>Loading clinics...</p>;

  return <ClinicList clinics={clinic} />;
}

export default MainPage;
