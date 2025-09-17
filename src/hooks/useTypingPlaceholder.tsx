import { useEffect, useState } from "react";

/**
 * useTypingPlaceholder
 * Cycles through an array of texts, typing and deleting each one.
 */
export function useTypingPlaceholder(
  texts: string[],
  typingSpeed = 80,
  pauseBetweenWords = 500,
  deletingSpeed = 80,
  pauseBeforeDeleting = 500
) {
  const [displayed, setDisplayed] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!texts || texts.length === 0) {
      // If no texts provided, reset to empty.
      setDisplayed("");
      return;
    }

    const currentText = texts[textIndex % texts.length];
    let timeout: NodeJS.Timeout;

    if (!deleting && charIndex < currentText.length) {
      // Typing characters
      timeout = setTimeout(() => {
        setDisplayed((prev) => prev + currentText[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, typingSpeed);
    } else if (!deleting && charIndex === currentText.length) {
      // Pause before deleting
      timeout = setTimeout(() => setDeleting(true), pauseBeforeDeleting);
    } else if (deleting && charIndex > 0) {
      // Deleting characters
      timeout = setTimeout(() => {
        setDisplayed((prev) => prev.slice(0, -1));
        setCharIndex((prev) => prev - 1);
      }, deletingSpeed);
    } else if (deleting && charIndex === 0) {
      // Move to next text after deletion
      timeout = setTimeout(() => {
        setTextIndex((prev) => (prev + 1) % texts.length);
        setDeleting(false);
      }, pauseBetweenWords);
    }

    return () => clearTimeout(timeout);
  }, [
    texts,
    textIndex,
    charIndex,
    deleting,
    typingSpeed,
    deletingSpeed,
    pauseBeforeDeleting,
    pauseBetweenWords,
  ]);

  // Reset state if texts array changes
  useEffect(() => {
    setDisplayed("");
    setTextIndex(0);
    setCharIndex(0);
    setDeleting(false);
  }, [texts]);

  return displayed;
}
