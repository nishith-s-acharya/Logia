"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "@/components/ui/button";

export default function Home() {
  const tasks = useQuery(api.projects.get);
  const createProject = useMutation(api.projects.create);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold text-purple-500">
        Logiter — The Code Editor
      </h1>

      <div className="w-full max-w-md bg-muted rounded-lg p-4 flex flex-col gap-2">
        {tasks === undefined ? (
          <p className="text-muted-foreground text-sm">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="text-muted-foreground text-sm">No tasks yet.</p>
        ) : (
          tasks.map(({ _id, name }) => (
            <div
              key={_id}
              className="bg-accent text-accent-foreground rounded-md px-4 py-2 text-sm flex justify-between items-center"
            >
              <span>{name}</span>
            </div>
          ))
        )}
      </div>

      <Button
        onClick={() => createProject({ name: "new project", ownerId: "123" })}
        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors"
      >
        Click Me
      </Button>
    </main>
  );
}