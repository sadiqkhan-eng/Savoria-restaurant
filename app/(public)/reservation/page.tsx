import { Metadata } from "next";
import Image from "next/image";
import { auth } from "@/lib/auth";
import { ReservationForm } from "./reservation-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Clock, Users, Calendar, Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Book a table at Savoria Restaurant. Reserve your spot for an unforgettable dining experience.",
};

const reservationInfo = [
  {
    icon: Calendar,
    title: "Advance Booking",
    description: "We recommend booking at least 24 hours in advance",
  },
  {
    icon: Users,
    title: "Group Dining",
    description: "For parties of 8 or more, please call us directly",
  },
  {
    icon: Clock,
    title: "Arrival Time",
    description: "Please arrive 10 minutes before your reservation",
  },
  {
    icon: Info,
    title: "Cancellation",
    description: "Cancel at least 4 hours before to avoid charges",
  },
];

export default async function ReservationPage() {
  const session = await auth();

  return (
    <div className="py-12">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center mb-12">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1920"
            alt="Restaurant dining"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Reserve Your Table
          </h1>
          <p className="text-lg text-gray-200">
            Book your dining experience at Savoria and create unforgettable memories
          </p>
        </div>
      </section>

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Reservation Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Make a Reservation</CardTitle>
                <CardDescription>
                  Fill out the form below to book your table
                </CardDescription>
              </CardHeader>
              <CardContent>
                {session ? (
                  <ReservationForm />
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">
                      Please log in to make a reservation
                    </p>
                    <div className="flex gap-4 justify-center">
                      <Link href="/login?callbackUrl=/reservation">
                        <Button>Log In</Button>
                      </Link>
                      <Link href="/register?callbackUrl=/reservation">
                        <Button variant="outline">Sign Up</Button>
                      </Link>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Reservation Info */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Reservation Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {reservationInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <info.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{info.title}</h4>
                      <p className="text-muted-foreground text-sm">
                        {info.description}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Opening Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Thursday</span>
                    <span>11AM - 10PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Friday - Saturday</span>
                    <span>11AM - 11PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span>12PM - 9PM</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  For special requests or large group bookings, please contact us directly.
                </p>
                <p className="text-sm">
                  <strong>Phone:</strong>{" "}
                  <a href="tel:+15551234567" className="text-primary hover:underline">
                    +1 (555) 123-4567
                  </a>
                </p>
                <p className="text-sm">
                  <strong>Email:</strong>{" "}
                  <a href="mailto:reservations@savoria.com" className="text-primary hover:underline">
                    reservations@savoria.com
                  </a>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
