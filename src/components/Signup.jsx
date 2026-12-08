// src/components/Signup.jsx
import { FaGoogle, FaApple, FaFacebook } from 'react-icons/fa';

function Signup({ onSignup, onNavigate }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      {/* Brand Header */}
      <div className="text-center text-white mb-6">
        <h1 className="text-5xl font-black mb-1">EATS</h1>
        <p className="text-lg">Eat and Track "smartly"</p>
      </div>

      {/* Signup Card */}
      <div className="bg-white/90 backdrop-blur-sm p-6 rounded-3xl shadow-xl w-full max-w-sm">
        <h2 className="text-center text-green-700 font-bold text-xl mb-4">Sign up now</h2>
        
        <form onSubmit={(e) => { e.preventDefault(); onSignup(); }}>
          
          <div className="mb-3">
            <label className="block text-green-700 font-bold text-xs mb-1">First name *</label>
            <input type="text" placeholder="Please type your first name" className="w-full p-2 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>

          <div className="mb-3">
            <label className="block text-green-700 font-bold text-xs mb-1">Last name *</label>
            <input type="text" placeholder="Please type your last name" className="w-full p-2 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>

          <div className="mb-3">
            <label className="block text-green-700 font-bold text-xs mb-1">Email address or mobile number *</label>
            <input type="text" placeholder="Type your email or mobile number" className="w-full p-2 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>

          <div className="mb-3">
            <label className="block text-green-700 font-bold text-xs mb-1">Password *</label>
            <input type="password" placeholder="Type your password" className="w-full p-2 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>

          <div className="mb-4">
            <label className="block text-green-700 font-bold text-xs mb-1">Re-enter Password *</label>
            <input type="password" placeholder="Re-enter your password" className="w-full p-2 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>

          <label className="flex items-center text-xs text-gray-700 mb-5">
            <input type="checkbox" className="mr-2 rounded text-green-700 focus:ring-green-500" />
            Agree to the terms and conditions
          </label>

          <button 
            type="submit"
            className="w-full bg-[#6b8e6b] text-white font-bold py-2.5 rounded-full hover:bg-[#557555] transition"
          >
            Sign Up
          </button>
        </form>

        {/* Divider */}
        <div className="text-center my-4">
          <span className="text-gray-500 text-xs">or</span>
          <hr className="my-2 border-gray-300" />
          <span className="text-gray-500 text-xs">Sign up with</span>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mb-6">
          <a href = "https://accounts.google.com" target="_blank" rel="noopener noreferrer">
            <FaGoogle className="text-2xl text-yellow-1000 cursor-pointer hover:text-green-700" />
          </a>
          <a href = "https://account.apple.com/sign-in" target="_blank" rel="noopener noreferrer">
            <FaApple className="text-2xl text-gray-700 cursor-pointer hover:text-red-600" />
          </a>
          <a href = "https://www.facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebook className="text-2xl text-blue-600 cursor-pointer hover:text-blue-800" />
          </a>
        </div>

        <p className="text-center text-sm text-gray-600">
          Have an account already?{' '}
          <button onClick={() => onNavigate('login')} className="text-green-700 font-bold hover:underline">
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}

export default Signup;