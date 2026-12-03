import {
  Cloud,
  CloudFog,
  CloudRain,
  CloudSnow,
  Lightbulb,
  Moon,
  Sun,
  Sunrise,
  Sunset,
} from "lucide-react";
import { formatCountdown } from "@/hooks/useDayCycle";

const TIME_ICONS = { dawn: Sunrise, day: Sun, dusk: Sunset, night: Moon };
const WEATHER_ICONS = { clear: Sun, clouds: Cloud, rain: CloudRain, fog: CloudFog, snow: CloudSnow };

export default function RoomTopbar({ cycle, mood, weather, lampOn, onToggleLamp }) {
  const TimeIcon = TIME_ICONS[mood.icon] || Sun;
  const WeatherIcon = WEATHER_ICONS[cycle.weather] || Cloud;

  return (
    <header className="room-topbar">
      <div className="chips">
        <span className="chip">
          <TimeIcon />
          {mood.label}
        </span>
        <span className="chip">
          <WeatherIcon />
          {weather.label}
        </span>
        <span className="chip" title="Time of day and weather shift every ten minutes">
          <span className="chip-dot" />
          {formatCountdown(cycle.msLeft)} to shift
        </span>
        <button
          type="button"
          onClick={onToggleLamp}
          aria-pressed={lampOn}
          className={`chip chip--btn ${lampOn ? "chip--on" : ""}`}
        >
          <Lightbulb />
          Lamp {lampOn ? "on" : "off"}
        </button>
      </div>
    </header>
  );
}