import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { RegisterForm } from "./register-form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create a new Savoria account",
};

interface RegisterPageProps {
  searchParams: Promise<{ callbackUrl?: string }>;
}

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const session = await auth();
  const params = await searchParams;

  if (session) {
    redirect(params.callbackUrl || "/dashboard");
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Create an Account</CardTitle>
        <CardDescription>
          Sign up to book tables, order food, and more
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RegisterForm callbackUrl={params.callbackUrl} />
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Separator />
        <p className="text-sm text-center text-muted-foreground">
          Already have an account?{" "}
          <Link
            href={`/login${params.callbackUrl ? `?callbackUrl=${params.callbackUrl}` : ""}`}
            className="text-primary hover:underline font-medium"
          >
            Log in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
