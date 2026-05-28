'use client';

import {
  User,
  Sparkles,
  Bell,
  Palette,
} from 'lucide-react';

import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  return (
    <div className="space-y-8 p-6">
      <div>
        <h1 className="text-5xl font-bold tracking-tight">
          Settings
        </h1>

        <p className="mt-2 text-lg text-zinc-400">
          Manage your workspace and preferences.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        <Card className="premium-card rounded-3xl border border-white/10">
          <CardContent className="p-6">

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-2xl bg-violet-500/10 p-2">
                <User className="h-6 w-6 text-violet-400" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  Profile Settings
                </h2>

                <p className="text-sm text-zinc-400">
                  Manage your personal information.
                </p>
              </div>
            </div>

            <div className="space-y-4">

              <Input
                defaultValue="ankit modanwal"
                className="h-12 rounded-2xl border-white/10 bg-white/[0.03]"
              />

              <Input
                defaultValue="ankit001@gmail.com"
                className="h-12 rounded-2xl border-white/10 bg-white/[0.03]"
              />

              <Button className="h-12 rounded-2xl bg-violet-500 hover:bg-violet-600">
                Save Changes
              </Button>

            </div>

          </CardContent>
        </Card>

        <Card className="premium-card rounded-3xl border border-white/10">
          <CardContent className="p-6">

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-2xl bg-cyan-500/10 p-2">
                <Sparkles className="h-6 w-6 text-cyan-400" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  AI Travel Tools
                </h2>
              </div>
            </div>

            <div className="space-y-4">

              <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                <span>Smart Trip Suggestions</span>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                <span>AI Itinerary Generator</span>
                <Switch defaultChecked />
              </div>

            </div>

          </CardContent>
        </Card>

      </div>
    </div>
  );
}