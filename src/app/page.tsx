import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-background">
      <main className="max-w-2xl w-full text-center space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          Your New Project Starts Here
        </h1>
        <p className="text-xl text-muted-foreground">
          I've cleared the previous code. Tell me what you'd like to build next, and we'll start generating the components and logic for your new idea.
        </p>
        <div className="flex justify-center gap-4">
          <div className="p-4 rounded-lg border bg-card text-card-foreground shadow-sm">
            <code className="text-sm font-code">src/app/page.tsx</code>
          </div>
        </div>
      </main>
    </div>
  );
}
