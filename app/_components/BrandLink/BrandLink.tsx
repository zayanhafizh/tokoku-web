"use client";

import Link from "next/link";
import TokokuLogo from "../TokokuLogo/TokokuLogo";
import classes from "./BrandLink.module.css";

type Props = {
  href?: string;
  onLinkClick?: () => void;
};

export default function BrandLink({ onLinkClick, href = "/beranda" }: Props) {
  return (
    <Link className={classes.brand} href={href} onClick={() => onLinkClick?.()}>
      <TokokuLogo className={classes.logo} />
    </Link>
  );
}
