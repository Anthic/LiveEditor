import { useEffect, useState, useMemo } from "react";
import * as Y from "yjs";
import { SocketIOProvider } from "y-socket.io";
import type { UserState } from "../types";

export const useYjs = (username: string) => {
  const doc = useMemo(() => new Y.Doc(), []);
  const [users, setUsers] = useState<UserState[]>([]);
  const [provider, setProvider] = useState<SocketIOProvider | null>(null);

  useEffect(() => {
    if (!username) return;

    const resProvider = new SocketIOProvider(
      "/",
      "shared-room",
      doc,
      { autoConnect: true },
    );

    resProvider.awareness.setLocalStateField("user", {
      username,
      color: "#" + Math.floor(Math.random() * 16777215).toString(16),
    });

    const updateUsers = () => {
      const states = Array.from(resProvider.awareness.getStates().values());
      const filtered = states
        .filter((s) => s.user)
        .map((s) => s.user as UserState);
      setUsers(filtered);
    };

    resProvider.awareness.on("change", updateUsers);

    const initTimer = setTimeout(() => {
      updateUsers();
      setProvider(resProvider);
    }, 0);

    return () => {
      clearTimeout(initTimer);

      resProvider.awareness.off("change", updateUsers);
      resProvider.disconnect();
    };
  }, [username, doc]);

  return { doc, users, provider };
};
