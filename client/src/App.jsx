import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddBook from "./AddBook";
import ViewBooks from "./ViewBooks";
import * as Ably from "ably";
import { AblyProvider } from "ably/react";

const realtimeClient = new Ably.Realtime({
  key: import.meta.env.VITE_ABLY_KEY,
  clientId: "create-kot",
});

function App() {
  return (
    <BrowserRouter>
      <AblyProvider client={realtimeClient}>
        <Routes>
          <Route path="/" element={<AddBook />} />
          <Route path="/books" element={<ViewBooks />} />
        </Routes>
      </AblyProvider>
    </BrowserRouter>
  );
}

export default App;
