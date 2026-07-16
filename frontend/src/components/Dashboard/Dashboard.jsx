import {useEffect, useState} from 'react'
import axiosInstance from '../../axiosInstance'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'

const Dashboard = () => {
    const [ticker, setTicker] = useState('')
    const [companyQuery, setCompanyQuery] = useState('')
    const [suggestions, setSuggestions] = useState([])
    const [showSuggestions, setShowSuggestions] = useState(false)
    const [searching, setSearching] = useState(false)
    const [error, setError] = useState()
    const [loading, setLoading] = useState(false)
    const [plot, setPlot] = useState()
    const [ma100, setMA100] = useState()
    const [ma200, setMA200] = useState()
    const [prediction, setPrediction] = useState()
    const [mse, setMSE] = useState()
    const [rmse, setRMSE] = useState()
    const [r2, setR2] = useState()

    useEffect(()=>{
        const fetchProtectedData = async () =>{
            try{
                const response = await axiosInstance.get('protected-view/');
            }catch(error){
                console.error('Error fetching data:', error)
            }
        }
        fetchProtectedData();
    }, [])

    // Debounced company-name -> ticker suggestions
    useEffect(() => {
        if (companyQuery.trim().length < 2) {
            setSuggestions([])
            return
        }
        const delayDebounce = setTimeout(async () => {
            try {
                setSearching(true)
                const response = await axiosInstance.get(`search-ticker/?q=${encodeURIComponent(companyQuery)}`)
                setSuggestions(response.data.results || [])
            } catch (error) {
                console.error('Error fetching ticker suggestions:', error)
                setSuggestions([])
            } finally {
                setSearching(false)
            }
        }, 400)

        return () => clearTimeout(delayDebounce)
    }, [companyQuery])

    const handleSelectSuggestion = (suggestion) => {
        setTicker(suggestion.symbol)
        setCompanyQuery(`${suggestion.name} (${suggestion.symbol})`)
        setShowSuggestions(false)
        setSuggestions([])
    }

    const handleSubmit = async (e) =>{
        e.preventDefault();
        setLoading(true)
        try{
            const response = await axiosInstance.post('predict/', {
                ticker: ticker
            });
            console.log(response.data);
            const backendRoot = import.meta.env.VITE_BACKEND_ROOT
            const plotUrl = `${backendRoot}${response.data.plot_img}`
            console.log("Backend Root:", backendRoot);
            console.log("Plot URL:", plotUrl);
            const ma100Url = `${backendRoot}${response.data.plot_100_dma}`
            const ma200Url = `${backendRoot}${response.data.plot_200_dma}`
            const predictionUrl = `${backendRoot}${response.data.plot_prediction}`
            setPlot(plotUrl)
            setMA100(ma100Url)
            setMA200(ma200Url)
            setPrediction(predictionUrl)
            setMSE(response.data.mse)
            setRMSE(response.data.rmse)
            setR2(response.data.r2)
            // Set plots
            if(response.data.error){
                setError(response.data.error)
            }
        }catch(error){
            console.error('There was an error making the API request', error)
        }finally{
            setLoading(false);
        }
    }

  return (
    <div className='mx-auto min-h-[85vh] max-w-5xl px-6 py-12'>
        <div className="flex flex-col gap-8">
            <div className="mx-auto w-full md:w-2/3">
                <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50">
                    <h2 className="mb-1 text-2xl font-extrabold tracking-tight text-slate-900">
                        Predict a Stock
                    </h2>
                    <p className="mb-6 text-sm text-slate-500">
                        Search a company by name and pick its ticker to generate an AI-powered forecast
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <input
                              type="text"
                              className='w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200'
                              placeholder='Search a company (e.g. Apple)'
                              value={companyQuery}
                              onChange={(e) => {
                                  setCompanyQuery(e.target.value)
                                  setTicker('')
                                  setShowSuggestions(true)
                              }}
                              onFocus={() => setShowSuggestions(true)}
                              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                              required
                            />

                            {searching && (
                                <div className="absolute right-4 top-3.5 text-slate-400">
                                    <FontAwesomeIcon icon={faSpinner} spin />
                                </div>
                            )}

                            {showSuggestions && suggestions.length > 0 && (
                                <ul className="absolute z-10 mt-2 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
                                    {suggestions.map((suggestion) => (
                                        <li key={suggestion.symbol}>
                                            <button
                                              type="button"
                                              onMouseDown={() => handleSelectSuggestion(suggestion)}
                                              className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-slate-700 transition hover:bg-emerald-50"
                                            >
                                                <span className="font-medium text-slate-900">{suggestion.name}</span>
                                                <span className="ml-3 shrink-0 rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">
                                                    {suggestion.symbol}
                                                </span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {showSuggestions && companyQuery.trim().length >= 2 && !searching && suggestions.length === 0 && (
                                <div className="absolute z-10 mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-400 shadow-lg">
                                    No matching companies found
                                </div>
                            )}
                        </div>

                        <small>{error && <div className='text-sm font-medium text-red-600'>{error}</div>}</small>
                        <button
                          type='submit'
                          disabled={!ticker || loading}
                          className='w-full rounded-lg bg-emerald-500 py-3 font-semibold text-white shadow-md shadow-emerald-500/30 transition hover:bg-emerald-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50'
                        >
                            {loading ? <span><FontAwesomeIcon icon={faSpinner} spin /> Please wait...</span>: 'See Prediction'}
                        </button>
                    </form>
                </div>
            </div>

            {/* Print prediction plots */}
            {prediction && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="group relative rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/50">
                    {plot && (
                        <>
                        <div className="pointer-events-none fixed inset-0 z-40 bg-slate-900/0 transition-colors duration-300 group-hover:bg-slate-900/70" />
                        <img
                          src={plot}
                          className="relative w-full cursor-zoom-in rounded-lg transition-all duration-300 group-hover:fixed group-hover:inset-0 group-hover:z-50 group-hover:m-auto group-hover:h-auto group-hover:max-h-[85vh] group-hover:w-auto group-hover:max-w-[90vw] group-hover:rounded-xl group-hover:shadow-2xl"
                          alt="Stock price plot"
                        />
                        </>
                    )}
                </div>

                <div className="group relative rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/50">
                    {ma100 && (
                        <>
                        <div className="pointer-events-none fixed inset-0 z-40 bg-slate-900/0 transition-colors duration-300 group-hover:bg-slate-900/70" />
                        <img
                          src={ma100}
                          className="relative w-full cursor-zoom-in rounded-lg transition-all duration-300 group-hover:fixed group-hover:inset-0 group-hover:z-50 group-hover:m-auto group-hover:h-auto group-hover:max-h-[85vh] group-hover:w-auto group-hover:max-w-[90vw] group-hover:rounded-xl group-hover:shadow-2xl"
                          alt="100-day moving average"
                        />
                        </>
                    )}
                </div>

                <div className="group relative rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/50">
                    {ma200 && (
                        <>
                        <div className="pointer-events-none fixed inset-0 z-40 bg-slate-900/0 transition-colors duration-300 group-hover:bg-slate-900/70" />
                        <img
                          src={ma200}
                          className="relative w-full cursor-zoom-in rounded-lg transition-all duration-300 group-hover:fixed group-hover:inset-0 group-hover:z-50 group-hover:m-auto group-hover:h-auto group-hover:max-h-[85vh] group-hover:w-auto group-hover:max-w-[90vw] group-hover:rounded-xl group-hover:shadow-2xl"
                          alt="200-day moving average"
                        />
                        </>
                    )}
                </div>

                <div className="group relative rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/50">
                    {prediction && (
                        <>
                        <div className="pointer-events-none fixed inset-0 z-40 bg-slate-900/0 transition-colors duration-300 group-hover:bg-slate-900/70" />
                        <img
                          src={prediction}
                          className="relative w-full cursor-zoom-in rounded-lg transition-all duration-300 group-hover:fixed group-hover:inset-0 group-hover:z-50 group-hover:m-auto group-hover:h-auto group-hover:max-h-[85vh] group-hover:w-auto group-hover:max-w-[90vw] group-hover:rounded-xl group-hover:shadow-2xl"
                          alt="Prediction plot"
                        />
                        </>
                    )}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-md shadow-slate-200/50 md:col-span-2">
                    <h4 className="mb-3 text-lg font-bold tracking-tight">Model Evaluation</h4>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <p className="rounded-lg bg-slate-800 px-4 py-3 text-sm">
                            <span className="block text-slate-400">Mean Squared Error</span>
                            <span className="text-lg font-semibold text-emerald-400">{mse}</span>
                        </p>
                        <p className="rounded-lg bg-slate-800 px-4 py-3 text-sm">
                            <span className="block text-slate-400">Root Mean Squared Error</span>
                            <span className="text-lg font-semibold text-emerald-400">{rmse}</span>
                        </p>
                        <p className="rounded-lg bg-slate-800 px-4 py-3 text-sm">
                            <span className="block text-slate-400">R-Squared</span>
                            <span className="text-lg font-semibold text-emerald-400">{r2}</span>
                        </p>
                    </div>
                </div>

            </div>
            )}


        </div>
    </div>
  )
}

export default Dashboard