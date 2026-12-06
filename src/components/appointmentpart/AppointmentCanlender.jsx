import "./AppointmentCanlender.scss";

function AppointmentCanlender({ month_in_word, year, day }) {
  return (
    <>
      <div className="container">
        <div className="canlender">
          <span className="monthpicker" id="monthpicker">
            {month_in_word}
          </span>
          <div className="yearpicker">
            <span className="prev-year">{"<"}</span>
            <label id="selectedyear">{year}</label>
            <span className="next-year">{">"}</span>
          </div>
        </div>
        <div className="canlender-body">
          <div className="canlender-week-days">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>
          <div className="canlender-day">
            {day.map((days, index) => (
              <div className={days.isToday ? "today" : ""} key={index}>
                {days.date}
              </div>
            ))}
          </div>
          <div className="month-list"></div>
        </div>
      </div>
    </>
  );
}

export default AppointmentCanlender;
