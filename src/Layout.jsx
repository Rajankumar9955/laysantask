


import MenuBar from "./Components/MenuBar"
// import TopBar from "./Components/TopBar"
import {Outlet} from "react-router-dom"
const Layout=()=>{
    return(
        <>
           {/* <TopBar/> */}
           <MenuBar/>
           <div>
            <Outlet/>
           </div>
          
        </>
    )
}
export default Layout