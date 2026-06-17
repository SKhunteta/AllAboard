import { API_BASE_URL } from './config';

// Contract (already deployed — reuse as-is):
//   GET /api/linkrail/arrivals/:stationId?lat=<lat>&lng=<lng>
//   success:    { available: true, arrivals: Arrival[] }
//   unavailable:{ available: false, reason: "not_configured" | "bad_coordinates" | "upstream_error" }

export interface Arrival {
  line: string; // matches LINES[*].shortName
  headsign: string;
  minutes: number; // 0 => "Now"
  realtime: boolean; // false => scheduled
}

export type ArrivalsResponse =
  | { available: true; arrivals: Arrival[] }
  | { available: false; reason: string };

/**
 * Fetch live arrivals for a station. Never throws for "no data" conditions —
 * any network/parse/HTTP error is normalized to `{ available: false }` so the UI
 * can always render a graceful "unavailable" state instead of crashing.
 */
export async function fetchArrivals(
  stationId: string,
  lat: number,
  lng: number,
  signal?: AbortSignal,
): Promise<ArrivalsResponse> {
  const url = `${API_BASE_URL}/api/linkrail/arrivals/${encodeURIComponent(
    stationId,
  )}?lat=${lat}&lng=${lng}`;

  try {
    const res = await fetch(url, { signal });
    if (!res.ok) {
      return { available: false, reason: `http_${res.status}` };
    }
    const data = (await res.json()) as Partial<ArrivalsResponse>;
    if (data && data.available === true && Array.isArray(data.arrivals)) {
      return { available: true, arrivals: data.arrivals };
    }
    if (data && data.available === false) {
      return { available: false, reason: (data as { reason?: string }).reason ?? 'unavailable' };
    }
    return { available: false, reason: 'malformed_response' };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw err; // let callers distinguish intentional cancellation
    }
    return { available: false, reason: 'network_error' };
  }
}
