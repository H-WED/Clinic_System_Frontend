import Picture from "../picture/DoctorPicture.jsx";
import { CardContainers, Cards } from "../ui/DoctorCard.jsx";
import "./Doctor_block.scss";

function Doctor_block({ Doctors, onClick }) {
  if (!Doctors?.length) return <p>No Doctor found.</p>;

  return (
    <CardContainers>
      {Doctors.map((Doctor) => (
        <Cards key={Doctor.id}>
          <div className="DoctorCardContent" onClick={() => onClick(Doctor.id)}>
            <Picture />
            <div className="Doctor">
              <h1>{Doctor.doctor_name}</h1>
              <p>{Doctor.specialisation}</p>
            </div>
          </div>
        </Cards>
      ))}
    </CardContainers>
  );
}
export default Doctor_block;
