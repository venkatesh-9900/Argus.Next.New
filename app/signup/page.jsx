"use client";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="signup-wrapper">
      <div className="signup-box">
        <h2>Create your Argus account</h2>

        <form className="signup-form">
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Sign Up</button>
        </form>

        <Link href="/" className="back-home">← Back to Home</Link>
      </div>
    </div>
  );
}
