"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateReservationStatus } from "@/actions/reservations";
import { toast } from "sonner";
import type { ReservationStatus } from "@prisma/client";

interface ReservationStatusSelectProps {
  reservationId: string;
  currentStatus: ReservationStatus;
}

const statusOptions: { value: ReservationStatus; label: string }[] = [
  { value: "PENDING", label: "Pending" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "COMPLETED", label: "Completed" },
];

export function ReservationStatusSelect({
  reservationId,
  currentStatus,
}: ReservationStatusSelectProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleStatusChange = async (value: ReservationStatus) => {
    setIsLoading(true);
    try {
      const result = await updateReservationStatus(reservationId, value);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Reservation status updated");
        router.refresh();
      }
    } catch (error) {
      toast.error("Failed to update reservation status");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Select
      value={currentStatus}
      onValueChange={handleStatusChange}
      disabled={isLoading}
    >
      <SelectTrigger className="w-32">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {statusOptions.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
