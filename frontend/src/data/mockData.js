export const initialVehicles = [
  {
    id: "VHL-9042",
    route: "MUM → BLR",
    baseRisk: 8.4,
    event: "Heavy flood risk at NH-44 Crossing",
    baseEtaDelay: 140, // in minutes
    status: "Blocked", // Target UI text
    type: "High Risk",
    position: { cx: 500, cy: 250 },
    routeType: "highRisk"
  },
  {
    id: "VHL-7718",
    route: "DEL → AMD",
    baseRisk: 5.2,
    event: "Minor congestion due to visibility",
    baseEtaDelay: 18,
    status: "Caution",
    type: "Moderate",
    position: { cx: 550, cy: 300 },
    routeType: "moderate"
  },
  {
    id: "VHL-1102",
    route: "HYD → CHE",
    baseRisk: 1.0,
    event: "Optimal route efficiency maintained",
    baseEtaDelay: 0,
    status: "Active",
    type: "Safe",
    position: { cx: 500, cy: 400 },
    routeType: "safe"
  },
  {
    id: "VHL-3390",
    route: "PNQ → IND",
    baseRisk: 1.0,
    event: "Pre-emptive re-routing successful",
    baseEtaDelay: -5,
    status: "Active",
    type: "Safe",
    position: { cx: 500, cy: 400 }, // same generic route pinning for now
    routeType: "safe"
  }
];

// Base stats
export const fleetStats = {
  active: 1284,
  atRisk: 14,
  delayed: 3
};
