"use client";

interface DropdownItem {
  label: string;
  value?: string;
  onClick?: () => void;
}

interface DropdownGroup {
  heading?: string;
  items: DropdownItem[];
  id?: number;
}

interface DropdownMenuProps {
  groups: DropdownGroup[];
  onClose: () => void;
  className?: string;
  onSelect: (value: string) => void
}

export default function DropdownMenu({
  groups,
  onClose,
  className,
  onSelect
}: DropdownMenuProps) {
  return (
    <div
      className={`absolute bg-[#F7F8FA] shadow-md rounded-lg border border-gray-200 w-60 z-50 ${className}`}
      onClick={(e) => e.stopPropagation()}
      onMouseLeave={onClose}
    >
      {groups.map((group, idx) => (
        <div key={group.id || idx} className="px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold whitespace-nowrap text-[#A6AFC2] text-[0.75rem] border-primary pl-2 mb-2">
              {group.heading}
            </p>
            {group.heading && (
              <p className="border-b w-full border-[#DFE2E9]" />
            )}
          </div>
          {group.items.map((item) => (
            <button
              key={item.label}
              className="block w-full text-left px-2 py-2 mb-1 text-darkPrimary leading-4 font-medium hover:bg-gray-100 rounded"
              onClick={() => {
                item.onClick?.();
                onSelect(item.label);
                onClose();
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
