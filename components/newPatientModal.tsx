import { useEffect } from "react";
import { IoIosInformationCircle } from "react-icons/io";
import Icon from "./icons/icons";
import { IoCloseSharp } from "react-icons/io5";

interface PatientModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export default function NewPatientModal({ isOpen, onClose }: PatientModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#EDF0F8] rounded-2xl shadow-lg w-[90%] border max-w-5xl p-6 sm:p-8 z-50 overflow-y-auto max-h-[90vh]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-darkPrimary">
              Add new patient
            </h2>
            <p className="text-textColor text-sm font-medium mt-1">
              Fill in the patient information in the fields provided below
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl self-end sm:self-auto cursor-pointer"
          >
            <IoCloseSharp className="text-darkPrimary bg-[#DFE2E9] rounded-full h-8 w-8 p-1" />
          </button>
        </div>

        <div className="flex flex-col lg:flex-row justify-between gap-6 mb-6">
          <div className="flex flex-col lg:flex-row items-center lg:items-center gap-4 lg:gap-8 w-full lg:w-3/4">
            <div className="rounded-full bg-[#A6AFC2] w-20 h-20 flex items-center justify-center shrink-0">
              <Icon name="profile3" />
            </div>
            <div className="flex flex-col gap-3 w-full">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 flex-wrap">
                <button className="px-4 py-2 bg-primary text-white rounded-lg flex gap-2 items-center justify-center w-full sm:w-auto">
                  Take patient's picture
                  <Icon name="arrowDown" />
                </button>
                <button className="px-4 py-2 bg-primary text-white rounded-lg flex gap-2 items-center justify-center w-full sm:w-auto">
                  Add fingerprint
                  <Icon name="fingerPrint" />
                </button>
              </div>
              <p className="text-[#7A90C2] text-sm font-medium ">
                Patient picture should be updated by reception personnel
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-2 w-full lg:w-1/3">
            <div className="flex gap-1 justify-start sm:justify-end bg-[#D7E3FC] border-[#EFF1F4] border p-2 rounded-md md:w-[80%]">
              <IoIosInformationCircle className="text-[#FF8B00]" />
              <p className="text-darkPrimary text-xs sm:text-[0.625rem] leading-[100%] w-[70%] sm:w-[90%]">
                If there is an existing Patient ID, input the patient’s existing ID into the field
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <p className="text-textColor font-semibold text-sm">Patient ID</p>
              <span className="font-medium bg-white rounded-md p-2 flex items-center gap-2 sm:gap-6 text-[#A6AFC2] w-full sm:w-auto justify-between">
                HOSP98765433
                <IoIosInformationCircle className="text-[#A6AFC2]" />
              </span>
            </div>
          </div>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* First Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-20 xl:gap-30 col-span-full">

            {/* First Name */}
            <div className="flex gap-1 w-full lg:w-56 xl:w-64">
              <input
                placeholder="First name"
                className="flex-1 border border-[#DFE2E9] bg-white placeholder:text-[#A6AFC2] text-black px-3 py-2 rounded-lg text-sm focus:outline-none h-10"
              />
              <Icon name="cancel" />
            </div>

            {/* Middle Name */}
            <div className="flex items-center w-full lg:w-56 xl:w-64">
              <input
                placeholder="Middle name"
                className="flex-1 border border-[#DFE2E9] bg-white placeholder:text-[#A6AFC2] text-black px-3 py-2 rounded-lg text-sm focus:outline-none h-10"
              />
            </div>

            {/* Last Name */}
            <div className="flex gap-1 w-full lg:w-56 xl:w-64">
              <input
                placeholder="Last name"
                className="flex-1 border border-[#DFE2E9] bg-white placeholder:text-[#A6AFC2] text-black px-3 py-2 rounded-lg text-sm focus:outline-none h-10"
              />
              <Icon name="cancel" />
            </div>

            {/* Title */}
            <div className="flex items-center w-full lg:w-[120px]">
              <select className="border border-[#DFE2E9] bg-white text-[#A6AFC2] px-3 py-2 rounded-lg text-sm w-full focus:outline-none h-10">
                <option>Title</option>
              </select>
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 col-span-full">

            <div className="flex gap-1 w-full">
              <input
                type="date"
                className="border border-[#DFE2E9] bg-white text-[#A6AFC2] px-3 rounded-lg text-sm w-full focus:outline-none h-10"
              />
              <Icon name="cancel" />
            </div>

            <div className="flex gap-1 w-full">
              <select className="border border-[#DFE2E9] bg-white text-[#A6AFC2] px-3 rounded-lg text-sm w-full focus:outline-none h-10">
                <option>Gender</option>
              </select>
              <Icon name="cancel" />
            </div>

            <div className="flex gap-1 w-full">
              <input
                type="number"
                placeholder="Phone number"
                className="border border-[#DFE2E9] bg-white placeholder:text-[#A6AFC2] text-black px-3 rounded-lg text-sm w-full focus:outline-none h-10"
              />
              <Icon name="cancel" />
            </div>

            <div className="flex flex-col justify-center gap-1">
              <p className="text-textColor font-semibold text-sm">Is patient new to the hospital?</p>
              <input
                type="radio"
                className="h-6 w-6 appearance-none bg-white border border-[#D1D5DB] rounded-full shadow-sm checked:bg-white checked:border-primary checked:ring-2 checked:ring-primary"
              />
            </div>
          </div>

        </form>




        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-40">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl border font-semibold border-[#6658F4] bg-white text-[#6658F4] w-full sm:w-auto"
          >
            Save & Close
          </button>
          <button className="px-6 py-2 rounded-xl bg-primary font-semibold text-white w-full sm:w-auto">
            Create appointment
          </button>
        </div>
      </div>
    </div>
  );
}
