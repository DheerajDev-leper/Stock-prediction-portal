import { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";


function Register() {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState({})
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate();

    const handleRegistration = async (e) => {
        e.preventDefault();
        setLoading(true);

        const userData = {
            username, email, password
        }
        try{
            const response = await axios.post('http://127.0.0.1:8000/api/v1/register/',userData)
            console.log('Data',response.data)
            console.log("Successful")
            setErrors({})
            setSuccess(true)
            setTimeout(() => {
                navigate('/login')
            }, 1500)
        }catch (error){
            setErrors(error.response.data)
            console.log("Error:", error.response.data)
        }finally{
            setLoading(false)
        }

    }

  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-100 via-slate-50 to-white px-4 py-10">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 md:p-10">
          <h3 className="mb-1 text-center text-3xl font-extrabold tracking-tight text-slate-900">
            Create an Account
          </h3>
          <p className="mb-6 text-center text-sm text-slate-500">
            Join Stock Portal and start forecasting smarter
          </p>

          <form className="space-y-4" onSubmit={handleRegistration}>
            <div>
              <input
                type="text"
                placeholder="Enter your Username"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                value={username}
                onChange={(e)=> setUsername(e.target.value)}
              />
              <small>{errors.username &&
                  <div className="mt-1 block text-sm font-medium text-red-600">
                      {errors.username}
                  </div>}
              </small>
            </div>

            <div>
              <input
                type="email"
                placeholder="Enter your Email"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                value={email}
                onChange={(e)=> setEmail(e.target.value)}
              />
              <small>{errors.email &&
                  <div className="mt-1 block text-sm font-medium text-red-600">
                      {errors.email}
                  </div>}
              </small>
            </div>

            <div>
              <input
                type="password"
                placeholder="Enter your Password"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                value={password}
                onChange={(e)=> setPassword(e.target.value)}
              />
              <small>{errors.password &&
                  <div className="mt-1 block text-sm font-medium text-red-600">
                      {errors.password}
                  </div>}
              </small>
            </div>

                {success && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
                    Registration Sucessful.
                  </div>
                )}

                {loading ? (<button
              type="submit"
              className="w-full cursor-not-allowed rounded-lg bg-emerald-400 py-3 font-semibold text-white opacity-80" disabled
            >
              Please wait
            </button>) : (
                <button
              type="submit"
              className="w-full rounded-lg bg-emerald-500 py-3 font-semibold text-white shadow-md shadow-emerald-500/30 transition hover:bg-emerald-600 active:scale-95"
            >
              Register
            </button>
            ) }
          </form>

        </div>
      </div>
    </>
  );
}

export default Register;