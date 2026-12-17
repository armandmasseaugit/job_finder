"use client";

import { useEffect, useState } from "react";
import { getAuthClient } from "@/lib/auth";

export default function SignIn() {
  const auth = getAuthClient();
  const [email, setEmail] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!auth) return;
    auth.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user.email ?? null);
    });
    const { data } = auth.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user.email ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, [auth]);

  if (!auth) return null;

  if (email) {
    return (
      <span className="masthead-note">
        {email} ·{" "}
        <button className="link-button" onClick={() => auth.auth.signOut()}>
          Sign out
        </button>
      </span>
    );
  }

  async function sendLink(event: React.FormEvent) {
    event.preventDefault();
    const { error } = await auth!.auth.signInWithOtp({
      email: address,
      options: { emailRedirectTo: window.location.origin },
    });
    setMessage(
      error ? "Could not send the link. Try again." : "Check your inbox.",
    );
  }

  if (!open) {
    return (
      <button className="link-button" onClick={() => setOpen(true)}>
        Sign in
      </button>
    );
  }

  return (
    <form onSubmit={sendLink} className="sign-in">
      <button
        type="button"
        onClick={() =>
          auth.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: window.location.origin },
          })
        }
      >
        Continue with Google
      </button>
      <input
        type="email"
        required
        placeholder="you@example.com"
        aria-label="Email address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <button type="submit">Email me a link</button>
      {message && <span role="status">{message}</span>}
    </form>
  );
}
