// src/components/ForgotPassword.jsx
function ForgotPassword({ onNavigate }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      
      {/* Brand Header */}
      <div className="text-center text-white mb-6">
        <h1 className="text-5xl font-black mb-1">EATS</h1>
        <p className="text-lg">Eat and Track "smartly"</p>
      </div>

      {/* Forgot Password Card */}
      <div className="bg-white/90 backdrop-blur-sm p-6 rounded-3xl shadow-xl w-full max-w-sm text-center">
        
        <h2 className="text-green-700 font-bold text-xl mb-2">Forgot password?</h2>
        <p className="text-gray-600 text-sm mb-6">Just enter your email and we'll send you a link for password reset</p>

        <form onSubmit={(e) => { e.preventDefault(); onNavigate('reset-password'); }}>
          <div className="mb-6 text-left">
            <label className="block text-green-700 font-bold text-sm mb-1">Email address or mobile number *</label>
            <input 
              type="text" 
              placeholder="Enter your email address or mobile number"
              className="w-full p-2.5 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#6b8e6b] text-white font-bold py-2.5 rounded-full hover:bg-[#557555] transition mb-6"
          >
            Send OTP
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mb-2">
          Remembered your password?{' '}
          <button onClick={() => onNavigate('login')} className="text-green-700 font-bold hover:underline">
            Log In
          </button>
        </p>
        <p className="text-center text-sm text-gray-600">
          Don't have an account yet?{' '}
          <button onClick={() => onNavigate('signup')} className="text-green-700 font-bold hover:underline">
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;