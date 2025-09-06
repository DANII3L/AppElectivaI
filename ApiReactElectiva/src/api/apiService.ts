import { type Ciudad } from '../types/Ciudad';

export async function getCiudades(): Promise<Ciudad[]> {
    const url = 'https://public.opendatasoft.com/api/records/1.0/search/?dataset=geonames-all-cities-with-a-population-1000&rows=50&refine.country=Spain';
    const response = await fetch(url, { headers: { 'Accept': 'application/json' } });
    if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
    const json = await response.json();
    const records = Array.isArray(json?.records) ? json.records : [];
    return records.map((rec: any, idx: number) => {
        const f = rec?.fields ?? {};
        const coords = Array.isArray(f.coordinates) ? f.coordinates : undefined; // [lat, lon]
        const lat = coords?.[0] !== undefined ? Number(coords[0]) : undefined;
        const lon = coords?.[1] !== undefined ? Number(coords[1]) : undefined;
        const id = f?.geoname_id !== undefined ? Number(f.geoname_id) : idx + 1;
        return {
            id,
            city: String(f?.name ?? ''),
            pais: String(f?.cou_name_en ?? ''),
            poblacion: f?.population !== undefined ? Number(f.population) : 0,
            lat,
            lon,
            temperaturaC: undefined
        } as Ciudad;
    });
}

export async function getClima(lat: number, lon: number, signal?: AbortSignal): Promise<number | undefined> {
    const params = new URLSearchParams({
        latitude: String(lat),
        longitude: String(lon),
        current: 'temperature_2m'
    });
    const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
    const res = await fetch(url, { signal, headers: { 'Accept': 'application/json' } });
    if (!res.ok) return undefined;
    const json = await res.json();
    return json?.current?.temperature_2m ?? undefined;
}