import { Link } from 'react-router-dom'

export default function Register() {
  return (
    <div className="min-h-screen bg-[#010022] flex items-center justify-center px-4 py-8">


      <div className="bg-[#0f0f0f] text-white w-full max-w-100 rounded-2xl p-6 sm:p-10 shadow-2xl border border-gray-800/50">

        <h1 className="text-2xl sm:text-3xl font-bold mb-8 text-center tracking-tight">
          დარეგისტრირდით
        </h1>

        <form className="space-y-5">

          <div className="space-y-1.5">
            <label className="text-xs sm:text-sm font-medium text-gray-400 ml-1">
              სახელი
            </label>
            <input
              type="text"
              placeholder="შეიყვანეთ სახელი"
              className="w-full p-3.5 rounded-xl bg-[#1a1a1a] border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-600/50 focus:border-purple-500 transition-all text-sm sm:text-base placeholder:text-gray-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs sm:text-sm font-medium text-gray-400 ml-1">
              Email
            </label>
            <input
              type="text"
              placeholder="შეიყვანეთ Email-ი"
              className="w-full p-3.5 rounded-xl bg-[#1a1a1a] border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-600/50 focus:border-purple-500 transition-all text-sm sm:text-base placeholder:text-gray-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs sm:text-sm font-medium text-gray-400 ml-1">
              პაროლი
            </label>
            <input
              type="password"
              placeholder="*********"
              className="w-full p-3.5 rounded-xl bg-[#1a1a1a] border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-600/50 focus:border-purple-500 transition-all text-sm sm:text-base placeholder:text-gray-600"
            />
          </div>

          "
          <Link to="/Main" className="w-full bg-purple-700 hover:bg-purple-600 active:scale-[0.98] transition-all p-3.5 rounded-xl font-semibold text-white shadow-lg shadow-purple-900/20 mt-2 pointer width-50 height-20">Sign Up</Link>


          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer select-none">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-700 bg-[#1a1a1a] accent-purple-600" />
              <span>დამიმახსოვრე</span>
            </label>

          </div>
        </form>



      </div>
    </div>
  );
}
