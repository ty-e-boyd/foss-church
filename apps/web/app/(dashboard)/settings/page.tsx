"use client";

import { OrganizationProfile, OrganizationSwitcher } from "@clerk/nextjs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@foss-church/ui";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-stone-900">Settings</h1>
        <p className="text-stone-500">
          Manage your organization and account settings
        </p>
      </div>

      <Tabs defaultValue="organization">
        <TabsList>
          <TabsTrigger value="organization">Organization</TabsTrigger>
          <TabsTrigger value="general">General</TabsTrigger>
        </TabsList>

        <TabsContent value="organization" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Organization Settings</CardTitle>
              <CardDescription>
                Manage your church organization, members, and invitations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <label className="text-sm font-medium text-stone-700 mb-2 block">
                  Current Organization
                </label>
                <OrganizationSwitcher
                  appearance={{
                    elements: {
                      rootBox: "w-full",
                      organizationSwitcherTrigger:
                        "w-full justify-between border border-stone-200 rounded-md px-3 py-2",
                    },
                  }}
                />
              </div>
              <Separator className="my-6" />
              <OrganizationProfile
                appearance={{
                  elements: {
                    rootBox: "w-full shadow-none",
                    card: "shadow-none border-0 w-full",
                    navbar: "hidden",
                    pageScrollBox: "p-0",
                  },
                }}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="general" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>
                Configure general application settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium text-stone-700">
                  Timezone
                </label>
                <p className="text-sm text-stone-500 mt-1">
                  Your organization timezone for scheduling and reporting.
                </p>
                <p className="text-sm text-stone-900 mt-2">America/Chicago</p>
              </div>
              <Separator />
              <div>
                <label className="text-sm font-medium text-stone-700">
                  Date Format
                </label>
                <p className="text-sm text-stone-500 mt-1">
                  How dates are displayed throughout the application.
                </p>
                <p className="text-sm text-stone-900 mt-2">MM/DD/YYYY</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
