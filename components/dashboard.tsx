"use client";

import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import NewPatientModal from "./newPatientModal";
import NavBar from "./navBar";
import DataTable from "./dataTable";
import DropdownMenu from "@/utils/dropDownMenu";
import { dummyPatients } from "@/utils/patients";
import AppointmentModal from "./appointmentModal";
import Icon from "@/components/icons/icons";

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [clinicsOpen, setClinicsOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [filters, setFilters] = useState({ clinic: "All", gender: "All", sort: "None" });
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const clinicsRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  const applyFilterOrSort = (type: string, value: string) => {
    setLoading(true);
    setFilters((prev) => ({ ...prev, [type]: value }));
    setTimeout(() => setLoading(false), 500);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoading(true);
    setSearchQuery(e.target.value);
    setTimeout(() => setLoading(false), 500);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (clinicsRef.current && !clinicsRef.current.contains(event.target as Node)) {
        setClinicsOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredPatients = dummyPatients
    .filter((patient) => patient.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter((patient) => filters.clinic === "All" ? true : patient.clinic === filters.clinic)
    .filter((patient) => filters.gender === "All" ? true : patient.gender.toLowerCase() === filters.gender.toLowerCase())
    .sort((a, b) => {
      if (filters.sort === "Patient Name: A-Z") return a.name.localeCompare(b.name);
      if (filters.sort === "Patient Name: Z-A") return b.name.localeCompare(a.name);
      if (filters.sort === "Patient ID: Ascending") return a.cardId.localeCompare(b.cardId);
      if (filters.sort === "Patient ID: Descending") return b.cardId.localeCompare(a.cardId);
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#EDF0F8] px-4 sm:px-6 py-4">
      <NavBar />
      <div className="border-[#DFE2E9] my-4 border-2 w-full" />

      {/* Search bar */}
      <div className="flex  items-center gap-2 mb-4 px-2 py-1 bg-white rounded-lg shadow-sm w-full sm:w-1/2 mx-auto">
        <div className="flex items-center gap-2 w-full">
          <Icon name="search" />
          <input
            type="text"
            placeholder="Find patient"
            autoFocus
            value={searchQuery}
            onChange={handleSearch}
            className="w-full px-4 py-2 border-0 rounded-lg text-sm text-[#A6AFC2] font-medium focus:outline-none"
          />
        </div>
        <div className="flex gap-2 mt-2 sm:mt-0">
          <Icon name="fingerPrint" />
          <Icon name="drop" />
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
        <button
          className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
          onClick={() => setIsModalOpen(true)}
        >
          Add new patient
          <Icon name="plus" />
        </button>

        <button
          className="bg-primary text-white px-5 py-2 rounded-lg text-sm flex gap-2 items-center cursor-pointer w-full sm:w-auto justify-center"
          onClick={() => setActiveModal("Create appointment")}
        >
          Create appointment
          <Icon name="calendar2" />
        </button>
      </div>

      <NewPatientModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      {activeModal === "Add new patient" && <NewPatientModal onClose={() => setActiveModal(null)} isOpen />}
      {activeModal === "Create appointment" && <AppointmentModal onClose={() => setActiveModal(null)} isOpen />}

      <div className="flex flex-col sm:flex-row justify-between text-sm text-gray-600 mb-3 gap-2 sm:gap-0">
        <div className="flex  gap-4 items-start sm:items-center font-bold p-4 overflow-x-auto mx-auto md:mx-0">
          <span className="font-semibold text-darkPrimary whitespace-nowrap">Appointments</span>

          <div className="relative" ref={clinicsRef}>
            <span
              className="text-darkPrimary cursor-pointer flex items-center gap-1"
              onClick={() => setClinicsOpen(!clinicsOpen)}
            >
              All clinics {clinicsOpen ? <FiChevronUp /> : <FiChevronDown />}
            </span>
            {clinicsOpen && (
              <DropdownMenu
                onClose={() => setClinicsOpen(false)}
                onSelect={(value) => applyFilterOrSort("clinic", value)}
                groups={[{ items: [{ label: "All" }, { label: "Accident and Emergency" }, { label: "Neurology" }, { label: "Cardiology" }, { label: "Gastroenterology" }, { label: "Renal" }] }]}
              />
            )}
          </div>

          <div className="relative" ref={sortRef}>
            <div
              className="flex items-center gap-1 text-darkPrimary cursor-pointer"
              onClick={() => setSortOpen(!sortOpen)}
            >
              <Icon name="dropdown" />
              Sort by
            </div>
            {sortOpen && (
              <DropdownMenu
                onClose={() => setSortOpen(false)}
                onSelect={(value) => applyFilterOrSort("sort", value)}
                groups={[
                  { heading: "Patient Name", items: [{ label: "Patient Name: A-Z" }, { label: "Patient Name: Z-A" }] },
                  { heading: "Patient ID", items: [{ label: "Patient ID: Ascending" }, { label: "Patient ID: Descending" }] },
                  { heading: "Gender", items: [{ label: "Gender: Male" }, { label: "Gender: Female" }] },
                ]}
              />
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center md:justify-start gap-2 whitespace-nowrap">
          <span className="text-[#677597] font-medium">1 - 20 <span className="text-darkPrimary">of</span> 197</span>
          <div className="bg-[#E6E8EB] border-[#DFE2E9] p-0.5 rounded-md cursor-pointer"><Icon name="left" /></div>
          <div className="border border-[#DFE2E9] bg-white p-0.5 rounded-md cursor-pointer"><Icon name="right" /></div>
        </div>
      </div>

      {/* DataTable */}
      <DataTable setActiveModal={setActiveModal} data={filteredPatients} loading={loading} />
    </div>
  );
}
