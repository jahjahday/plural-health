import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Icon from "./icons/icons";

interface CustomCalendarProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export default function CustomCalendar({ selectedDate, onDateChange }: CustomCalendarProps) {
  const [activeStartDate, setActiveStartDate] = useState(new Date());

  function formatHeader(date: Date) {
    return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }

  return (
    <div className="w-full bg-[#5D6B86] text-white p-6 shadow-md">
      <div className="flex justify-between items-center mb-6">
        <button>
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.26667 4.79999H16M0 4.79999H2.13333M4.26667 0.533325H16M0 0.533325H2.13333M4.26667 9.06666H16M0 9.06666H2.13333" stroke="white" strokeWidth="1.06667" />
          </svg>

        </button>
        <div className="flex items-center gap-4">
          <button onClick={() => setActiveStartDate(new Date(activeStartDate.getFullYear(), activeStartDate.getMonth() - 1))}>
            <FiChevronLeft size={20} />
          </button>
          <p className="text-lg font-medium">{formatHeader(activeStartDate)}</p>
          <button onClick={() => setActiveStartDate(new Date(activeStartDate.getFullYear(), activeStartDate.getMonth() + 1))}>
            <FiChevronRight size={20} />
          </button>
        </div>
        <button>
          <Icon name="time" />
        </button>
      </div>

      {/* Calendar */}
      <div className="w-[75%] mx-auto">
        <Calendar
          onChange={(val) => val instanceof Date && onDateChange(val)}
          value={selectedDate}
          activeStartDate={activeStartDate}
          onActiveStartDateChange={({ activeStartDate }) => setActiveStartDate(activeStartDate!)}
          calendarType="gregory"
          showNeighboringMonth={false}
          formatShortWeekday={(locale, date) => ["S", "M", "T", "W", "T", "F", "S"][date.getDay()]}
          className="border-none bg-transparent react-calendar-custom"
          tileClassName={({ date }) =>
            date.toDateString() === selectedDate.toDateString()
              ? "bg-white/30 rounded-full text-white font-medium w-10 h-10 flex items-center justify-center"
              : "text-white font-semibold text-[14px] leading-[18px]"
          }
        />
      </div>
    </div>
  );
}
