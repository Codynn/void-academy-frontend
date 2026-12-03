"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";

const COMPILER_URL =
  "https://compiler.codynn.com/";

/**
 * Runs code through the compiler's socket.io endpoint (same protocol as
 * compiler-next): emit "code", receive "start" / "output" / "exit", and send
 * stdin lines with emit("stdin", ...).
 */
export function useInteractiveRun() {
  const socketRef = useRef<Socket | null>(null);
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false); // a run was triggered at least once
  const [error, setError] = useState<string | null>(null);
  // The pty echoes what we write to stdin; we already echoed locally, so strip it.
  const pendingEcho = useRef("");
  const swallowNewline = useRef(false);

  const stop = useCallback(() => {
    try {
      socketRef.current?.disconnect();
    } catch {}
    socketRef.current = null;
    setRunning(false);
  }, []);

  const reset = useCallback(() => {
    stop();
    setOutput("");
    setError(null);
    setStarted(false);
  }, [stop]);

  useEffect(() => () => stop(), [stop]);

  const append = (raw: string) => {
    let chunk = raw.replace(/\r\n/g, "\n").replace(/\r/g, "");
    if (pendingEcho.current || swallowNewline.current) {
      let i = 0;
      while (i < chunk.length && pendingEcho.current) {
        if (chunk[i] !== pendingEcho.current[0]) {
          pendingEcho.current = "";
          swallowNewline.current = false;
          break;
        }
        pendingEcho.current = pendingEcho.current.slice(1);
        i++;
        if (!pendingEcho.current) swallowNewline.current = true;
      }
      if (!pendingEcho.current && swallowNewline.current && i < chunk.length) {
        if (chunk[i] === "\n") i++;
        swallowNewline.current = false;
      }
      chunk = chunk.slice(i);
    }
    if (chunk) setOutput((prev) => prev + chunk);
  };

  const run = useCallback(
    (code: string, language: string) => {
      stop();
      setOutput("");
      setError(null);
      setStarted(true);
      setRunning(true);
      pendingEcho.current = "";
      swallowNewline.current = false;

      const socket = io(COMPILER_URL, { reconnection: false });
      socketRef.current = socket;

      socket.on("connect", () =>
        socket.emit("code", { code, language: language.toLowerCase(), timeout: 60 }),
      );
      // Ignore events from a socket that has been replaced by a newer run: a stale
      // "disconnect" firing late would otherwise flip running to false and disable input.
      const live = () => socketRef.current === socket;
      socket.on("output", (data: string) => live() && data && append(data));
      socket.on("busy", () => {
        if (live()) setError("The compiler is busy right now. Please try again shortly.");
      });
      socket.on("client-error", (e: any) => {
        if (!live()) return;
        setError(e?.message || "Something went wrong while running this code.");
        setRunning(false);
      });
      socket.on("connect_error", () => {
        if (!live()) return;
        setError("Couldn't reach the compiler. Please try again.");
        setRunning(false);
      });
      socket.on("exit", () => live() && setRunning(false));
      socket.on("disconnect", () => {
        if (!live()) return;
        socketRef.current = null;
        setRunning(false);
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [stop],
  );

  /** Echo the typed line into the console and send it to the running process. */
  const sendLine = useCallback((line: string) => {
    const socket = socketRef.current;
    if (!socket?.connected) return;
    setOutput((prev) => prev + line + "\n");
    pendingEcho.current = line;
    swallowNewline.current = false;
    socket.emit("stdin", line + "\n");
  }, []);

  return { output, running, started, error, run, stop, reset, sendLine };
}

type Session = ReturnType<typeof useInteractiveRun>;

/** Typeable output console: type while the program runs, Enter sends the line. */
export const InteractiveConsole = ({ session }: { session: Session }) => {
  const { output, running, started, error, sendLine } = session;
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (running) inputRef.current?.focus({ preventScroll: true });
    else setInput("");
  }, [running]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [output, input]);

  if (!started) {
    return (
      <div className="p-4 font-mono text-[12px] sm:text-[13.5px] text-black/40 dark:text-[rgba(255,255,255,0.4)] italic">
        No output yet. Click the &apos;Run&apos; button to execute this code.
      </div>
    );
  }

  return (
    <div
      className="relative p-4 font-mono text-[12px] sm:text-[13.5px] leading-[1.6] min-h-[80px] max-h-[420px] overflow-auto cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <span className="m-0 whitespace-pre-wrap break-words font-[inherit] text-black dark:text-[#f5f5f5]">
        {output}
        {running && <span className="text-black dark:text-[#f5f5f5]">{input}</span>}
      </span>
      {running && (
        <span className="inline-block w-[7px] h-[1.1em] align-text-bottom bg-black/80 animate-pulse" />
      )}
      {running && !output && !input && (
        <span className="text-black/40 dark:text-[rgba(255,255,255,0.4)] ml-2 italic">Running…</span>
      )}
      {error && (
        <div className="text-red-400 whitespace-pre-wrap mt-2">{error}</div>
      )}
      {!running && !error && !output && (
        <div className="text-black/40 dark:text-[rgba(255,255,255,0.4)]">(no output)</div>
      )}
      {/* Invisible input captures keys, paste and mobile keyboards */}
      <input
        ref={inputRef}
        value={input}
        disabled={!running}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            e.stopPropagation();
            sendLine(input);
            setInput("");
          }
          // Keep editor/page shortcuts from firing while typing into the console.
          e.stopPropagation();
        }}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        aria-label="Program input"
        className="absolute left-0 top-0 h-px w-px opacity-0 pointer-events-none"
      />
      <div ref={bottomRef} />
    </div>
  );
};
