"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { signIn } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

const handleLogin = async (
  e: React.FormEvent
) => {
  e.preventDefault();

  setLoading(true);

  try {
    const result = await signIn(
      email,
      password
    );

    console.log(result);

    if (result.error) {
      alert(result.error.message);
      setLoading(false);
      return;
    }

    setLoading(false);

    window.location.assign(
      "/dashboard/leads"
    );
  } catch (error) {
    console.error(error);

    alert("Login failed");

    setLoading(false);
  }
};

  return (
    <>
      <Navbar />

      <div className="flex min-h-screen items-center justify-center bg-[#F8F5F2] px-6">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
          <h1 className="mb-6 text-center text-4xl font-bold text-[#8B4E34]">
            Admin Login
          </h1>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              className="w-full rounded-md border p-3"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="w-full rounded-md border p-3"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-[#8B4E34] py-3 text-white"
            >
              {loading
                ? "Logging In..."
                : "Login"}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}