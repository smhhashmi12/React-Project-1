import "../index.css";
import Button from "../assets/button";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { useState } from "react";
import  "../pages/JobSearch";
import  "../pages/About";
import  "../pages/HomeScreen";


function NavList() {
  const [isopen, setisopen] = useState(false);
  

  return (
    <>
      <div className="Navebar">
        <div className="navlogo w-[20%] text-white text-xl font-bold"><h1 className="w-full">JobFinder</h1></div> 
    
      <div className={`navlist w-[60%]  flex items-center justify-center gap-10 text-white text-sm font-medium ${isopen ? "open" : ""}`}>
          <Link to="/">Home</Link>
          <Link to="/JobSearch">Job Search</Link>
          <Link to="/about">About</Link>
        </div>
    
        <div className="w-[20%] flex items-center  gap-4">
              <div className="searchBar flex items-center border pl-4 gap-2 bg-white border-gray-500/30 h-[40px] rounded-full overflow-hidden max-w-md w-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="15" viewBox="0 0 30 30" fill="#6B7280">
                <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8"/>
            </svg>
            <input type="text" className="w-full outline-none text-sm text-gray-500" />
            <button type="submit" className="bg-indigo-500 w-[30%] h-7 rounded-full text-[12px] text-white mr-[5px]">Search</button>
        </div>
        </div>
        <Menu
          className="menu-icon"
          onClick={() => setisopen(!isopen)}
          size={30}
          color="#46fff0"
        />
      </div>
    </>
  );
}
export default NavList;
