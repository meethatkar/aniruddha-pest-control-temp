import Navbar from "./Components/Navbar"
import { Outlet } from "react-router-dom";
import Footer from "./Components/Footer";
import { FirebaseProvider } from "./context/Firebase";
import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <>
      <FirebaseProvider>
        <UserProvider>
          <Navbar />
          {/* TODO :- custom cursor of spray or gel */}
          <Outlet />
          <Footer />
        </UserProvider>
      </FirebaseProvider>
    </>
  )
}

export default App
