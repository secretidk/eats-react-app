import { useState } from 'react';
import { FaGoogle, FaApple, FaFacebook } from 'react-icons/fa';

function AccountInfo({ onLogout }) {
  // State to toggle between view and edit mode
  const [isEditing, setIsEditing] = useState(false);

  // State to hold the user's information
  const [userData, setUserData] = useState({
    name: 'Last Name, First Name MI.',
    email: 'user@student.apc.edu.ph',
    mobile: '+639XXXXXXXXX',
    height: '',
    weight: ''
  });

  // Temporary state for the edit form
  const [formData, setFormData] = useState(userData);

  // Function to switch to edit mode and load current data
  const handleEditClick = () => {
    setFormData(userData);
    setIsEditing(true);
  };

  // Function to save the edited data and switch back to view mode
  const handleSaveClick = (e) => {
    e.preventDefault();
    setUserData(formData);
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col items-center">
      
      {/* Curved header section */}
      <div 
        className="bg-gray-50 w-full text-center mb-2 pt-6 md:pt-2 pb-6 relative z-10 flex flex-col items-center rounded-t-3xl md:rounded-none"
        style={{ borderBottomLeftRadius: '50% 100px', borderBottomRightRadius: '50% 100px' }}
      >
        {/* Hides the text on desktop screens */}
        <h1 className="text-3xl font-black text-green-700 mb-2 md:hidden">EATs</h1>
        
        <div className="w-20 h-20 bg-green-100 border-2 border-green-700 rounded-full flex items-center justify-center">
          <img src="/eats icons and images/account-icon.png" alt="User" className="w-14 h-14 opacity-70" />
        </div>
      </div>

      {/* Main card overlapping the header */}
      <div className="bg-gray-50 w-full max-w-sm rounded-3xl shadow-xl p-6 -mt-8 relative z-20">
        <h2 className="text-xl font-bold text-center text-green-700 mb-6">Hello, User</h2>

        {/* View mode */}
        {!isEditing ? (
          <div>
            <div className="border-b border-gray-800 mb-3 pb-1">
              <span className="block font-bold text-gray-800 text-sm">Your Full Name :</span>
              <span className="block text-gray-600 text-sm pl-2">{userData.name}</span>
            </div>
            <div className="border-b border-gray-800 mb-3 pb-1">
              <span className="block font-bold text-gray-800 text-sm">Email Address :</span>
              <span className="block text-gray-600 text-sm pl-2">{userData.email}</span>
            </div>
            <div className="border-b border-gray-800 mb-3 pb-1">
              <span className="block font-bold text-gray-800 text-sm">Mobile Number :</span>
              <span className="block text-gray-600 text-sm pl-2">{userData.mobile}</span>
            </div>
            
            <div className="flex justify-between border-b border-gray-800 mb-4 pb-1">
              <div className="w-1/2">
                <span className="block font-bold text-gray-800 text-sm">Height :</span>
                <span className="block text-gray-600 text-sm pl-2">{userData.height ? `${userData.height} cm` : 'xxx cm'}</span>
              </div>
              <div className="w-1/2">
                <span className="block font-bold text-gray-800 text-sm">Weight :</span>
                <span className="block text-gray-600 text-sm pl-2">{userData.weight ? `${userData.weight} kg` : 'xx kg'}</span>
              </div>
            </div>

            <button onClick={handleEditClick} className="w-full text-center text-gray-700 underline text-sm flex items-center justify-center gap-2 mb-6 hover:text-green-700">
              Edit your info: <img src="/eats icons and images/edit-icon.png" alt="edit" className="w-4 h-4" />
            </button>

            <p className="text-center text-xs text-gray-500 mb-2">Link your account:</p>
            <div className="flex justify-center gap-6 mb-6">
                <FaGoogle className="text-xl text-gray-700 cursor-pointer hover:text-green-700" />
                <FaApple className="text-xl text-gray-700 cursor-pointer hover:text-green-700" />
                <FaFacebook className="text-xl text-blue-600 cursor-pointer hover:text-blue-800" />
            </div>

             <button 
              onClick={onLogout} 
              className="block mx-auto w-max bg-green-600 text-white font-bold px-8 py-2 rounded-full hover:bg-green-700 transition"
             >
              Log out
            </button>

          </div>
        ) : (
          /* Edit mode */
          <form onSubmit={handleSaveClick}>
            <div className="mb-3">
              <label className="block font-bold text-gray-800 text-sm mb-1">Edit Your Full Name <span className="text-red-500">*</span> :</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-green-600 text-white placeholder-green-200 rounded-full px-4 py-2 text-sm focus:outline-none"
              />
            </div>

            <div className="mb-3">
              <label className="block font-bold text-gray-800 text-sm mb-1">Edit Email Address <span className="text-red-500">*</span> :</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-green-600 text-white placeholder-green-200 rounded-full px-4 py-2 text-sm focus:outline-none"
              />
            </div>

            <div className="mb-3">
              <label className="block font-bold text-gray-800 text-sm mb-1">Edit your mobile number <span className="text-red-500">*</span> :</label>
              <input 
                type="text" 
                value={formData.mobile}
                onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                className="w-full bg-green-600 text-white placeholder-green-200 rounded-full px-4 py-2 text-sm focus:outline-none"
              />
            </div>

            <div className="flex gap-4 mb-6">
              <div className="w-1/2">
                <label className="block font-bold text-gray-800 text-xs mb-1">update your height <span className="text-red-500">*</span> :</label>
                <input 
                  type="number" 
                  value={formData.height}
                  onChange={(e) => setFormData({...formData, height: e.target.value})}
                  className="w-full bg-green-600 text-white placeholder-green-200 rounded-full px-3 py-1 text-sm focus:outline-none"
                  placeholder="cm"
                />
              </div>
              <div className="w-1/2">
                <label className="block font-bold text-gray-800 text-xs mb-1">update your weight <span className="text-red-500">*</span> :</label>
                <input 
                  type="number" 
                  value={formData.weight}
                  onChange={(e) => setFormData({...formData, weight: e.target.value})}
                  className="w-full bg-green-600 text-white placeholder-green-200 rounded-full px-3 py-1 text-sm focus:outline-none"
                  placeholder="kg"
                />
              </div>
            </div>

            <button type="submit" className="w-full text-center text-gray-700 underline text-sm flex items-center justify-center gap-2 hover:text-green-700">
              Done editing info <img src="/eats icons and images/edit-icon.png" alt="edit" className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default AccountInfo;