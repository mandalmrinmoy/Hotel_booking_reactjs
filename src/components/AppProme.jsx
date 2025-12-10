const AppPromo = () => {
  return (
    <div className="max-w-7xl mx-auto mt-20">
      <div className="grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl overflow-hidden shadow">
        
        {/* Left Image */}
        <img 
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWx8ZW58MHx8MHx8fDA%3D" 
          alt="app promo" 
          className="w-110 object-cover"
        />

        {/* Right Content */}
        <div className="p-10 flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-[#102544] font-playfair mb-4">
            Go further with the Expedia app
          </h1>

          <p className="text-gray-600 text-[16px] leading-relaxed mb-6 w-[90%]">
            Save on select hotels and earn double points when you book on the app. 
            Our app deals help you to save on trips so you can travel more and 
            manage it all on the go.
          </p>
        </div>

      </div>
    </div>
  );
};

export default AppPromo;
