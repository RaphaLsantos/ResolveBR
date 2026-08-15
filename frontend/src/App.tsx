import { Button } from "@/components/ui/button";
import "./App.css";

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50">
      <h1 className="text-3xl font-bold underline text-red-500">Hello word</h1>
      <Button variant="default" size="default">Click me</Button>
    </main>
  );
}

export default App;
