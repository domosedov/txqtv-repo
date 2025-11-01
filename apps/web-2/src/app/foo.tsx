"use client";

import { startTransition, useActionState, useEffect } from "react";
import { ping } from "./action";

export default function Foo() {
  useEffect(() => {
    fetch("/backend/ping")
      .then((res) => res.text())
      .then((data) => {
        console.log(data);
      });
  }, []);

  const [state, action, isPending] = useActionState(ping, null);

  return (
    <div>
      <h1>Foo</h1>
      <p>{state}</p>
      <button onClick={() => startTransition(action)}>Ping</button>
      {isPending && <p>Loading...</p>}
    </div>
  );
}
