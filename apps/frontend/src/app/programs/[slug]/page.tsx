"use client";

import { useEffect } from "react";

export default function ProgramDetailRedirectPage() {
  useEffect(() => {
    window.location.replace("/#program");
  }, []);

  return null;
}
