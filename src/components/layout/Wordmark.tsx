import { PetalMark } from "@/components/ui/PetalMark";

import styles from "./Wordmark.module.css";

/** Typographic stand-in for her logo until she sends the vector file. */
export function Wordmark({ size = "md", tone = "plum" }: { size?: "md" | "lg"; tone?: "plum" | "light" }) {
  const classes = [styles.wordmark, size === "lg" ? styles.large : "", tone === "light" ? styles.light : ""];
  return (
    <span className={classes.filter(Boolean).join(" ")}>
      <PetalMark className={styles.mark} />
      <span className={styles.text}>
        <span className={styles.main}>Dra. Simoni Rosa</span>
        <span className={styles.sub}>Reabilitação Oral e Estética</span>
      </span>
    </span>
  );
}
