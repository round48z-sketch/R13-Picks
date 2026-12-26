"use client";
import { useEffect, useState } from "react";
import { commercialEnabled } from "./commercial-environment";

// Never mount commercial elements during SSR or before origin verification.
export function useCommercialEnabled() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => { setEnabled(commercialEnabled()); }, []);
  return enabled;
}
