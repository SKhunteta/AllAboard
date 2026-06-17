# AllAboard

A native iOS/Android app (React Native + Expo) for exploring the Seattle region's
**Sound Transit Link** light rail network — an interactive map of stations across the
present and future (ST3) timelines, with live arrivals at open stations.

> **Not affiliated with Sound Transit.** AllAboard is an independent project. Line names,
> colors, and station data are based on publicly available information. Always confirm
> service details with official sources before traveling.

## Features

- 🗺️ Map of the Link network (Apple Maps on iOS) with stations and colored line paths.
- 🕑 **Present / Future** era toggle — future (ST3) segments render dashed; planned stations
  appear as hollow markers.
- 🎚️ Per-line filter chips (you can never deselect the last line).
- 🚉 Tap a station for a detail sheet: status, line badges, blurb, a "Did you know?" fact, and
  prev/next navigation.
- ⏱️ **Live arrivals** at open stations, refreshed ~every 30s (paused while backgrounded), with a
  graceful "unavailable" state when data isn't reachable.
- 🔗 Deep links: `allaboard://?view=future&station=westlake`.

## Tech

- **Expo** (SDK 56) + **Expo Router** (file-based routing & deep links)
- **react-native-maps** (Apple Maps), **@gorhom/bottom-sheet**, **react-native-reanimated**
- Data layer abstracted behind a generic `TransitSystem` (see `src/data/`) so other transit
  systems can be added without a rewrite. v1 ships Seattle Link only.

## Backend

Live arrivals are served by an existing hosted proxy (the OneBusAway key stays server-side
there — **no secrets in this repo**):

```
GET {API_BASE_URL}/api/linkrail/arrivals/:stationId?lat=<lat>&lng=<lng>
```

`API_BASE_URL` is configured in `app.config.ts` (`extra.apiBaseUrl`) and overridable via a
`.env` file — see `.env.example`.

## Development

```bash
npm install
npx expo start          # press `i` for the iOS Simulator (needs macOS), or use Expo Go / a dev client
npm run typecheck       # tsc --noEmit
npx expo-doctor         # project/deps sanity check
```

> Because `react-native-maps` includes native code, the **map screen requires a Dev Client or a
> native build** — it won't render in the web preview.

## Shipping (TestFlight)

Requires an Apple Developer account + team id (fill the blanks in `eas.json`):

```bash
eas build -p ios --profile preview
eas submit -p ios --profile production
```

## License

MIT — see [LICENSE](./LICENSE).
