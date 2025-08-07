import Logo from "@/assets/logo";
import { Link } from "react-router";
import { ModeToggle } from "../mode-toggler";

export default function Navbar() {
  return (
    <nav className="max-w-7xl mx-auto h-16 mb-16 items-center gap-3 px-5">
      <div className="flex flex-row justify-between mx-auto gap-4">
        <div className="flex gap-4 items-center mt-4">
          <Logo /> <span className="font-bold ml-2">Manager</span>
          <Link to="/tasks">Tasks</Link>
          {/* <Link to="user">User</Link> */}
        </div>
        <div className="flex items-center mt-4">
          <ModeToggle></ModeToggle>
        </div>
      </div>
    </nav>
  );
}
