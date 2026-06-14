"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { getCurrentUser } from "@/lib/auth";

export default function AdminNav() {
  const [loggedIn, setLoggedIn] =
    useState(false);

  useEffect(() => {
    async function checkUser() {
      const user =
        await getCurrentUser();

      setLoggedIn(!!user);
    }

    checkUser();
  }, []);

  if (!loggedIn) {
    return null;
  }

  return (
    <Link href="/dashboard/leads">
      Dashboard
    </Link>
  );
}