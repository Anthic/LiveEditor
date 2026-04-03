import React from "react";
import { EditorContainer } from "../Editor/EditorContainer";
import * as Y from "yjs";

import { SocketIOProvider } from "y-socket.io";
import type { UserState } from "../../types"; 

interface DashboardProps {
  username: string;
  users: UserState[];
  doc: Y.Doc;
  provider: SocketIOProvider | null;
}

export const Dashboard: React.FC<DashboardProps> = ({
  username,
  users,
  doc,
  provider,
}) => {
  return (
    <div className="h-screen bg-[#0f172a] flex flex-col overflow-hidden">
      {/* Navbar */}
      <nav className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#0f172a]/80 backdrop-blur-lg z-20">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <span className="text-blue-500 font-black text-xl">LE</span>
          </div>
          <span className="text-slate-400 font-mono text-sm">
            workspace / project.ts
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex -space-x-2 overflow-hidden mr-4">
            {users.slice(0, 5).map((u, i) => (
              <div
                key={i}
                className=" h-8 w-8 rounded-full ring-2 ring-[#0f172a] flex items-center justify-center text-[10px] font-bold text-white shadow-xl"
                style={{ backgroundColor: u.color }}
              >
                {u.username.charAt(0).toUpperCase()}
              </div>
            ))}
            {users.length > 5 && (
              <div className="h-8 w-8 rounded-full ring-2 ring-[#0f172a] bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400">
                +{users.length - 5}
              </div>
            )}
          </div>
          <button className="bg-blue-600/10 text-blue-400 px-4 py-1.5 rounded-full text-xs font-bold border border-blue-500/20">
            {users.length} Active
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Collaboration Sidebar */}
        <aside className="w-64 bg-[#0f172a]/50 border-r border-white/5 p-6 hidden lg:block overflow-y-auto">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">
            Active Team
          </h3>
          {users.map((u, i) => (
            <div
              key={i}
              className="flex items-center gap-3 mb-5 group cursor-default"
            >
              <div
                className="w-2.5 h-2.5 rounded-full animate-pulse"
                style={{ backgroundColor: u.color }}
              ></div>
              <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                {u.username} {u.username === username && "(You)"}
              </span>
            </div>
          ))}
        </aside>

        {/* Code Editor */}
        <main className="flex-1">
          {/* এখানে provider কে null চেক সহ পাস করা যায় অথবা EditorContainer এ হ্যান্ডেল করা যায় */}
          <EditorContainer doc={doc} provider={provider} />
        </main>
      </div>
    </div>
  );
};
