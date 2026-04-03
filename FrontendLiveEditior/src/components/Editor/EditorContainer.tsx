import React, { useEffect, useState } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import { MonacoBinding } from "y-monaco";
import * as Y from "yjs";
import { SocketIOProvider } from "y-socket.io";
import type { editor } from "monaco-editor";

interface EditorContainerProps {
  doc: Y.Doc;
  provider: SocketIOProvider | null;
}

export const EditorContainer: React.FC<EditorContainerProps> = ({
  doc,
  provider,
}) => {
  const [editorInstance, setEditorInstance] =
    useState<editor.IStandaloneCodeEditor | null>(null);
  const [output, setOutput] = useState<string>("// Output will appear here...");
  const [isRunning, setIsRunning] = useState(false);

  const handleEditorMount: OnMount = (editor) => {
    setEditorInstance(editor);
  };

  useEffect(() => {
    if (editorInstance && provider) {
      const type = doc.getText("monaco");

      const binding = new MonacoBinding(
        type,
        editorInstance.getModel()!,
        new Set([editorInstance]),
        provider.awareness,
      );

      return () => {
        binding.destroy();
      };
    }
  }, [editorInstance, provider, doc]);

  const executeCode = () => {
    if (!editorInstance) return;

    setIsRunning(true);
    setOutput("Running...");

    const code = editorInstance.getValue();

    try {
      const logs: string[] = [];
      const originalConsoleLog = console.log;
      const originalConsoleError = console.error;

      console.log = (...args) => {
        logs.push(
          args
            .map((a) => (typeof a === "object" ? JSON.stringify(a) : a))
            .join(" "),
        );
      };

      console.error = (...args) => {
        logs.push(
          "[Error] " +
            args
              .map((a) => (typeof a === "object" ? JSON.stringify(a) : a))
              .join(" "),
        );
      };

      const result = new Function(code)();

      if (result !== undefined) {
        logs.push(String(result));
      }

      console.log = originalConsoleLog;
      console.error = originalConsoleError;

      setOutput(
        logs.length > 0 ? logs.join("\n") : "// Execution finished, no output.",
      );
    } catch (err) {
      setOutput(`[Runtime Error]: ${err}`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="h-full w-full flex flex-col">
      {/* Editor Header with Run Button */}
      <div className="h-10 bg-[#1e293b] flex items-center justify-between px-4 border-b border-white/5">
        <span className="text-xs text-slate-400">index.js</span>
        <button
          onClick={executeCode}
          disabled={isRunning}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white px-4 py-1 rounded-md text-xs font-bold transition-colors disabled:opacity-50"
        >
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
              clipRule="evenodd"
            />
          </svg>
          {isRunning ? "Running..." : "Run Code"}
        </button>
      </div>

      {/* Split View: Editor & Terminal */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Editor Half */}
        <div className="flex-1 border-b lg:border-b-0 lg:border-r border-white/5">
          <Editor
            height="100%"
            theme="vs-dark"
            defaultLanguage="javascript"
            onMount={handleEditorMount}
            options={{
              fontSize: 16,
              fontFamily: "'Fira Code', monospace",
              minimap: { enabled: false },
              padding: { top: 10 },
              smoothScrolling: true,
              automaticLayout: true,
            }}
          />
        </div>

        {/* Output Terminal Half */}
        <div className="h-48 lg:h-full lg:w-80 xl:w-96 bg-[#0f172a] p-4 flex flex-col">
          <div className="text-xs text-slate-500 font-bold uppercase mb-2">
            Output Console
          </div>
          <div className="flex-1 bg-black/40 rounded-lg p-3 font-mono text-sm overflow-y-auto">
            <pre className="text-green-400 whitespace-pre-wrap">{output}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};
