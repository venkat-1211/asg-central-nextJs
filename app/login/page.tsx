const Login = () => {
    return (
      <div className="flex flex-col md:flex-row min-h-screen">
        {/* Left Section */}
        <div className="flex-1 bg-blue-400 flex items-center justify-center p-10">
          <div className="text-center">
            <img
              src="/login/login-image1.jpg" // Replace with your illustration image path
              alt="Secure Login"
              className="w-screen mx-auto"
            />
          </div>
        </div>
  
        {/* Right Section */}
        <div className="flex-1 flex items-center justify-center p-10">
          <div className="w-full max-w-md">
            <div className="text-center mb-6 flex items-center justify-center space-x-4">
              <img
                src="/login/login-logo.jpg" // Replace with your logo path
                alt="Central ASG Platform"
                className="w-16 h-16" // Adjust the size of the logo as needed
              />
              <div>
                <h2 className="text-xl font-semibold">CENTRAL</h2>
                <p className="text-sm text-gray-500">ASG PLATFORM</p>
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-center mb-6">Admin Portal</h2>
            <form className="space-y-4">
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-700"
                >
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Username"
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Password"
                />
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Forgot password?
                </a>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700"
              >
                Sign in
              </button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 mb-4">Or</p>
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center space-x-2 p-3 border rounded-md hover:bg-gray-50">
                  <img
                    src="/login/google.png" // Replace with your Google icon
                    alt="Google"
                    className="w-5 h-5"
                  />
                  <span>Google</span>
                </button>
                <button className="flex items-center justify-center space-x-2 p-3 border rounded-md hover:bg-gray-50">
                  <img
                    src="/login/microsoft.png" // Replace with your Microsoft icon
                    alt="Microsoft"
                    className="w-5 h-5"
                  />
                  <span>Microsoft</span>
                </button>
                <button className="flex items-center justify-center space-x-2 p-3 border rounded-md hover:bg-gray-50">
                  <img
                    src="/login/apple.jpg" // Replace with your Apple icon
                    alt="Apple"
                    className="w-5 h-5"
                  />
                  <span>Apple</span>
                </button>
                <button className="flex items-center justify-center space-x-2 p-3 border rounded-md hover:bg-gray-50">
                  <img
                    src="/login/mail.png" // Replace with your OTP icon
                    alt="OTP"
                    className="w-5 h-5"
                  />
                  <span>OTP</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default Login;
  