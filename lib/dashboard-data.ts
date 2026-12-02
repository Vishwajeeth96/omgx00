/**
 * FIXTURES — sample data for the demonstration operations dashboard on the
 * homepage. Values are illustrative and labelled as a demonstration in the UI.
 */

export type Line = {
  id: string;
  name: string;
  status: "ok" | "warn" | "bad";
  oee: number;
  output: string;
  scrap: string;
  energy: string;
  availability: number;
  machines: {
    id: string;
    label: string;
    state: "Running" | "Idle" | "Fault" | "Setup";
    cycle: string;
    ppm: number;
    oee: number;
  }[];
  series: number[];
  alerts: { t: string; text: string; level: "info" | "warn" | "crit" }[];
};

export const RANGES = ["Shift", "24 h", "7 d"] as const;
export type Range = (typeof RANGES)[number];

export const LINES: Line[] = [
  {
    id: "lineA",
    name: "Line A · Forming",
    status: "ok",
    oee: 78.4,
    output: "9,420",
    scrap: "1.8%",
    energy: "0.87",
    availability: 91.2,
    machines: [
      { id: "PRS-04", label: "Press 04", state: "Running", cycle: "2.4 s", ppm: 24, oee: 82 },
      { id: "PRS-05", label: "Press 05", state: "Running", cycle: "2.5 s", ppm: 23, oee: 79 },
      { id: "CNV-02", label: "Conveyor 02", state: "Running", cycle: "—", ppm: 46, oee: 88 },
      { id: "VIS-01", label: "Vision gate", state: "Setup", cycle: "0.6 s", ppm: 40, oee: 61 },
    ],
    series: [62, 65, 61, 68, 72, 70, 74, 71, 76, 73, 77, 76, 78, 74, 79, 76, 80, 78],
    alerts: [
      { t: "14:02", text: "Vision gate calibration drift on colour channel", level: "warn" },
      { t: "11:48", text: "Press 04 hydraulic temp normalised", level: "info" },
      { t: "09:15", text: "Shift target released: 9,600 units", level: "info" },
    ],
  },
  {
    id: "lineB",
    name: "Line B · Assembly",
    status: "warn",
    oee: 64.1,
    output: "7,180",
    scrap: "3.4%",
    energy: "1.12",
    availability: 84.6,
    machines: [
      { id: "ROB-11", label: "Robot cell 11", state: "Running", cycle: "8.1 s", ppm: 7, oee: 68 },
      { id: "ROB-12", label: "Robot cell 12", state: "Idle", cycle: "—", ppm: 0, oee: 41 },
      { id: "ASM-03", label: "Assembly 03", state: "Running", cycle: "6.4 s", ppm: 9, oee: 71 },
      { id: "TST-01", label: "Test bench", state: "Fault", cycle: "—", ppm: 0, oee: 33 },
    ],
    series: [71, 69, 70, 64, 66, 61, 63, 58, 60, 55, 58, 52, 56, 54, 59, 57, 62, 60],
    alerts: [
      { t: "13:41", text: "Test bench TST-01 interlock fault — awaiting reset", level: "crit" },
      { t: "12:20", text: "Robot cell 12 starved of components for 22 min", level: "warn" },
      { t: "10:05", text: "Assembly 03 rework rate above threshold", level: "warn" },
    ],
  },
  {
    id: "lineC",
    name: "Line C · Coating",
    status: "bad",
    oee: 51.7,
    output: "5,340",
    scrap: "6.1%",
    energy: "1.44",
    availability: 76.3,
    machines: [
      { id: "OVN-02", label: "Curing oven 02", state: "Running", cycle: "—", ppm: 12, oee: 58 },
      { id: "SPR-07", label: "Spray cell 07", state: "Setup", cycle: "4.2 s", ppm: 14, oee: 47 },
      { id: "CHL-01", label: "Cooling tunnel", state: "Running", cycle: "—", ppm: 12, oee: 62 },
      { id: "QCS-02", label: "Quality scanner", state: "Fault", cycle: "—", ppm: 0, oee: 28 },
    ],
    series: [58, 56, 55, 52, 54, 49, 51, 47, 50, 46, 48, 44, 47, 45, 49, 46, 51, 48],
    alerts: [
      { t: "14:20", text: "Quality scanner offline — manual inspection in place", level: "crit" },
      { t: "13:02", text: "Oven 02 zone 3 temperature out of band", level: "warn" },
      { t: "09:52", text: "Spray cell changeover exceeded target by 14 min", level: "warn" },
    ],
  },
  {
    id: "lineD",
    name: "Line D · Packing",
    status: "ok",
    oee: 86.9,
    output: "11,260",
    scrap: "0.9%",
    energy: "0.42",
    availability: 95.8,
    machines: [
      { id: "PKG-01", label: "Case packer 01", state: "Running", cycle: "1.9 s", ppm: 31, oee: 88 },
      { id: "PKG-02", label: "Case packer 02", state: "Running", cycle: "2.0 s", ppm: 30, oee: 86 },
      { id: "LBL-04", label: "Labeller 04", state: "Running", cycle: "1.4 s", ppm: 42, oee: 90 },
      { id: "PLT-01", label: "Palletiser", state: "Running", cycle: "22 s", ppm: 3, oee: 84 },
    ],
    series: [80, 82, 81, 84, 83, 86, 85, 84, 87, 86, 88, 87, 89, 88, 90, 89, 91, 90],
    alerts: [{ t: "12:55", text: "Palletiser running at nominal rate", level: "info" }],
  },
];
