import { UserButton } from "@clerk/react-router";
import { Link, Outlet } from "react-router";

export default function Layout() {
  return (
    <div>
      <header className="navbar">
        <div className="flex-1">
          <Link className="btn btn-ghost" to="/">
            Property Tracker
          </Link>
        </div>
        <UserButton />
      </header>
      <main className="container mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
