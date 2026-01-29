"use client";

import { use } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Edit } from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Badge,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Separator,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@foss-church/ui";
import { peopleApi } from "@/lib/api";

type Person = {
  id: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
  membershipStatus: string;
  avatarUrl: string | null;
  birthDate: string | null;
  gender: string | null;
  maritalStatus: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zipCode: string | null;
  notes: string | null;
  createdAt: string;
};

function getInitials(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

function getMembershipBadgeVariant(status: string) {
  switch (status) {
    case "member":
      return "success";
    case "regular":
      return "secondary";
    case "visitor":
      return "outline";
    default:
      return "outline";
  }
}

function formatDate(dateString: string | null) {
  if (!dateString) return null;
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PersonDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const { data: person, isLoading } = useQuery({
    queryKey: ["person", id],
    queryFn: () => peopleApi.get(id) as Promise<Person>,
    enabled: false, // Disabled until API is connected
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-8 w-8" />
          <Skeleton className="h-8 w-48" />
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start gap-6">
              <Skeleton className="h-24 w-24 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-40" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show placeholder when no data
  const displayPerson = person || {
    id,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "555-0123",
    membershipStatus: "member",
    avatarUrl: null,
    birthDate: "1990-01-15",
    gender: "male",
    maritalStatus: "married",
    address: "123 Main St",
    city: "Springfield",
    state: "IL",
    zipCode: "62701",
    notes: "Sample notes about this person.",
    createdAt: new Date().toISOString(),
  };

  const fullAddress = [
    displayPerson.address,
    displayPerson.city,
    displayPerson.state,
    displayPerson.zipCode,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/directory">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold text-stone-900">
            {displayPerson.firstName} {displayPerson.lastName}
          </h1>
        </div>
        <Button variant="outline">
          <Edit className="h-4 w-4 mr-2" />
          Edit
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                {displayPerson.avatarUrl && (
                  <AvatarImage src={displayPerson.avatarUrl} />
                )}
                <AvatarFallback className="text-2xl">
                  {getInitials(displayPerson.firstName, displayPerson.lastName)}
                </AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-semibold text-stone-900">
                {displayPerson.firstName} {displayPerson.lastName}
              </h2>
              <Badge
                variant={getMembershipBadgeVariant(
                  displayPerson.membershipStatus
                )}
                className="mt-2"
              >
                {displayPerson.membershipStatus}
              </Badge>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              {displayPerson.email && (
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-stone-400" />
                  <a
                    href={`mailto:${displayPerson.email}`}
                    className="text-accent-600 hover:underline"
                  >
                    {displayPerson.email}
                  </a>
                </div>
              )}
              {displayPerson.phone && (
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-stone-400" />
                  <a
                    href={`tel:${displayPerson.phone}`}
                    className="text-accent-600 hover:underline"
                  >
                    {displayPerson.phone}
                  </a>
                </div>
              )}
              {fullAddress && (
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-stone-400 mt-0.5" />
                  <span className="text-stone-600">{fullAddress}</span>
                </div>
              )}
              {displayPerson.birthDate && (
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-stone-400" />
                  <span className="text-stone-600">
                    {formatDate(displayPerson.birthDate)}
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <Tabs defaultValue="details">
            <CardHeader className="pb-0">
              <TabsList>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="family">Family</TabsTrigger>
                <TabsTrigger value="groups">Groups</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
              </TabsList>
            </CardHeader>
            <CardContent className="pt-6">
              <TabsContent value="details" className="mt-0">
                <dl className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm font-medium text-stone-500">
                      Gender
                    </dt>
                    <dd className="text-sm text-stone-900 capitalize">
                      {displayPerson.gender || "-"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-stone-500">
                      Marital Status
                    </dt>
                    <dd className="text-sm text-stone-900 capitalize">
                      {displayPerson.maritalStatus || "-"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-stone-500">
                      Membership Status
                    </dt>
                    <dd className="text-sm text-stone-900 capitalize">
                      {displayPerson.membershipStatus}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-stone-500">
                      Added
                    </dt>
                    <dd className="text-sm text-stone-900">
                      {formatDate(displayPerson.createdAt)}
                    </dd>
                  </div>
                </dl>
              </TabsContent>
              <TabsContent value="family" className="mt-0">
                <p className="text-sm text-stone-500">
                  No family connections yet.
                </p>
              </TabsContent>
              <TabsContent value="groups" className="mt-0">
                <p className="text-sm text-stone-500">
                  Not a member of any groups.
                </p>
              </TabsContent>
              <TabsContent value="notes" className="mt-0">
                {displayPerson.notes ? (
                  <p className="text-sm text-stone-600">{displayPerson.notes}</p>
                ) : (
                  <p className="text-sm text-stone-500">No notes.</p>
                )}
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
