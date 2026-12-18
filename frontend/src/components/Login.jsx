import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthProvider";
import axiosInstance from "../axiosinstance";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const {setIsLoggedIn} = useContext(AuthContext)

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const userData = { username, password };
    try {
      const response = await axiosInstance.post(
        "token/",
        userData,
      );
      localStorage.setItem("accessToken", response.data.access);
      localStorage.setItem("refreshToken", response.data.refresh);
      console.log("Login sucessful");
      setIsLoggedIn(true)

      navigate("/");
    } catch (error) {
      setError(
        error.response?.data?.detail
          || "Invalid credentials"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-100 via-slate-50 to-white px-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 md:p-10">
          <h3 className="mb-1 text-center text-3xl font-extrabold tracking-tight text-slate-900">
            Welcome back
          </h3>
          <p className="mb-6 text-center text-sm text-slate-500">
            Log in to access your Stock Portal dashboard
          </p>

          <form className="space-y-4" onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Enter your Username"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter your Password"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600">
                {error}
              </div>
            )}

            {loading ? (
              <button
                type="submit"
                className="w-full cursor-not-allowed rounded-lg bg-emerald-400 py-3 font-semibold text-white opacity-80"
                disabled
              >
                Logging In
              </button>
            ) : (
              <button
                type="submit"
                className="w-full rounded-lg bg-emerald-500 py-3 font-semibold text-white shadow-md shadow-emerald-500/30 transition hover:bg-emerald-600 active:scale-95"
              >
                Login
              </button>
            )}
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;