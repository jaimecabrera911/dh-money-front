"use client";
import { signOut } from "next-auth/react";
import React, { useEffect } from "react";

const Logout = () => {
  useEffect(() => {
    signOut({ callbackUrl: "/login" });
  }, []);
  return <div>Logout</div>;
};

export default Logout;
