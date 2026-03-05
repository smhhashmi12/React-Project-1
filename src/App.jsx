import NavBar from "./component/NavBar";
import HomeScreen from "./pages/HomeScreen";
import JobSearch from "./pages/JobSearch";
import About from "./pages/About";
import PageNotFound from "./pages/PageNotFound";
import { Route, Routes } from "react-router-dom";

import "./App.css";

function App() {
  return (
    <>
    <div  >
      <NavBar  />
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/JobSearch:id" element={<JobSearch />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
    </>
  );
}

export default App;
