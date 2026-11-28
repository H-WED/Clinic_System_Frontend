import { CardContainer, Card } from "../ui/Card.jsx";
import "./ClinicList.scss";

function ClinicList({ clinics, onClick }) {
  if (!clinics?.length) return <p>No clinics found.</p>;

  return (
    <CardContainer>
      {clinics.map((clinic) => (
        <Card key={clinic.Clinic_ID}>
          <div onClick={() => onClick(clinic)}>
            <div className="clinicInformation">
              <h1>{clinic.Clinic_Name}</h1>
              <p>{clinic.Clinic_Address}</p>
            </div>
            <div className="clinicInformation_status">
                  <p>{clinic.Status}</p>
            </div>
          </div>
        </Card>
      ))}
    </CardContainer>
  );
}

export default ClinicList;
