import "./AppointmentSlot.scss";

function AppointmentSlot() {
  return (
    <>
      <div className="AppointmentSlot">
        <label>
          TimeSlot
          <select className="TimeSlot">
            {[
              "9:00 am",
              "10:00 am",
              "11:00 am",
              "1:00 pm",
              "2:00 pm",
              "3:00 pm",
              "4:00 pm",
              "5:00 pm",
            ].map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
        </label>
        <label>
          Reason(optional)
          <textarea className="ReasonSlot" placeholder="Enter your reason" />
        </label>
        <button className="submit"></button>
      </div>
    </>
  );
}

export default AppointmentSlot;
