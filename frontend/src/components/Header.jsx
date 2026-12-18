import Button from "./Button";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthProvider";
import { useContext } from "react";

function Header() {
    const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext)
    const navigate = useNavigate();

    const handleLogout = () => {
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      setIsLoggedIn(false)
      navigate('/login')
    }

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-800 bg-slate-900/95 px-8 py-4 text-white shadow-lg backdrop-blur">
      <Link
        to="/"
        className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-white transition hover:text-emerald-400"
      >
        <span className="text-emerald-400">◆</span>
        Stock Portal
      </Link>

      <div className="flex items-center space-x-4">
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="rounded-md border border-slate-700 px-4 py-2 font-medium text-slate-200 transition-all duration-200 hover:border-red-500 hover:bg-red-500/10 hover:text-red-400 active:scale-95"
          >
            Logout
          </button>
        ): (
          <>
          <Button
          text="Login"
          className="rounded-md px-4 py-2 text-slate-200 hover:bg-slate-800 hover:text-white"
          url="/login"
        />

        <Button
          text="Register"
          className="rounded-md bg-emerald-500 px-4 py-2 text-slate-900 shadow-sm hover:bg-emerald-400"
          url="/register"
        />
        </>
        )}
      </div>
    </nav>
  );
}

export default Header;