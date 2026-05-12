import Dashboard from "./pages/Dashboard";

function App() {
    return (
        <Dashboard frontendUserId={import.meta.env.VITE_FAKE_USER_ID || "demo-abc-123"} />
    );
}

export default App;