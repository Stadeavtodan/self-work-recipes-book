import { Outlet } from "react-router"
 
function AboutPage() {
    return (
        <>
            <h1 className="title">About</h1>
            <Outlet />
        </>
    )
}
 
export default AboutPage