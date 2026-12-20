"use client";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState } from "react";

export default function MyDatePicker({ value, onChange }: { value: Date | null, onChange: (date: Date | null) => void }) {

    return (
        <div>
            <DatePicker
                selected={value}
                onChange={onChange}
                showTimeSelect
                className="w-full p-3 text-text border outline-none border-accent rounded-md bg-surface"
                dateFormat="dd/MM/yyyy h:mm aa"
                placeholderText="Select date and time"
            />

            <p>
                Selected: {value?.toLocaleString() ?? "Not selected"}
            </p>
        </div>
    );
}