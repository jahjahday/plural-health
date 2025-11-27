import { useEffect, useRef, useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";
import { HiOutlineChevronRight } from "react-icons/hi";
import { IoMdFingerPrint } from "react-icons/io";
import "react-calendar/dist/Calendar.css";
import CustomCalendar from "./appointmentCalendar";
import Icon from "./icons/icons";

interface AppointmentModalProps {
  onClose: () => void;
  isOpen?: boolean;
}

export default function AppointmentModal({ onClose }: AppointmentModalProps) {
  const [showClinicModal, setShowClinicModal] = useState(false);
  const [showTypeModal, setShowTypeModal] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState("Clinic");
  const [selectedType, setSelectedType] = useState("Walk-in");
  const [patientQuery, setPatientQuery] = useState("");
  const [showPatientDropdown, setShowPatientDropdown] = useState(false);

  const [selectedDate, setSelectedDate] = useState(new Date());

  const modalRef = useRef<HTMLDivElement>(null);
  const clinicRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);

  const patients = [
    "Aikpopoidon Endurance - PLAT-S/009089",
    "Aikpopoidon Feranmi - PLAT-S/0124789",
    "Aikpopoidon Selena - PLAT-S/0035689",
    "Aikpopoidon Selena - PLAT-S/009092",
  ];


  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
      if (
        clinicRef.current &&
        !clinicRef.current.contains(event.target as Node)
      ) {
        setShowClinicModal(false);
      }
      if (typeRef.current && !typeRef.current.contains(event.target as Node)) {
        setShowTypeModal(false);
      }
      if (
        showPatientDropdown &&
        !(event.target as HTMLElement).closest("#patient-dropdown")
      ) {
        setShowPatientDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose, showPatientDropdown]);

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });


  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm">
      <div
        ref={modalRef}
        className="
  w-full sm:w-[90%] md:w-[75%] lg:w-[60%] xl:w-[50%]
  max-h-[90vh] overflow-hidden flex flex-col
  rounded-2xl shadow-lg bg-[#EDF0F8]
"

      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-8 bg-[#EEF1FF]">
          <h2 className="text-xl font-semibold text-darkPrimary">
            Add new appointment
          </h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-900"
          >
            <IoCloseSharp className="text-darkPrimary bg-[#DFE2E9] rounded-full h-8 w-8 p-1" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto bg-[#EEF1FF]">

          <div className="relative">
            <div
              className="flex border items-center p-2 rounded-xl bg-white"
              onClick={() => setShowPatientDropdown(!showPatientDropdown)}
            >
              <FiSearch className="text-[#A6AFC2]" size={20} />
              <input
                type="text"
                placeholder="Find patient"
                value={patientQuery}
                onChange={(e) => setPatientQuery(e.target.value)}
                className="w-full rounded-md px-4 border-0 py-2 text-gray-700 focus:border-0 focus:outline-none focus:ring-0"
              />
              <div className="flex items-center gap-2">

                <IoMdFingerPrint className="text-[#A6AFC2]" size={20} />
                <Icon name="drop" />
              </div>
            </div>

            {showPatientDropdown && (
              <div
                id="patient-dropdown"
                className="absolute w-full bg-white border rounded-md mt-1 max-h-40 overflow-y-auto z-50"
              >
                {patients
                  .filter((p) =>
                    p.toLowerCase().includes(patientQuery.toLowerCase())
                  )
                  .map((p) => (
                    <div
                      key={p}
                      className="px-4 py-2 hover:bg-[#D7E3FC] cursor-pointer"
                      onClick={() => {
                        setPatientQuery(p);
                        setShowPatientDropdown(false);
                      }}
                    >
                      <p className="text-darkPrimary">{p}</p>
                    </div>
                  ))}
              </div>
            )}
          </div>

          <div className="relative">
            <div
              className="flex justify-between text-gray-600 border-b border-[#CDD8F3] pb-2 cursor-pointer"
              onClick={() => setShowClinicModal(true)}
            >
              <span className="text-textColor font-medium">Clinic</span>
              <span className="flex items-center text-darkPrimary font-semibold">
                {selectedClinic} <HiOutlineChevronRight />
              </span>
            </div>

            {showClinicModal && (
              <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/20">
                <div
                  ref={clinicRef}
                  className="w-full md:w-[50%] lg:w-[40%] xl:w-[30%] rounded-xl p-4 shadow-xl bg-[#F7F8FA] border border-gray-200"
                >
                  <div className="flex justify-between items-center mb-4 p-2">
                    <h2 className="text-darkPrimary font-bold text-[1.375rem]">
                      Clinic
                    </h2>
                    <button className="cursor-pointer">
                      <IoCloseSharp
                        className="text-darkPrimary bg-[#DFE2E9] rounded-full h-8 w-8 p-1"
                        onClick={() => setShowClinicModal(false)}
                      />
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Search clinic"
                    className="w-full border border-[#DFE2E9] text-[#A6AFC2] bg-white rounded-lg pl-4 pr-10 py-2 focus:outline-none mb-3"
                  />
                  {[
                    "Accident and Emergency",
                    "Neurology",
                    "Cardiology",
                    "Gastroenterology",
                    "Renal",
                  ].map((clinic) => (
                    <div
                      key={clinic}
                      className="p-4 cursor-pointer text-darkPrimary font-medium hover:bg-gray-100"
                      onClick={() => {
                        setSelectedClinic(clinic);
                        setShowClinicModal(false);
                      }}
                    >
                      {clinic}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <div
              className="flex justify-between text-gray-600 border-b border-[#CDD8F3] pb-2 cursor-pointer"
              onClick={() => setShowTypeModal(true)}
            >
              <span className="text-textColor font-medium">Title</span>
              <span className="flex items-center text-darkPrimary font-semibold">
                {selectedType} <HiOutlineChevronRight />
              </span>
            </div>

            {showTypeModal && (
              <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/20">
                <div
                  ref={typeRef}
                  className="w-full md:w-[50%] lg:w-[40%] xl:w-[30%] rounded-xl p-4 shadow-xl bg-[#F7F8FA] border border-gray-200"
                >
                  <div className="flex justify-between items-center  mb-4 p-2">
                    <h2 className="text-darkPrimary font-bold text-[1.375rem]">
                      Appointment type
                    </h2>

                    <button className="cursor-pointer">
                      <IoCloseSharp
                        className="text-darkPrimary bg-[#DFE2E9] rounded-full h-8 w-8 p-1"
                        onClick={() => setShowTypeModal(false)}
                      />
                    </button>
                  </div>

                  <p className="text-darkPrimary font-medium leading-[100%]">
                    New (Walk-in, Referral, Consult)
                  </p>

                  {["Walk-in", "Referral", "Consult"].map((item) => (
                    <div
                      key={item}
                      className="flex justify-between items-center px-4 py-3 cursor-pointer text-[#677597] font-medium hover:bg-gray-100"
                      onClick={() => {
                        setSelectedType(item);
                        setShowTypeModal(false);
                      }}
                    >
                      <span>{item}</span>
                      {selectedType === item && (
                        <span className="text-lg">
                          {" "}
                          <Icon name="done" />{" "}
                        </span>
                      )}
                    </div>
                  ))}
                  <div className="my-2"></div>
                  {["Follow-up", "For Medical Exam"].map((item) => (
                    <div
                      key={item}
                      className="flex justify-between items-center py-3 cursor-pointer text-darkPrimary font-medium hover:bg-gray-100"
                      onClick={() => {
                        setSelectedType(item);
                        setShowTypeModal(false);
                      }}
                    >
                      <span>{item}</span>
                      {selectedType === item && (
                        <span className="text-lg"> <Icon name="done" /></span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between pb-2 text-gray-600 relative">
            <span className="text-textColor font-medium leading-[100%]">Time</span>
            <div className="flex gap-4">
              <span className="flex items-center text-darkPrimary font-semibold" >
                {formatDate(selectedDate)}
              </span>
              <span className="flex items-center text-darkPrimary font-semibold" >
                08:00AM
              </span>

            </div>
          </div>
        </div>


        {/* Calendar */}
        <div className="p-4 sm:p-0 ">
          <CustomCalendar selectedDate={selectedDate} onDateChange={setSelectedDate} />
        </div>


        {/* Repeat */}
        <div className="flex justify-between items-center p-6">
          <span className="text-textColor font-medium leading-[100%]">
            Repeat
          </span>
          <span className="text-darkPrimary cursor-pointer flex items-center font-semibold leading-[100%]">
            Does not repeat <HiOutlineChevronRight />
          </span>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4">
          <button
            className="px-6 py-2 border border-[#6658F4] rounded-lg text-[#6658F4] font-semibold leading-4"
            onClick={onClose}
          >
            Save & Close
          </button>
          <button className="px-6 py-2 bg-primary border border-primary text-white rounded-lg font-medium">
            Create invoice
          </button>
        </div>
      </div>
    </div>
  );
}
