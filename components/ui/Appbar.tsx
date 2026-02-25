"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const Appbar = () => {
  const session = useSession();
  const router = useRouter();
  return (
    <div>
      <button onClick={() => router.push("/auth/signin")} className="mx-2">
        SignIn
      </button>
      <button onClick={() => signOut()} className="mx-2">
        SignOut
      </button>
      {JSON.stringify(session)};
    </div>
  );
};

export default Appbar;
