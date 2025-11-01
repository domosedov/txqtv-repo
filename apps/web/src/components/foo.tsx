"use client";

import { authClient } from "@/auth-client";
import { useEffect } from "react";

export default function Foo() {
  useEffect(() => {
    fetch("/api/test")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  useEffect(() => {
    fetch("/backend/json-api/posts?_limit=10")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  useEffect(() => {
    fetch(process.env.NEXT_PUBLIC_API_URL + "/ping")
      .then((res) => res.text())
      .then((data) => {
        console.log(data);
      });
  }, []);

  useEffect(() => {
    authClient.signIn
      .email({
        email: "domosedov.dev@yandex.ru",
        password: "00000000",
      })
      .then((data) => {
        console.log(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return <div>Foo</div>;
}
