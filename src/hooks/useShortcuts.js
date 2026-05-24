import { useEffect } from "react";
import { useUiStore } from "../store/useUiStore";

export function useShortcuts({ onNewTask } = {}) {
  const toggleCommand = useUiStore((s) => s.toggleCommand);
  const toggleTheme = useUiStore((s) => s.toggleTheme);

  useEffect(() => {
    const onKey = (e) => {
      const target = e.target;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      const mod = e.metaKey || e.ctrlKey;

      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleCommand();
        return;
      }

      if (isTyping) return;

      if (e.key === "n" && !mod) {
        e.preventDefault();
        onNewTask?.();
      }
      if (e.key === "/" && !mod) {
        e.preventDefault();
        toggleCommand();
      }
      if (e.key.toLowerCase() === "t" && e.shiftKey) {
        e.preventDefault();
        toggleTheme();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleCommand, toggleTheme, onNewTask]);
}
