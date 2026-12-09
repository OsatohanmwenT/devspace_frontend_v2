"use client";

import { useEffect } from "react";
import { initLanding } from "../lib/landing-behaviors";

// Starts the landing page's scroll and pointer motion once the server-rendered markup is on screen.
export default function LandingMotion() {
  useEffect(() => initLanding(), []);
  return null;
}
