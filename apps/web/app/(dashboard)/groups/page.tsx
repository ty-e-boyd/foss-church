"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, Search, MoreHorizontal, Calendar, MapPin } from "lucide-react";
import {
  Button,
  Input,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Badge,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@foss-church/ui";
import { groupsApi } from "@/lib/api";

// TODO: Get organizationId from Clerk organization context
const TEMP_ORG_ID = "00000000-0000-0000-0000-000000000000";

type Group = {
  id: string;
  name: string;
  description: string | null;
  groupType: string;
  meetingDay: string | null;
  meetingTime: string | null;
  meetingLocation: string | null;
  isActive: boolean;
};

const groupTypeLabels: Record<string, string> = {
  small_group: "Small Group",
  ministry: "Ministry",
  class: "Class",
  team: "Team",
};

function getGroupTypeBadgeVariant(type: string) {
  switch (type) {
    case "small_group":
      return "default";
    case "ministry":
      return "secondary";
    case "class":
      return "outline";
    case "team":
      return "success";
    default:
      return "outline";
  }
}

export default function GroupsPage() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const { data, isLoading } = useQuery({
    queryKey: ["groups", TEMP_ORG_ID, search, activeTab],
    queryFn: () =>
      groupsApi.list({
        organizationId: TEMP_ORG_ID,
        ...(search && { search }),
        ...(activeTab !== "all" && { groupType: activeTab }),
      }),
    enabled: false, // Disabled until we have a real org ID
  });

  const groups = (data?.data as Group[]) || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">Groups</h1>
          <p className="text-stone-500">
            Manage small groups, ministries, classes, and teams
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Group
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <Input
            placeholder="Search groups..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="small_group">Small Groups</TabsTrigger>
            <TabsTrigger value="ministry">Ministries</TabsTrigger>
            <TabsTrigger value="class">Classes</TabsTrigger>
            <TabsTrigger value="team">Teams</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-48" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4 mt-2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : groups.length === 0 ? (
        <Card>
          <CardContent className="flex h-48 items-center justify-center">
            <p className="text-stone-500">
              No groups found. Create one to get started.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <Card key={group.id} className="relative">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">{group.name}</CardTitle>
                    <CardDescription className="mt-1">
                      {group.description || "No description"}
                    </CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge variant={getGroupTypeBadgeVariant(group.groupType)}>
                    {groupTypeLabels[group.groupType] || group.groupType}
                  </Badge>
                  {!group.isActive && (
                    <Badge variant="outline" className="text-stone-400">
                      Inactive
                    </Badge>
                  )}
                </div>
                <div className="space-y-1.5 text-sm text-stone-500">
                  {(group.meetingDay || group.meetingTime) && (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>
                        {[group.meetingDay, group.meetingTime]
                          .filter(Boolean)
                          .join(" at ")}
                      </span>
                    </div>
                  )}
                  {group.meetingLocation && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{group.meetingLocation}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
