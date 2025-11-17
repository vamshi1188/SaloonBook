import { format, parseISO } from "date-fns";

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(value);
};

export const formatDate = (isoDate: string): string => {
  return format(parseISO(isoDate), "do MMM, yyyy");
};

export const formatTime = (isoDate: string): string => {
  return format(parseISO(isoDate), "hh:mm a");
};
