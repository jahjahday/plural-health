import { useState } from "react";
import ActionMenu from "./action";
import AppointmentModal from "./appointmentModal";

export default function PatientActions() {
  const [openModal, setOpenModal] = useState<string | null>(null);

  return (
    <>
      <ActionMenu
        onClose={() => setOpenModal(null)}
        onSelect={(action: string) => setOpenModal(action)}
      />

      {openModal === "Create appointment" && (
        <AppointmentModal onClose={() => setOpenModal(null)} />
      )}

      {openModal === "Create invoice" && (
        <div>{/* Invoice modal goes here */}</div>
      )}
    </>
  );
}
