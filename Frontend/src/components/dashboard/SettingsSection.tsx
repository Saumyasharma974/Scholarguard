"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function SettingsSection() {
  return (
    <Card className="max-w-lg mx-auto shadow-md">
      <CardHeader>
        <CardTitle>Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <Label>Enable Email Notifications</Label>
          <Switch />
        </div>

        <div className="flex items-center justify-between">
          <Label>Auto-save Reports</Label>
          <Switch />
        </div>

        <div className="flex items-center justify-between">
          <Label>Dark Mode</Label>
          <Switch />
        </div>
      </CardContent>
    </Card>
  );
}
