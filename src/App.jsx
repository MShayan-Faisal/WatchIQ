import Home from "./pages/Home";
import { SpeechProvider } from "./context/SpeechContext";

export default function App() {
  return (
    <SpeechProvider>
      <Home />
    </SpeechProvider>
  );
}