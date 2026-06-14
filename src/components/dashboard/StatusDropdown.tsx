"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const statuses = [
  "New",
  "Contacted",
  "Site Visit Scheduled",
  "Negotiation",
  "Converted",
  "Lost",
];

export default function StatusDropdown({
  leadId,
  currentStatus,
}: {
  leadId: number;
  currentStatus: string;
}) {
  const [status, setStatus] =
    useState(currentStatus || "New");

  const updateStatus = async (
    newStatus: string
  ) => {
    setStatus(newStatus);

    await supabase
      .from("leads")
      .update({
        status: newStatus,
      })
      .eq("id", leadId);
  };

  return (
    <select
      value={status}
      onChange={(e) =>
        updateStatus(e.target.value)
      }
      className="rounded-md border p-2"
    >
      {statuses.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}