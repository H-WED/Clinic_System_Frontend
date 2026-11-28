import { CardContainer, Card } from "../ui/Card.jsx";
import "./AppointmentList.scss";

function AppointmentList({ appointments, onClick }) {
  if (!appointments?.length) return <p>No clinics found.</p>;

  return (
    <CardContainer>
      {appointments.map((appointment) => (
        <Card key={appointment.Clinic_ID}>
          <div onClick={() => onClick(appointment)}>
            <div className="appointmentInformation">
              <h1>{appointment.Clinic_Name}</h1>
              <p>{appointment.Clinic_Address}</p>
            </div>
            
          </div>
        </Card>
      ))}
    </CardContainer>
  );
}

export default AppointmentList;
