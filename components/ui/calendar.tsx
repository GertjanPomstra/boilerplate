// Minimal calendar component using 'react-day-picker'
// You can expand or style this as needed to match your design

"use client";
import * as React from "react";
import { DayPicker, DayPickerProps } from "react-day-picker";
import "react-day-picker/dist/style.css";

export type CalendarProps = DayPickerProps & {
  className?: string;
};

export function Calendar({ className = "", ...props }: CalendarProps) {
  return (
    <div
      className={className + " bg-white dark:bg-gray-900 rounded-lg shadow p-2"}
    >
      <DayPicker {...props} />
    </div>
  );
}
