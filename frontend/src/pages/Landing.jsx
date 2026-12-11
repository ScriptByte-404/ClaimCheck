import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-green-600">ClaimCheck</h1>
            <div className="space-x-4">
              <Link to="/login" className="text-gray-600 hover:text-green-600">Login</Link>
              <Link to="/register" className="text-gray-600 hover:text-green-600">Register</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-6">
          Secure Crop Claims Management
        </h2>
        <p className="text-xl text-gray-600 mb-10">
          Streamline your agricultural insurance claims with our secure, blockchain-powered platform.
          Track, verify, and manage crop damage claims efficiently.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">Fast Processing</h3>
            <p className="text-gray-500">Get your claims processed quickly with our automated verification system.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">Secure Storage</h3>
            <p className="text-gray-500">Your data is protected with industry-standard encryption and JWT authentication.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">Transparent Tracking</h3>
            <p className="text-gray-500">Track your claim status in real-time from submission to resolution.</p>
          </div>
        </div>
        <Link to="/register" className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition">
          Get Started
        </Link>
      </main>
    </div>
  )
}