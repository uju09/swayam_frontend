"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { MagnifyingGlass } from "@phosphor-icons/react";

/* ──────────────────── TYPES ──────────────────── */
interface IntelLayer {
  id: string;
  label: string;
  color: string;
  icon: string;
  visible: boolean;
}

interface MapMarker {
  id: string;
  lng: number;
  lat: number;
  type: string;
  label: string;
  severity: "high" | "elevated" | "monitoring" | "base" | "nuclear" | "datacenter" | "aircraft";
}

/* ──────────────── MOCK MARKER DATA ──────────────── */
const MOCK_MARKERS: MapMarker[] = [
  { id: "c1", lng: 44.37, lat: 33.31, type: "conflict", label: "Baghdad — Active Conflict", severity: "high" },
  { id: "c2", lng: 36.29, lat: 33.51, type: "conflict", label: "Damascus — Conflict Zone", severity: "high" },
  { id: "c3", lng: 45.04, lat: 12.78, type: "conflict", label: "Aden — Conflict Zone", severity: "high" },
  { id: "c4", lng: 13.18, lat: 32.90, type: "conflict", label: "Tripoli — Unstable", severity: "elevated" },
  { id: "c5", lng: 38.75, lat: 9.02, type: "conflict", label: "Addis Ababa — Elevated", severity: "elevated" },
  { id: "c6", lng: 34.51, lat: 31.52, type: "conflict", label: "Gaza — Critical", severity: "high" },
  { id: "ir1", lng: 51.39, lat: 35.69, type: "iran_attack", label: "Tehran — Command Center", severity: "high" },
  { id: "ir2", lng: 52.53, lat: 29.59, type: "iran_attack", label: "Shiraz — Strike Zone", severity: "high" },
  { id: "ir3", lng: 51.68, lat: 32.66, type: "iran_attack", label: "Isfahan — Facility Alert", severity: "elevated" },
  { id: "ir4", lng: 48.68, lat: 31.32, type: "iran_attack", label: "Ahvaz — Monitoring", severity: "monitoring" },
  { id: "ir5", lng: 59.60, lat: 36.30, type: "iran_attack", label: "Mashhad — Alert", severity: "elevated" },
  { id: "i1", lng: 37.62, lat: 55.75, type: "intel", label: "Moscow — Intel Hotspot", severity: "elevated" },
  { id: "i2", lng: 30.52, lat: 50.45, type: "intel", label: "Kyiv — Active Intelligence", severity: "high" },
  { id: "i3", lng: 28.98, lat: 41.01, type: "intel", label: "Istanbul — Monitoring", severity: "monitoring" },
  { id: "i4", lng: 116.41, lat: 39.90, type: "intel", label: "Beijing — Intel Activity", severity: "elevated" },
  { id: "i5", lng: 126.98, lat: 37.56, type: "intel", label: "Seoul — Monitoring", severity: "monitoring" },
  { id: "i6", lng: 24.94, lat: 60.17, type: "intel", label: "Helsinki — Signals Intel", severity: "monitoring" },
  { id: "mb1", lng: 50.60, lat: 26.23, type: "military_base", label: "NSA Bahrain", severity: "base" },
  { id: "mb2", lng: 51.31, lat: 25.31, type: "military_base", label: "Al Udeid Air Base", severity: "base" },
  { id: "mb3", lng: -5.95, lat: 36.65, type: "military_base", label: "Rota Naval Station", severity: "base" },
  { id: "mb4", lng: 139.34, lat: 35.46, type: "military_base", label: "Yokosuka Naval Base", severity: "base" },
  { id: "mb5", lng: 127.01, lat: 37.08, type: "military_base", label: "Camp Humphreys", severity: "base" },
  { id: "mb6", lng: -1.09, lat: 51.27, type: "military_base", label: "RAF Aldermaston", severity: "base" },
  { id: "n1", lng: 52.49, lat: 32.01, type: "nuclear", label: "Natanz — Nuclear Facility", severity: "nuclear" },
  { id: "n2", lng: 125.75, lat: 39.04, type: "nuclear", label: "Yongbyon — Nuclear", severity: "nuclear" },
  { id: "n3", lng: 61.40, lat: 54.85, type: "nuclear", label: "Mayak — Nuclear Complex", severity: "nuclear" },
  { id: "n4", lng: 72.90, lat: 30.40, type: "nuclear", label: "Khushab — Nuclear Reactor", severity: "nuclear" },
  { id: "m1", lng: -3.70, lat: 40.42, type: "monitoring", label: "Madrid — Monitoring Hub", severity: "monitoring" },
  { id: "m2", lng: 2.35, lat: 48.86, type: "monitoring", label: "Paris — Intel Station", severity: "monitoring" },
  { id: "m3", lng: -0.12, lat: 51.51, type: "monitoring", label: "London — GCHQ Node", severity: "monitoring" },
  { id: "m4", lng: 72.88, lat: 19.08, type: "monitoring", label: "Mumbai — Monitoring Array", severity: "monitoring" },
  { id: "d1", lng: -122.08, lat: 37.39, type: "datacenter", label: "Silicon Valley — DC", severity: "datacenter" },
  { id: "d2", lng: 103.85, lat: 1.29, type: "datacenter", label: "Singapore — DC Hub", severity: "datacenter" },
  { id: "d3", lng: 13.40, lat: 52.52, type: "datacenter", label: "Berlin — EU Data Node", severity: "datacenter" },
  { id: "a1", lng: 35.22, lat: 31.95, type: "aircraft", label: "Patrol Aircraft — Levant", severity: "aircraft" },
  { id: "a2", lng: 55.27, lat: 25.20, type: "aircraft", label: "Surveillance — Gulf", severity: "aircraft" },
  { id: "a3", lng: 121.47, lat: 25.04, type: "aircraft", label: "Recon — Taiwan Strait", severity: "aircraft" },
];

/* ───────── Conflict zone polygons (GeoJSON) ───────── */
const CONFLICT_ZONES_GEOJSON: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Syria / Iraq", level: "critical" },
      geometry: { type: "Polygon", coordinates: [[[35.7, 37.0], [48.5, 37.0], [48.5, 29.0], [35.7, 29.0], [35.7, 37.0]]] },
    },
    {
      type: "Feature",
      properties: { name: "Ukraine", level: "high" },
      geometry: { type: "Polygon", coordinates: [[[22.0, 52.5], [40.2, 52.5], [40.2, 44.4], [22.0, 44.4], [22.0, 52.5]]] },
    },
    {
      type: "Feature",
      properties: { name: "Iran", level: "elevated" },
      geometry: { type: "Polygon", coordinates: [[[44.0, 39.8], [63.3, 39.8], [63.3, 25.1], [44.0, 25.1], [44.0, 39.8]]] },
    },
    {
      type: "Feature",
      properties: { name: "Yemen", level: "high" },
      geometry: { type: "Polygon", coordinates: [[[42.5, 19.0], [54.0, 19.0], [54.0, 12.0], [42.5, 12.0], [42.5, 19.0]]] },
    },
  ],
};

/* ────────────── SEVERITY COLORS ────────────── */
const SEVERITY_COLORS: Record<string, string> = {
  high: "#7c3aed",       /* Deep Violet */
  elevated: "#a855f7",   /* Purple Main Accent */
  monitoring: "#c084fc", /* Light Purple */
  base: "#e879f9",       /* Fuchsia */
  nuclear: "#581c87",    /* Very Dark Purple */
  datacenter: "#8b5cf6", /* Indigo/Purple */
  aircraft: "#d8b4fe",   /* Pale Purple */
};

/* ────────── DEFAULT LAYERS ────────── */
const DEFAULT_LAYERS: IntelLayer[] = [
  { id: "iran_attack", label: "IRAN ATTACKS", color: "#7c3aed", icon: "●", visible: true },
  { id: "intel", label: "INTEL HOTSPOTS", color: "#a855f7", icon: "●", visible: true },
  { id: "conflict", label: "CONFLICT ZONES", color: "#7c3aed", icon: "✕", visible: true },
  { id: "military_base", label: "MILITARY BASES", color: "#e879f9", icon: "▲", visible: true },
  { id: "nuclear", label: "NUCLEAR SITES", color: "#581c87", icon: "◆", visible: true },
  { id: "monitoring", label: "MONITORING", color: "#c084fc", icon: "●", visible: false },
  { id: "datacenter", label: "DATACENTERS", color: "#8b5cf6", icon: "■", visible: false },
  { id: "aircraft", label: "AIRCRAFT", color: "#d8b4fe", icon: "✈", visible: false },
];

const LEGEND_ITEMS = [
  { label: "High Alert", color: "#7c3aed", shape: "circle" },
  { label: "Elevated", color: "#a855f7", shape: "circle" },
  { label: "Monitoring", color: "#c084fc", shape: "circle" },
  { label: "Base", color: "#e879f9", shape: "triangle" },
  { label: "Nuclear", color: "#581c87", shape: "diamond" },
  { label: "Datacenter", color: "#8b5cf6", shape: "square" },
  { label: "Aircraft", color: "#d8b4fe", shape: "triangle" },
];

/* ═══════════════════════════════════════════════════════ */
/*                     COMPONENT                          */
/* ═══════════════════════════════════════════════════════ */

export function GlobalSituationMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);

  const [layers, setLayers] = useState<IntelLayer[]>(DEFAULT_LAYERS);
  const [utcTime, setUtcTime] = useState("");
  const [layerSearch, setLayerSearch] = useState("");
  const [panelOpen, setPanelOpen] = useState(true);
  const [mapReady, setMapReady] = useState(false);

  // UTC clock
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
      const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
      setUtcTime(
        `${days[now.getUTCDay()]}, ${String(now.getUTCDate()).padStart(2, "0")} ${months[now.getUTCMonth()]} ${now.getUTCFullYear()} ${String(now.getUTCHours()).padStart(2, "0")}:${String(now.getUTCMinutes()).padStart(2, "0")}:${String(now.getUTCSeconds()).padStart(2, "0")} UTC`
      );
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  // Initialize MapLibre GL map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: "https://tiles.openfreemap.org/styles/positron",
      center: [42, 32],
      zoom: 2.8,
      pitch: 0,
      bearing: 0,
      attributionControl: false,
      maxZoom: 16,
      minZoom: 1.5,
    });

    // Positron style is already light — no overrides needed

    map.on("load", () => {
      map.addSource("conflict-zones", {
        type: "geojson",
        data: CONFLICT_ZONES_GEOJSON,
      });

      map.addLayer({
        id: "conflict-zone-fill",
        type: "fill",
        source: "conflict-zones",
        paint: {
          "fill-color": [
            "match", ["get", "level"],
            "critical", "rgba(124, 58, 237, 0.20)", /* #7c3aed */
            "high", "rgba(168, 85, 247, 0.14)",     /* #a855f7 */
            "elevated", "rgba(192, 132, 252, 0.12)",/* #c084fc */
            "rgba(168, 85, 247, 0.08)",
          ],
        },
      });

      map.addLayer({
        id: "conflict-zone-outline",
        type: "line",
        source: "conflict-zones",
        paint: {
          "line-color": "rgba(168, 85, 247, 0.35)",  /* #a855f7 */
          "line-width": 1.5,
          "line-dasharray": [4, 3],
        },
      });

      map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "top-right");
      setMapReady(true);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Manage markers based on visible layers
  useEffect(() => {
    if (!mapReady || !mapRef.current) return;
    const map = mapRef.current;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const visibleLayerIds = new Set(layers.filter((l) => l.visible).map((l) => l.id));
    const visibleMarkers = MOCK_MARKERS.filter((m) => visibleLayerIds.has(m.type));

    visibleMarkers.forEach((markerData) => {
      const color = SEVERITY_COLORS[markerData.severity] || "#a855f7";
      const size = markerData.severity === "high" ? 14 : markerData.severity === "nuclear" ? 12 : 9;
      const isHigh = markerData.severity === "high";

      const el = document.createElement("div");
      el.className = "gsm-marker";
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.borderRadius = markerData.severity === "nuclear" ? "2px" : "50%";
      el.style.backgroundColor = color;
      el.style.boxShadow = `0 0 ${isHigh ? 12 : 6}px ${color}${isHigh ? "cc" : "88"}`;
      el.style.cursor = "pointer";
      el.style.border = `1.5px solid ${color}`;
      el.style.transform = markerData.severity === "nuclear" ? "rotate(45deg)" : "none";
      el.style.position = "relative";

      if (isHigh) {
        el.style.animation = "gsm-pulse 2s ease-in-out infinite";
      }

      // Popup — themed to match dashboard glassmorphism
      const popup = new maplibregl.Popup({
        offset: 15,
        closeButton: false,
        closeOnClick: false,
        className: "gsm-popup",
      }).setHTML(`
        <div style="background:#ffffff;border:1px solid #f9fafb;border-radius:16px;padding:10px 14px;min-width:150px;box-shadow:0 4px 12px rgba(0,0,0,0.04);">
          <p style="color:#111827;font-size:11px;font-weight:700;margin:0 0 3px 0;letter-spacing:0.3px;">${markerData.label}</p>
          <p style="color:${color};font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;margin:0;">${markerData.severity}</p>
        </div>
      `);

      el.addEventListener("mouseenter", () => popup.addTo(map));
      el.addEventListener("mouseleave", () => popup.remove());

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([markerData.lng, markerData.lat])
        .setPopup(popup)
        .addTo(map);

      markersRef.current.push(marker);
    });

    const conflictVisible = visibleLayerIds.has("conflict");
    if (map.getLayer("conflict-zone-fill")) {
      map.setLayoutProperty("conflict-zone-fill", "visibility", conflictVisible ? "visible" : "none");
    }
    if (map.getLayer("conflict-zone-outline")) {
      map.setLayoutProperty("conflict-zone-outline", "visibility", conflictVisible ? "visible" : "none");
    }
  }, [layers, mapReady]);

  const toggleLayer = useCallback((id: string) => {
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, visible: !l.visible } : l))
    );
  }, []);

  const filteredLayers = layers.filter((l) =>
    l.label.toLowerCase().includes(layerSearch.toLowerCase())
  );

  return (
    <div className="bg-white rounded-[32px] border border-gray-50 shadow-sm overflow-hidden relative flex-1 w-full h-full min-h-[600px]">

      {/* ── CSS ── */}
      <style>{`
        @keyframes gsm-pulse {
          0%, 100% { box-shadow: 0 0 6px var(--pulse-color, #a855f7)88; transform: scale(1); }
          50% { box-shadow: 0 0 18px var(--pulse-color, #a855f7)cc, 0 0 30px var(--pulse-color, #a855f7)44; transform: scale(1.3); }
        }
        .gsm-marker { transition: transform 0.2s; }
        .gsm-marker:hover { z-index: 100 !important; }
        .gsm-popup .maplibregl-popup-content {
          background: transparent !important;
          padding: 0 !important;
          box-shadow: none !important;
          border-radius: 12px;
        }
        .gsm-popup .maplibregl-popup-tip {
          border-top-color: rgba(255,255,255,0.6) !important;
        }
        .maplibregl-ctrl-group {
          background: #ffffff !important;
          border: 1px solid #f9fafb !important;
          border-radius: 12px !important;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04) !important;
          overflow: hidden;
        }
        .maplibregl-ctrl-group button {
          background: transparent !important;
          border-color: rgba(0,0,0,0.06) !important;
        }
        .maplibregl-ctrl-group button:hover {
          background: rgba(168,85,247,0.08) !important;
        }
        .maplibregl-ctrl-group button span {
          filter: none;
        }
        .maplibregl-ctrl-attrib { display: none !important; }
        .gsm-layer-panel::-webkit-scrollbar { width: 3px; }
        .gsm-layer-panel::-webkit-scrollbar-thumb { background: rgba(168,85,247,0.25); border-radius: 4px; }
        .gsm-layer-panel::-webkit-scrollbar-track { background: transparent; }
      `}</style>

      {/* ── Header Bar — Glassmorphism theme ── */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 py-4 bg-white/90 backdrop-blur-md border-b border-gray-50">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
          <span className="text-[13px] font-bold tracking-[0.15em] text-gray-800 uppercase">
            Global Situation
          </span>
        </div>
        <span className="text-[11px] font-mono text-gray-400 tracking-wide">
          {utcTime}
        </span>
      </div>

      {/* ── Layer Panel — Glassmorphism theme ── */}
      <div
        className="absolute z-20 transition-all duration-300 overflow-hidden"
        style={{
          top: 66,
          left: 16,
          width: panelOpen ? 220 : 40,
          maxHeight: panelOpen ? 440 : 40,
          background: "#ffffff",
          borderRadius: 20,
          border: "1px solid #f9fafb",
          boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
        }}
      >
        <button
          onClick={() => setPanelOpen(!panelOpen)}
          className="w-full flex items-center justify-between px-3 py-2.5 text-[11px] font-bold text-app-textMain uppercase tracking-[0.15em] cursor-pointer bg-transparent border-none hover:bg-purple-50/50 transition-colors"
        >
          {panelOpen && <span>Layers</span>}
          <span className="text-app-textMuted text-sm">{panelOpen ? "◂" : "▸"}</span>
        </button>

        {panelOpen && (
          <>
            {/* Search */}
            <div className="px-3 pb-2">
              <div className="flex items-center gap-2 bg-app-surface rounded-xl px-3 py-2 border border-gray-100">
                <MagnifyingGlass size={12} className="text-app-textMuted" />
                <input
                  type="text"
                  placeholder="Search layers..."
                  value={layerSearch}
                  onChange={(e) => setLayerSearch(e.target.value)}
                  className="bg-transparent border-none text-[11px] text-app-textMain w-full focus:outline-none placeholder-app-textMuted font-medium"
                />
              </div>
            </div>

            {/* Layer List */}
            <div className="gsm-layer-panel px-1.5 pb-3 overflow-y-auto" style={{ maxHeight: 340 }}>
              {filteredLayers.map((layer) => (
                <button
                  key={layer.id}
                  onClick={() => toggleLayer(layer.id)}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left cursor-pointer bg-transparent border-none hover:bg-purple-50/60 transition-colors"
                >
                  <div
                    className="w-4 h-4 rounded flex items-center justify-center text-[8px] font-bold text-white flex-shrink-0 transition-all"
                    style={{
                      border: layer.visible ? `2px solid ${layer.color}` : "2px solid #d1d5db",
                      background: layer.visible ? layer.color : "transparent",
                    }}
                  >
                    {layer.visible && "✓"}
                  </div>
                  <span
                    className="text-[11px] font-semibold tracking-wide transition-colors"
                    style={{ color: layer.visible ? "#111827" : "#9ca3af" }}
                  >
                    {layer.icon}{" "}{layer.label}
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* ── Map Container ── */}
      <div ref={mapContainerRef} style={{ width: "100%", height: "100%" }} />

      {/* ── Legend Bar — Glassmorphism theme ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-center gap-6 px-6 py-3 bg-white/90 backdrop-blur-md border-t border-gray-50">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.15em] mr-1">
          Legend
        </span>
        {LEGEND_ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div
              className="rounded-full"
              style={{
                width: item.shape === "diamond" ? 8 : 8,
                height: item.shape === "diamond" ? 8 : 8,
                backgroundColor: item.color,
                boxShadow: `0 0 6px ${item.color}44`,
                borderRadius: item.shape === "circle" ? "50%" : item.shape === "diamond" ? 2 : 2,
                transform: item.shape === "diamond" ? "rotate(45deg)" : "none",
                clipPath: item.shape === "triangle" ? "polygon(50% 0%, 0% 100%, 100% 100%)" : "none",
              }}
            />
            <span className="text-xs text-gray-500 font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
