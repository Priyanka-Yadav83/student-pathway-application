import { Outlet, useMatch } from "react-router-dom";
import { Overview } from "./Overview";

const Layout = () => {
    const isSubject = useMatch("/subject/:name");

    return (
        <div className="app-layout">
            <div className="main">
                <Overview />
            </div>
            
            {/* RIGHT – only when subject clicked */}
            {isSubject && (
                <div className="detail">
                    <Outlet />
                </div>
            )}
        </div>
    );
};

export default Layout;
