import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="text-2xl font-bold text-green-600">ClaimCheck</Link>
            <div className="space-x-4">
              <Link to="/login" className="text-gray-600 hover:text-green-600">Login</Link>
              <Link to="/terms" className="text-gray-600 hover:text-green-600">Terms</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>

        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <p className="text-gray-600 mb-6">Last updated: December 2026</p>
          <p className="text-gray-700 mb-6">
            This policy describes how the current ClaimCheck application handles information.
            It is a project policy draft and should be reviewed by the service operator before
            production use.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Information in your account</h2>
          <p className="text-gray-700 mb-6">
            When you register, ClaimCheck receives your name, email address, password, and account
            role. Passwords are hashed by the server before they are stored; the original password
            is not stored as plain text.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">How information is used</h2>
          <p className="text-gray-700 mb-6">
            Account information is used to create your account, authenticate you, and associate
            your activity with your account. If you submit a claim, its crop, description, amount,
            status, and date are associated with your user account.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Storage and sign-in cookies</h2>
          <p className="text-gray-700 mb-6">
            Account records are stored in the application database. The server uses an
            HTTP-only authentication cookie to keep you signed in; it is configured to expire
            after 24 hours. Claim records in the current backend are held in memory and may be
            lost when that server restarts.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Price data and alerts</h2>
          <p className="text-gray-700 mb-6">
            The current dashboard displays sample price values in the frontend. The price-alert
            form currently keeps its value in the page only; it does not create a server-side
            alert or send that target price to the backend.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Third-party services</h2>
          <p className="text-gray-700 mb-6">
            The interface requests font files from Google Fonts. Your browser may share basic
            connection information with Google when fetching those files. Price-data attribution
            is shown in the app.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your choices</h2>
          <p className="text-gray-700 mb-6">
            You can log out to clear your sign-in cookie. For questions about your account or
            requests concerning your information, contact the operator of the ClaimCheck service.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Policy updates</h2>
          <p className="text-gray-700">
            This policy may need to change as ClaimCheck adds features or changes how it stores
            information. Updates should be published on this page with a revised date.
          </p>
        </div>

        <div className="text-center">
          <Link
            to="/register"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition"
          >
            Create an account
          </Link>
        </div>
      </main>
    </div>
  )
}
