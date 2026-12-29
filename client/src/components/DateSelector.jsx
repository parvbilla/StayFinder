import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import "./DateSelector.css";

const DateSelector = ({ roomId, setCheckIn, setCheckOut }) => {

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [disabledRanges, setDisabledRanges] = useState([]);

  /* FETCH BOOKED DATES */
  useEffect(() => {

    const fetchAvailability = async () => {

      try {

        const res = await axios.get(
          `http://localhost:5000/api/bookings/availability/${roomId}`
        );

        const ranges = res.data.map((b) => ({
          start: new Date(b.checkIn),
          end: new Date(b.checkOut)
        }));

        setDisabledRanges(ranges);

      } catch (err) {
        console.log("Availability fetch error", err);
      }

    };

    if (roomId) fetchAvailability();

  }, [roomId]);

  /* CHECK BLOCKED DATES */

  const isDateBlocked = (date) => {

    return disabledRanges.some((range) =>
      date >= range.start && date <= range.end
    );

  };

  return (

    <div className="date-selector">

      {/* CHECK IN */}

      <div className="date-field">

        <label>Check-In</label>

        <DatePicker
          selected={startDate}
          onChange={(date) => {

            setStartDate(date);
            setCheckIn(date.toISOString().split("T")[0]);

            if (endDate && date > endDate) {
              setEndDate(null);
            }

          }}
          filterDate={(date) => !isDateBlocked(date)}
          minDate={new Date()}
          placeholderText="Select check-in"
        />

      </div>


      {/* CHECK OUT */}

      <div className="date-field">

        <label>Check-Out</label>

        <DatePicker
          selected={endDate}
          onChange={(date) => {

            setEndDate(date);
            setCheckOut(date.toISOString().split("T")[0]);

          }}
          filterDate={(date) => !isDateBlocked(date)}
          minDate={startDate || new Date()}
          placeholderText="Select check-out"
        />

      </div>

    </div>

  );

};

export default DateSelector;