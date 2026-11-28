import { CardContainer, Card } from "../ui/Card.jsx";
import "./ClinicList.scss";

function ClinicList({ clinics }) {
  if (!clinics?.length) return <p>No clinics found.</p>;

  return (
    <CardContainer>
      {clinics.map((clinic) => (
        <Card key={clinic.Clinic_ID}>
          <div className="clinicInformation">
            <h1>{clinic.Clinic_Name}</h1>
            <p>{clinic.Clinic_Address}</p>
          </div>
        </Card>
      ))}
    </CardContainer>
  );
}

export default ClinicList;
