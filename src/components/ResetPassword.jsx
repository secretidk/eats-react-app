// src/components/ResetPassword.jsx
function ResetPassword({ onNavigate }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      {/* Brand Header */}
      <div className="text-center text-white mb-6">
        <h1 className="text-5xl font-black mb-1">EATS</h1>
        <p className="text-lg">Eat and Track "smartly"</p>
      </div>

      {/* Reset Password Card */}
      <div className="bg-white/90 backdrop-blur-sm p-6 rounded-3xl shadow-xl w-full max-w-sm text-center">
        
        <h2 className="text-green-700 font-bold text-xl mb-6">Password reset</h2>

        <form onSubmit={(e) => { e.preventDefault(); onNavigate('login'); }}>
          <div className="mb-3 text-left">
            <label className="block text-green-700 font-bold text-sm mb-1">Enter your new password *</label>
            <input 
              type="password" 
              placeholder="Please enter your new password"
              className="w-full p-2.5 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
            />
          </div>

          <div className="mb-6 text-left">
            <label className="block text-green-700 font-bold text-sm mb-1">Re-enter your new password *</label>
            <input 
              type="password" 
              placeholder="Re-enter your new password"
              className="w-full p-2.5 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#6b8e6b] text-white font-bold py-2.5 rounded-full hover:bg-[#557555] transition"
          >
            Reset password
          </button>
        </form>

      </div>
    </div>
  );
}

export default ResetPassword;