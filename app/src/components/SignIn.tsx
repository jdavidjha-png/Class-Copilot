"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";

type User = { id: number; email: string; name: string; photo_url: string };

export default function SignIn() {
    const [user, setUser] = useState<User | null>(null);

    // Runs when the user signs in, signs out, or reloads the page.
    useEffect(() => {
        return onAuthStateChanged(auth, async (firebaseUser) => {
            if (!firebaseUser) {
                setUser(null);
                return;
            }

            // Send the login token to our server. The server checks it and returns our user.
            const token = await firebaseUser.getIdToken();
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/me`, {
                headers: { Authorization: `Bearer ${token}` },
            });
    const data = await res.json();
    setUser(data.user);
});
    }, []);

if (!user) {
    return (
        <button
            onClick={() => signInWithPopup(auth, googleProvider)}
            className="rounded bg-black px-4 py-2 text-white"
        >
            Continue with Google
        </button>
    );
}

return (
    <div className="flex flex-col items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={user.photo_url} alt="" referrerPolicy="no-referrer" className="h-16 w-16 rounded-full" />
        <p>
            Signed in as <b>{user.name}</b> ({user.email})
        </p>
        <button onClick={() => signOut(auth)} className="rounded border px-4 py-2">
            Sign out
        </button>
    </div>
);
}