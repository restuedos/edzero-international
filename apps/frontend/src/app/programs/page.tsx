"use client";

import { useEffect } from "react";

export default function ProgramsRedirectPage() {
  useEffect(() => {
    window.location.replace("/#program");
  }, []);

  return null;
}
