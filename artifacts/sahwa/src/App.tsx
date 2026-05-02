import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@workspace/replit-auth-web";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import Challenges from "./pages/Challenges";
import Articles from "./pages/Articles";
import Leaderboard from "./pages/Leaderboard";
import Pricing from "./pages/Pricing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Timer from "./pages/Timer";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

const PROTECTED = ["/dashboard", "/habits", "/challenges", "/timer", "/articles", "/leaderboard"];

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#FF3B30]/30 border-t-[#FF3B30] animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard"   component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/habits"      component={() => <ProtectedRoute component={Habits} />} />
      <Route path="/challenges"  component={() => <ProtectedRoute component={Challenges} />} />
      <Route path="/articles"    component={() => <ProtectedRoute component={Articles} />} />
      <Route path="/leaderboard" component={() => <ProtectedRoute component={Leaderboard} />} />
      <Route path="/timer"       component={() => <ProtectedRoute component={Timer} />} />
      <Route path="/pricing"     component={Pricing} />
      <Route path="/login"       component={Login} />
      <Route path="/signup"      component={Signup} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
