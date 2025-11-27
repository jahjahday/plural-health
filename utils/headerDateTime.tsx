import { useEffect, useState } from "react";

export default function HeaderDateTime() {
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();

      const formattedDate = now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });

      const formattedTime = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });

      setCurrentDate(formattedDate);
      setCurrentTime(formattedTime);
    };

    updateDateTime();

    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
      <span className="text-darkPrimary font-bold text-[1.125rem] leading-[22px]">
        {currentDate}
      </span>
      <span className="text-textColor font-semibold text-[1.125rem] leading-[22px]">
        {currentTime}
      </span>
    </div>
  );
}
