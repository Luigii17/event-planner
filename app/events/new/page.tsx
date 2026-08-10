import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createEventAction } from "@/lib/actions/events";

export default async function NewEventPage() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <Card className="bg-[#121215] border-[#27272a] text-zinc-100 shadow-xl">
        <CardHeader>
          <CardTitle className="text-zinc-100">Create Event</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" action={createEventAction}>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                id="title"
                name="title"
                required
                placeholder="Team dinner..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Optional details about the event"
              />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="Optional location"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="eventDate">Date and time</Label>
              <Input id="eventDate" name="eventDate" type="datetime-local" />
              <p className="text-xs text-gray-500">
                Optional, you can set this later.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                className="bg-white text-gray-900 font-semibold hover:text-gray-500"
                type="submit"
              >
                Create event
              </Button>
              <Button className="font-semibold" type="button" asChild>
                <Link href={"/dashboard"}>Cancel</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
