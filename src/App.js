import './App.css';
import { useEffect, useState } from "react";

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleStatusChange = () => {
      setIsOnline(navigator.onLine);
    };

    window.addEventListener("online", handleStatusChange);
    window.addEventListener("offline", handleStatusChange);

    return () => {
      window.removeEventListener("online", handleStatusChange);
      window.removeEventListener("offline", handleStatusChange);
    };
  }, []);

  return (
    <div className="App">
      <div className="card">
        <h1 className="title">🚀 PWA Status</h1>

        <p className="subtitle">
          Progressive Web App is running successfully
        </p>

        <div className="status">
          {isOnline ? "🟢 Online Mode" : "🔴 Offline Mode"}
        </div>

        <p className="footer">
          {isOnline
            ? "You are connected to the internet"
            : "You are offline — PWA still works!"}
        </p>
      </div>
    </div>
  );
}

export default App;