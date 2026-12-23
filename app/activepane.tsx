import { Outlet } from "react-router";

export default function ActivePane() {
    return (
        <div id="rightFrame" className="bg-orange-300 w-full">
          <Outlet />
        </div>
    )
}