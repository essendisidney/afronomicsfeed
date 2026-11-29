/**
 * Deal stages for the treasury desk. A plain module, not part of the "use client" TreasuryActions file: a server
 * component importing an array from a client file gets a client reference, not the array ("STAGES.findIndex is not
 * a function" on /desk, 29 Nov 2026).
 */
export const STAGES = [
  { id: "prospect", label: "Target" },
  { id: "contacted", label: "Contacted" },
  { id: "qualified", label: "Conversation" },
  { id: "pilot", label: "Sample sent" },
  { id: "proposal", label: "Quoted" },
  { id: "won", label: "Paying" },
  { id: "lost", label: "Lost / not now" },
] as const;
