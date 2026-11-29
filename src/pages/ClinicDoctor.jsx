import Doctor_block from "../components/clinicpart/Doctor_block.jsx";
import apiURL from "../api/apiUrl.js";
import useLoad from "../api/useload.js";
import { useNavigate, useParams } from "react-router-dom";

function ClinicDoctor() {
  // State ---------------------------
  const { id } = useParams();
  const doctorURL = `${apiURL}/clinic/${id}/doctor_information`;
  const [doctor, loadmessages] = useLoad(doctorURL);
  const navigate = useNavigate();
  // Handlers ------------------------

  if (loadmessages === null)
    return (
      <p className="error">Could not load doctors. Please try again later.</p>
    );
  if (doctor === null) return <p>Loading doctors...</p>;

  return (
    <>
      <button onClick={() => navigate("/")}>back</button>
      <Doctor_block
        Doctors={doctor}
        onClick={(doctorid) => {
          navigate(`/Doctor/${doctorid}`);
        }}
      />
    </>
  );
}

export default ClinicDoctor;
