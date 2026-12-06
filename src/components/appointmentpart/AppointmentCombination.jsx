import AppointmentCanlender from "./AppointmentCanlender";
import "./AppointmentCombination.scss";
import AppointmentSlot from "./AppointmentSlot";

function AppointmentCombination({ month_in_word, year, day }) {
  return (
    <>
      <div className="AppointmentCombination">
        <AppointmentCanlender
          month_in_word={month_in_word}
          year={year}
          day={day}
        />
        <AppointmentSlot />
      </div>
    </>
  );
}

export default AppointmentCombination;
