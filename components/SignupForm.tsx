"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [llmProvider, setLlmProvider] = useState("groq");
  const [llmApiKey, setLlmApiKey] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phoneNumber.trim();
    const trimmedApiKey = llmApiKey.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !trimmedApiKey) {
      setPending(false);
      setError("Name, email, phone number, and API key are required.");
      return;
    }

    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: trimmedName,
        email: trimmedEmail,
        phoneNumber: trimmedPhone,
        llmProvider,
        llmApiKey: trimmedApiKey,
      }),
    });

    const payload = await response.json();
    setPending(false);

    if (!response.ok) {
      setError(payload.error ?? "Signup failed.");
      return;
    }

    router.push("/cases");
    router.refresh();
  }

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardTitle>Player Sign Up</CardTitle>
      <CardDescription className="mt-2">
        Sign up with your email and phone number to unlock and play the levels. One email is permanently linked to a single phone number.
      </CardDescription>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm text-muted">Full name</label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aarav Sharma"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-muted">Email address</label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aarav@example.com"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-muted">Phone number</label>
          <Input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+91 9876543210"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-muted">Model provider</label>
          <select
            className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 text-sm text-foreground"
            value={llmProvider}
            onChange={(event) => setLlmProvider(event.target.value)}
          >
            <option value="groq">Groq</option>
            <option value="openrouter">OpenRouter</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm text-muted">API key</label>
          <Input
            value={llmApiKey}
            onChange={(e) => setLlmApiKey(e.target.value)}
            placeholder="Paste your provider API key"
            type="password"
            required
          />
        </div>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button className="w-full" disabled={pending} type="submit">
          {pending ? "Verifying..." : "Sign Up & Enter Investigation"}
        </Button>
      </form>
    </Card>
  );
}
