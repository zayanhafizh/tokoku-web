"use client";

import { Button, ButtonProps } from "@mantine/core";
import { signOut } from "next-auth/react";
import React from "react";

type Props = Omit<ButtonProps, "onClick">;

export default function SignOutButton(props: Props) {
  const [loading, setLoading] = React.useState(false);

  return (
    <Button
      {...props}
      loading={loading || props.loading}
      disabled={loading || props.loading || props.disabled}
      onClick={async () => {
        setLoading(true);
        await signOut({ redirectTo: "/login" });
      }}
    >
      {props.children}
    </Button>
  );
}
