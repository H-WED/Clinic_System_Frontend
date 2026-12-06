import DoctorDiscriptions from "../components/clinicpart/DoctorDiscriptions.jsx";
import AppointmentCanlender from "../components/appointmentpart/AppointmentCanlender.jsx";
import apiURL from "../api/apiUrl.js";
import useLoad from "../api/useload.js";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import AppointmentCombination from "../components/appointmentpart/AppointmentCombination.jsx";

function DoctorDiscription() {
  // State ---------------------------
  const { id } = useParams();
  const doctorURL = `${apiURL}/doctor_information/${id}`;
  const [doctor, loadmessages] = useLoad(doctorURL);
  const [month] = useState(new Date().getMonth());
  const [year] = useState(new Date().getFullYear());
  const [day] = useState(new Date().getDate());
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const navigate = useNavigate();
  // Handlers ------------------------

  const generateCanlender = () => {
    let first_day = new Date(year, month, 1);
    let firstDayIndex = first_day.getDay();
    let last_day = new Date(year, month + 1, 0);
    let totalDays = last_day.getDate();
    let today = new Date();
    let todays = today.getDate();
    let currentMonth = today.getMonth();
    let currentYear = today.getFullYear();

    let days = [];
    let blanks = [];

    for (let i = 0; i < firstDayIndex; i++) {
      blanks.push(" ");
    }

    for (let i = 0; i < totalDays; i++) {
      let date = i + 1;
      let isToday =
        date === todays && month === currentMonth && year === currentYear;
      days.push({ date: date, isToday: isToday });
    }
    let calendarDays = [...blanks, ...days];
    console.log(calendarDays);
    return calendarDays;
  };
  if (loadmessages === null)
    return (
      <p className="error">
        Could not load discription. Please try again later.
      </p>
    );
  if (doctor === null) return <p>Loading doctors...</p>;
  let calendarData = generateCanlender();
  console.log("Parent:", calendarData);
  return (
    <>
      <button onClick={() => navigate(-1)}>back</button>
      <DoctorDiscriptions DoctorDiscriptions={doctor[0]} />
      <AppointmentCombination
        month_in_word={monthNames[month]}
        year={year}
        day={calendarData}
      />
    </>
  );
}

export default DoctorDiscription;
