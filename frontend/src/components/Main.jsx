import Button from "./Button";



function Main() {
  return (
    <>
      <div className="flex min-h-[85vh] items-center justify-center bg-gradient-to-b from-slate-100 via-slate-50 to-white px-6 py-16">
        <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xl shadow-slate-200/50 md:p-14">
          <span className="mb-4 inline-block rounded-full bg-emerald-50 px-4 py-1 text-sm font-semibold tracking-wide text-emerald-600">
            AI-Powered Forecasting
          </span>

          <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
            Stock Prediction <span className="text-emerald-500">Portal</span>
          </h1>

          <p className="mx-auto max-w-xl text-lg leading-relaxed text-slate-600">
            Predict stock market trends using AI and machine learning. Analyze
            historical data, explore insights, and make smarter investment
            decisions.
          </p>

          <div className="mt-8">
            <Button
              text="Explore"
              className="rounded-lg bg-emerald-500 px-8 py-3 text-base text-white shadow-md shadow-emerald-500/30 hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/40"
              url='/dashboard'
            />
          </div>
        </div>
      </div>

    </>
  );
}

export default Main;