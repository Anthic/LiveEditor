import React, { useState } from "react";
import { JoinForm } from "./components/Form/JoinForm";
import { Dashboard } from "./components/Layout/Dashboard";
import { useYjs } from "./Hooks/useYjs";

const App: React.FC = () => {
  const [username, setUsername] = useState("");
  const { doc, users, provider } = useYjs(username);

  return (
    <>
      {!username ? (
        <JoinForm onJoin={setUsername} />
      ) : (
        <Dashboard
          username={username}
          users={users}
          doc={doc}
          provider={provider}
        />
      )}
    </>
  );
};

export default App;
