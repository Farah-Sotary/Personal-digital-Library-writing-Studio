import { createFileRoute } from "@tanstack/react-router";
import RoomScene from "@/components/room/RoomScene";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "The Quiet Room · a lo-fi study nook" },
      {
        name: "description",
        content:
          "A cozy interactive room — write in the books on the shelf, spin a record, watch the light shift through the window while a fluffy cat sleeps in the sunbeam.",
      },
    ],
  }),
  component: RoomScene,
});