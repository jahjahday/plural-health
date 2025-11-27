export default function ActionMenu({ onClose, onSelect }: any) {
  const actions = [
    "Create appointment",
    "Create invoice",
    "View patient profile",
    "View next of kin",
    "Add demographic info",
    "Update insurance details",
    "Scan paper records",
  ];

  return (
    <div
      className="absolute right-4 top-10 bg-white shadow-md rounded-lg border border-gray-200 w-48 z-50"
      onClick={(e) => e.stopPropagation()}
      onMouseLeave={onClose}
    >
      {actions.map((item) => (
        <button
          key={item}
          className="block w-full text-left px-4 py-1 my-3 text-[0.875rem] leading-4 font-semibold text-primary hover:bg-[#E7E7FC]"
          onClick={(e) => {
            e.stopPropagation();
            onSelect && onSelect(item);
            onClose();
          }}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
