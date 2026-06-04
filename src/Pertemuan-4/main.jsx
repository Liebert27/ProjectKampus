import { createRoot } from "react-dom/client";
import "./tailwind.css"; 
import FrameworkList from "./frameworkList.jsx";
import FrameworkListSearchFilter from "./frameworkListSearchFilter.jsx";
import Responsive from "./Responsive";

createRoot(document.getElementById("root"))
  .render(
    <div>
       <FrameworkList/>
       <FrameworkListSearchFilter/>
       <Responsive/>
    </div>
  );
