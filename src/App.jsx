import Header from './components/Header.jsx';
import { useState, useEffect } from "react";
import Button from './components/Button.jsx';
import { aumento, decremento, calcular, convertirCantidad, calcularTotal, totalPagarMensual } from './helpers/index.js';

function App() {
  const [cantidad, setCantidad] = useState(10000)
  const [meses, setMeses] = useState(6)
  const [total, setTotal] = useState(0)
  const [totalMensual, setTotalMensual] = useState(0)

  useEffect(() => {
    const resultado = calcularTotal(meses, cantidad)
    setTotal(resultado)
    setTotalMensual(totalPagarMensual(resultado, meses))
  }, [cantidad, meses])

  const max = 20000
  const min = 0
  const step = 100

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 p-8">

        <Header />

        {/* Slider + botones */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <Button operador="−" fn={() => decremento(cantidad, step, min, setCantidad)} />
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
              {convertirCantidad(min)} — {convertirCantidad(max)}
            </span>
            <Button operador="+" fn={() => aumento(cantidad, step, setCantidad)} />
          </div>

          <input
            type="range"
            onChange={(e) => calcular(e, setCantidad)}
            min={min}
            max={max}
            step={step}
            value={cantidad}
            className="w-full h-1.5 rounded-full bg-slate-200 appearance-none cursor-pointer
                       accent-indigo-500
                       [&::-webkit-slider-thumb]:appearance-none
                       [&::-webkit-slider-thumb]:w-5
                       [&::-webkit-slider-thumb]:h-5
                       [&::-webkit-slider-thumb]:rounded-full
                       [&::-webkit-slider-thumb]:bg-indigo-500
                       [&::-webkit-slider-thumb]:border-2
                       [&::-webkit-slider-thumb]:border-white
                       [&::-webkit-slider-thumb]:shadow-md
                       [&::-webkit-slider-thumb]:cursor-pointer"
          />
        </div>

        {/* Cantidad */}
        <div className="my-8 text-center">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">
            Monto solicitado
          </p>
          <p className="text-6xl font-extrabold text-indigo-600 tracking-tight">
            {convertirCantidad(cantidad)}
          </p>
        </div>

        {/* Plazo */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-500 mb-2">
            Plazo de pago
          </label>
          <select
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3
                       text-slate-700 font-medium text-sm cursor-pointer
                       focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
            value={meses}
            onChange={e => setMeses(+e.target.value)}
          >
            <option value="6">6 meses</option>
            <option value="12">12 meses</option>
            <option value="18">18 meses</option>
          </select>
        </div>

        {/* Resumen */}
        <div className="rounded-2xl bg-slate-50 border border-slate-100 p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
            Resumen de pagos
          </p>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-xl p-3 border border-slate-100 text-center">
              <p className="text-xs text-slate-400 font-medium mb-1">Plazo</p>
              <p className="text-lg font-bold text-slate-700">
                {meses}<span className="text-xs font-medium text-slate-400 ml-1">m</span>
              </p>
            </div>
            <div className="bg-white rounded-xl p-3 border border-slate-100 text-center">
              <p className="text-xs text-slate-400 font-medium mb-1">Total</p>
              <p className="text-sm font-bold text-indigo-600">{convertirCantidad(total)}</p>
            </div>
            <div className="bg-white rounded-xl p-3 border border-slate-100 text-center">
              <p className="text-xs text-slate-400 font-medium mb-1">Mensual</p>
              <p className="text-sm font-bold text-indigo-600">{convertirCantidad(totalMensual)}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App