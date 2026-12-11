

import AppRoutes from "./routes/AppRoutes.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import TutorButton from "./components/features/tutorbutton.jsx";

function App() {
  return (
    <ThemeProvider>
      <AppRoutes />
      <TutorButton />
    </ThemeProvider>
  );
}

export default App;
