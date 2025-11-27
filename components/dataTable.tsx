import Icon from "@/components/icons/icons";
import { getStatusStyle } from "@/utils/statusStyles";
import Image from "next/image";
import React, { useState } from "react";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import ActionMenu from "./action";
import RandomIconCell from "./icons/randomIconCell";
import { SkeletonRow } from "./tableSkeleton";

export default function DataTable({ setActiveModal, data, loading }: any) {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [menuOpenRow, setMenuOpenRow] = useState<number | null>(null);

  if (loading) {
    return (
      <div className="rounded-xl overflow-hidden bg-white p-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonRow key={i} />
        ))}
      </div>
    );
  }

  return (
    <>
      <div
        className="rounded-xl hidden lg:block overflow-x-auto w-full"
        onClick={() => setMenuOpenRow(null)}
      >
        <div className="flex text-[#A6AFC2] font-bold text-sm py-3 pl-20 px-4 min-w-[800px]">
          <div className="lg:min-w-8 xl:min-w-28 2xl:min-w-60">#</div>
          <div className="w-[23%] min-w-[180px] ">Patient Information</div>
          <div className="w-[0%] min-w-[130px]"></div>
          <div className="w-[14%] min-w-[120px]">Clinic</div>
          <div className="w-[11%] min-w-[100px] 2xl:w-[10%]">Wallet bal. (₦)</div>
          <div className="xl:w-[11%] 2xl:w-[10%] lg:min-w-[8%] min-w-[120px] flex items-center gap-1">
            Date/Time{" "}
            <span className="text-[#0B0C7D]">
              <Icon name="calendar3" />
            </span>
          </div>
          <div className="w-[15%] min-w-[140px] text-center">Status</div>
        </div>

        {/* Body */}
        <div className="w-full min-w-[800px]">
          {data.length === 0 && (
            <div className="text-center py-6 text-gray-500">
              No matching patients found
            </div>
          )}

          {data.map((p: any) => (
            <React.Fragment key={p.id}>
              <div
                className="flex items-center bg-white hover:bg-[#DFE2E9] transition-all duration-200 border-l-4 border-[#FF9D33] rounded-lg mb-2 group"
                onClick={() =>
                  expandedRow === p.id ? setExpandedRow(null) : setExpandedRow(p.id)
                }
              >
                {/* # */}
                <div className="w-[12%] min-w-20 py-4 px-4 flex items-center gap-2">
                  <button className="text-darkPrimary flex flex-col gap-3">
                    {p.id === 1 && <Icon name="blueForbidden" />}
                    {expandedRow === p.id ? <FiChevronDown /> : <FiChevronRight />}
                  </button>
                  <span className="font-semibold text-darkPrimary pl-8">{p.id}</span>
                </div>

                <div className="w-[22%] min-w-[180px] py-4">
                  <div className="flex items-center gap-3">
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={p.name}
                        width={35}
                        height={35}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center font-bold text-white">
                        {p.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-darkPrimary">{p.name}</p>
                      <p className="text-xs text-textColor font-bold">
                        {p.cardId} • {p.gender} • {p.age}
                      </p>
                    </div>
                  </div>
                </div>

                {/* New / Icon */}
                <div className=" min-w-[120px] py-4 px-4 flex items-center justify-between">
                  {p.new ? (
                    <span className="text-darkPrimary bg-[#D0D1FB] text-[0.75rem] font-semibold rounded-md py-1 px-2">
                      {p.new}
                    </span>
                  ) : (
                    "'"
                  )}
                  <RandomIconCell />
                </div>

                {/* Clinic */}
                <div className="w-[14%] min-w-[120px] py-4 px-4 text-darkPrimary font-semibold">
                  {p.clinic}
                </div>

                {/* Wallet */}
                <div className="w-[10%] min-w-[100px] py-4 px-4 text-darkPrimary font-semibold">
                  {p.wallet}
                </div>

                {/* Date/Time */}
                <div className="w-[14%] min-w-[120px] py-4 px-4">
                  {(() => {
                    const { color } = getStatusStyle(p.status.label);
                    return (
                      <>
                        <p className="font-semibold" style={{ color }}>
                          {p.time}
                        </p>
                        <p className="text-xs font-semibold" style={{ color }}>
                          {p.date}
                        </p>
                      </>
                    );
                  })()}
                </div>

                {/* Status */}
                <div className="w-[15%] min-w-[140px] py-4 px-4 flex justify-center">
                  {(() => {
                    const { color, bg, icon } = getStatusStyle(p.status.label);
                    return (
                      <span
                        className="px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2 justify-between w-full xl:w-[80%]"
                        style={{ backgroundColor: bg, color }}
                      >
                        {p.status.label}
                        {icon}
                      </span>
                    );
                  })()}
                </div>

                {/* Action Menu */}
                <div className="relative w-[5%] min-w-[60px] py-4 px-4 flex justify-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuOpenRow(menuOpenRow === p.id ? null : p.id);
                    }}
                    className="p-1 hover:bg-gray-200 rounded-full cursor-pointer"
                  >
                    <Icon name="dots" />
                  </button>

                  {menuOpenRow === p.id && (
                    <div
                      className="absolute right-8 z-20"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ActionMenu
                        onClose={() => setMenuOpenRow(null)}
                        onSelect={(action: string) => {
                          console.log("Selected action:", action);
                          setActiveModal(action);
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Expanded Content */}
              {expandedRow === p.id && (
                <div className="bg-gray-50 px-4 py-4 text-gray-600 mb-2 rounded-md">
                  {p.name}...
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 w-full" onClick={() => setMenuOpenRow(null)}>
        {data.length === 0 && (
          <div className="text-center py-6 text-gray-500">
            No matching patients found
          </div>
        )}

        {data.map((p: any) => (
          <div
            key={p.id}
            className="bg-white rounded-lg shadow-sm p-4 flex flex-col gap-3 hover:bg-[#DFE2E9] transition-all relative"
          >
            {/* Top Row: ID, expand, name */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <button className="text-darkPrimary flex items-center gap-1" onClick={() =>
                  expandedRow === p.id ? setExpandedRow(null) : setExpandedRow(p.id)
                }>
                  {expandedRow === p.id ? <FiChevronDown /> : <FiChevronRight />}
                </button>
                <span className="font-semibold text-darkPrimary">{p.id}</span>
              </div>

              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpenRow(menuOpenRow === p.id ? null : p.id);
                  }}
                  className="p-1 hover:bg-gray-200 rounded-full"
                >
                  <Icon name="dots" />
                </button>
                {menuOpenRow === p.id && (
                  <div
                    className="absolute right-0 z-20 mt-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ActionMenu
                      onClose={() => setMenuOpenRow(null)}
                      onSelect={(action: string) => setActiveModal(action)}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Patient Info */}
            <div className="flex items-center gap-3">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={p.name}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-white">
                  {p.name.charAt(0)}
                </div>
              )}
              <div className="flex flex-col">
                <p className="font-semibold text-darkPrimary">{p.name}</p>
                <p className="text-xs text-textColor font-bold">
                  {p.cardId} • {p.gender} • {p.age}
                </p>
              </div>
            </div>

            {/* Clinic, Wallet, New/Icons */}
            <div className="flex flex-wrap gap-2 justify-between items-center text-sm">
              {p.new && (
                <span className="bg-[#D0D1FB] px-2 py-1 rounded-md font-semibold text-darkPrimary">
                  {p.new}
                </span>
              )}
              <RandomIconCell />
              <span className="font-semibold text-darkPrimary">{p.clinic}</span>
              <span className="font-semibold text-darkPrimary">₦{p.wallet}</span>
            </div>

            {/* Date/Time & Status */}
            <div className="flex justify-between items-center text-sm mt-2">
              <div>
                {(() => {
                  const { color } = getStatusStyle(p.status.label);
                  return (
                    <>
                      <p className="font-semibold" style={{ color }}>
                        {p.time}
                      </p>
                      <p className="text-xs font-semibold" style={{ color }}>
                        {p.date}
                      </p>
                    </>
                  );
                })()}
              </div>
              <div>
                {(() => {
                  const { color, bg, icon } = getStatusStyle(p.status.label);
                  return (
                    <span
                      className="px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1"
                      style={{ backgroundColor: bg, color }}
                    >
                      {p.status.label}
                      {icon}
                    </span>
                  );
                })()}
              </div>
            </div>

            {/* Expanded content */}
            {expandedRow === p.id && (
              <div className="bg-gray-50 p-3 rounded-md text-gray-600 mt-2">
                Additional details about {p.name}...
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}