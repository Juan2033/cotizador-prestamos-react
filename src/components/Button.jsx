function Button({ operador, fn }) {
  return (
    <button
      onClick={fn}
      className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 font-bold text-xl
                 border border-indigo-100 hover:bg-indigo-100 hover:scale-105
                 active:scale-95 transition-all duration-150"
    >
      {operador}
    </button>
  )
}
export default Button