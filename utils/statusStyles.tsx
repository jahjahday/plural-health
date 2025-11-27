import Icon from "@/components/icons/icons";
import { JSX } from "react";

type StatusStyle = {
  color: string;
  bg: string;
  icon: React.ReactNode;
};

export const getStatusStyle = (status: string): StatusStyle => {
  const styles: Record<string, StatusStyle> = {
    processing: {
      color: "#D6AB00",
      bg: "#FFF6DB",
      icon: <Icon name="processing" />,
    },
    "not arrived": {
      color: "#FF2C2C",
      bg: "#FFDBDB",
      icon: <Icon name="notArrived" />,
    },
    "awaiting vitals": {
      color: "#A22CFF",
      bg: "#E9CCFF",
      icon: <Icon name="awaiting" />,
    },
    "awaiting doctor": {
      color: "#0B0C7D",
      bg: "#D0D1FB",
      icon: <Icon name="awaitingDoctor" />,
    },
    "admitted to ward": {
      color: "#FF8B00",
      bg: "#FFEFDB",
      icon: <Icon name="admitted" />,
    },
    "transferred to a&e": {
      color: "#A22CFF",
      bg: "#EFDBFF",
      icon: <Icon name="awaiting" />,
    },
    "seen doctor": {
      color: "#27AE60",
      bg: "#E2F8EB",
      icon: <Icon name="seen" />,
    },
  };

  return (
    styles[status.toLowerCase()] || {
      color: "#6B7280", // Default gray
      bg: "#F3F4F6",
      // icon: <></>,
    }
  );
};
