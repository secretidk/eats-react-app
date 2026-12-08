function BottomNav({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: '/eats icons and images/home-icon.png' },
    { id: 'meals', label: 'Log meals', icon: '/eats icons and images/plus-icon.png' },
    { id: 'bmi', label: 'BMI tracker', icon: '/eats icons and images/bmi-icon.png' },
    { id: 'account', label: 'Account', icon: '/eats icons and images/account-icon.png' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 mx-auto w-full max-w-md bg-gray-50 border-t border-gray-300 grid grid-cols-4 py-2 shadow-[0_-4px_15px_rgba(0,0,0,0.1)] z-50 md:rounded-t-2xl">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`flex flex-col items-center justify-center p-1 ${
            activeTab === item.id ? 'bg-green-100 rounded-lg text-green-700 font-bold' : 'text-gray-500'
          }`}
        >
          <img src={item.icon} alt={item.label} className="w-7 h-7 mb-1 object-contain" />
          <span className="text-[10px]">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

export default BottomNav;