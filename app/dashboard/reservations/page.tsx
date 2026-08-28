import { Metadata } from "next";
import Link from "next/link";
import { getUserReservations } from "@/actions/reservations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { Calendar, Plus, Users, Clock } from "lucide-react";
import { CancelReservationButton } from "./cancel-reservation-button";

export const metadata: Metadata = {
  title: "My Reservations",
  description: "View and manage your reservations",
};

export default async function ReservationsPage() {
  const { reservations, error } = await getUserReservations();

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">{error}</p>
      </div>
    );
  }

  const upcomingReservations = reservations?.filter(
    (r) => new Date(r.date) >= new Date() && r.status !== "CANCELLED"
  );
  const pastReservations = reservations?.filter(
    (r) => new Date(r.date) < new Date() || r.status === "CANCELLED"
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Reservations</h1>
          <p className="text-muted-foreground">
            View and manage your table reservations
          </p>
        </div>
        <Link href="/reservation">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Reservation
          </Button>
        </Link>
      </div>

      {!reservations || reservations.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">No reservations yet</p>
            <Link href="/reservation">
              <Button>Book a Table</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {/* Upcoming Reservations */}
          {upcomingReservations && upcomingReservations.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">
                Upcoming Reservations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {upcomingReservations.map((reservation) => (
                  <Card key={reservation.id}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="text-lg font-semibold">
                            {formatDate(reservation.date)}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {reservation.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {reservation.guests} guests
                            </span>
                          </div>
                        </div>
                        <Badge
                          variant={
                            reservation.status === "CONFIRMED"
                              ? "success"
                              : "default"
                          }
                        >
                          {reservation.status}
                        </Badge>
                      </div>
                      {reservation.notes && (
                        <p className="text-sm text-muted-foreground mb-4">
                          {reservation.notes}
                        </p>
                      )}
                      {reservation.status !== "CANCELLED" &&
                        reservation.status !== "COMPLETED" && (
                          <CancelReservationButton
                            reservationId={reservation.id}
                          />
                        )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Past Reservations */}
          {pastReservations && pastReservations.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Past Reservations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pastReservations.map((reservation) => (
                  <Card key={reservation.id} className="opacity-75">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-lg font-semibold">
                            {formatDate(reservation.date)}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {reservation.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {reservation.guests} guests
                            </span>
                          </div>
                        </div>
                        <Badge
                          variant={
                            reservation.status === "COMPLETED"
                              ? "secondary"
                              : "destructive"
                          }
                        >
                          {reservation.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
