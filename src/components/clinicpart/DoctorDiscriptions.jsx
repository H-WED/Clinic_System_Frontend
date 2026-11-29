import SecondVersionDoctorPicture from "../picture/SecondVersionDoctorPicture";
import "./DoctorDiscriptions.scss";
function DoctorDiscriptions({ DoctorDiscriptions }) {
  return (
    <div className="DoctorInformation">
      <SecondVersionDoctorPicture />
      <h1>{DoctorDiscriptions.doctor_name}</h1>
      <p>{DoctorDiscriptions.description}</p>
    </div>
  );
}
export default DoctorDiscriptions;
