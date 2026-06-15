"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProgramDetailRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/#program");
  }, [router]);

  return null;
}
