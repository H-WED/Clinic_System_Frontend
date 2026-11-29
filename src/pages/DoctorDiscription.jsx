import DoctorDiscriptions from "../components/clinicpart/DoctorDiscriptions.jsx";
import apiURL from "../api/apiUrl.js";
import useLoad from "../api/useload.js";
import { useNavigate, useParams } from "react-router-dom";

function DoctorDiscription() {
  // State ---------------------------
  const { id } = useParams();
  const doctorURL = `${apiURL}/doctor_information/${id}`;
  const [doctor, loadmessages] = useLoad(doctorURL);
  const navigate = useNavigate();
  // Handlers ------------------------

  if (loadmessages === null)
    return (
      <p className="error">
        Could not load discription. Please try again later.
      </p>
    );
  if (doctor === null) return <p>Loading doctors...</p>;

  return (
    <>
      <button onClick={() => navigate(-1)}>back</button>
      <DoctorDiscriptions DoctorDiscriptions={doctor[0]} />
    </>
  );
}

export default DoctorDiscription;
