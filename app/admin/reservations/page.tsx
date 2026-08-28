import { Metadata } from "next";
import { getAllReservations } from "@/actions/reservations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { Calendar, Users, Clock } from "lucide-react";
import { ReservationStatusSelect } from "./reservation-status-select";
import { DeleteReservationButton } from "./delete-reservation-button";

export const metadata: Metadata = {
  title: "Reservation Management",
  description: "Manage restaurant reservations",
};

export default async function AdminReservationsPage() {
  const { reservations, error } = await getAllReservations();

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">{error}</p>
      </div>
    );
  }

  const upcomingReservations = reservations?.filter(
    (r) => new Date(r.date) >= new Date()
  );
  const pastReservations = reservations?.filter(
    (r) => new Date(r.date) < new Date()
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Reservation Management</h1>
        <p className="text-muted-foreground">View and manage all reservations</p>
      </div>

      {!reservations || reservations.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No reservations yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {/* Upcoming Reservations */}
          {upcomingReservations && upcomingReservations.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">
                Upcoming Reservations ({upcomingReservations.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {upcomingReservations.map((reservation) => (
                  <Card key={reservation.id}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="font-semibold">{reservation.user.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {reservation.user.email}
                          </p>
                        </div>
                        <ReservationStatusSelect
                          reservationId={reservation.id}
                          currentStatus={reservation.status}
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{formatDate(reservation.date)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{reservation.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{reservation.guests} guests</span>
                        </div>
                        {reservation.phone && (
                          <p className="text-sm text-muted-foreground">
                            Phone: {reservation.phone}
                          </p>
                        )}
                        {reservation.notes && (
                          <p className="text-sm text-muted-foreground">
                            Notes: {reservation.notes}
                          </p>
                        )}
                      </div>
                      <div className="mt-4">
                        <DeleteReservationButton
                          reservationId={reservation.id}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Past Reservations */}
          {pastReservations && pastReservations.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">
                Past Reservations ({pastReservations.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pastReservations.map((reservation) => (
                  <Card key={reservation.id} className="opacity-75">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="font-semibold">{reservation.user.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {reservation.user.email}
                          </p>
                        </div>
                        <Badge
                          variant={
                            reservation.status === "COMPLETED"
                              ? "success"
                              : reservation.status === "CANCELLED"
                              ? "destructive"
                              : "secondary"
                          }
                        >
                          {reservation.status}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{formatDate(reservation.date)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{reservation.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{reservation.guests} guests</span>
                        </div>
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
