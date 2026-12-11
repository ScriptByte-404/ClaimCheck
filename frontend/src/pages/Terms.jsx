import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-green-600">ClaimCheck</h1>
            <div className="space-x-4">
              <Link to="/login" className="text-gray-600 hover:text-green-600">Login</Link>
              <Link to="/privacy" className="text-gray-600 hover:text-green-600">Privacy</Link>
              <Link to="/dashboard" className="text-gray-600 hover:text-green-600">Dashboard</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms and Conditions</h1>

        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <p className="text-gray-600 mb-6">
            Last updated: December 2026
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Welcome to ClaimCheck</h2>
          <p className="text-gray-700 mb-6">
            These Terms and Conditions ("Terms") govern your use of the ClaimCheck platform
            ("Platform"), operated by ClaimCheck Ltd. ("we," "us," or "our"). By accessing or
            using our Platform, you agree to be bound by these Terms.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Services</h2>
          <p className="text-gray-700 mb-6">
            ClaimCheck provides a secure crop claims management platform that enables farmers
            and insurance providers to submit, verify, and track agricultural insurance claims
            efficiently through our blockchain-powered verification system.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. User Accounts</h2>
          <p className="text-gray-700 mb-6">
            To access certain features of the Platform, you must register for an account.
            You agree to provide accurate, current, and complete information during registration
            and to update such information as necessary. You are responsible for maintaining
            the confidentiality of your account credentials and for all activities that occur
            under your account.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. User Roles</h2>
          <p className="text-gray-700 mb-6">
            ClaimCheck supports three user roles:
          </p>
          <ul className="list-disc list-inside text-gray-700 mb-6">
            <li className="mb-2"><strong>Consumer:</strong> End users who submit crop damage claims.</li>
            <li className="mb-2"><strong>Farmer:</strong> Agricultural professionals who manage claims.</li>
            <li className="mb-2"><strong>Admin:</strong> Platform administrators with full access.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Security</h2>
          <p className="text-gray-700 mb-6">
            We implement industry-standard security measures including JWT-based authentication,
            secure password hashing with bcryptjs, and httpOnly cookies for session management.
            Your data is protected through encryption and secure storage practices.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Intellectual Property</h2>
          <p className="text-gray-700 mb-6">
            All content, features, and functionality on the Platform, including but not limited
            to text, graphics, logos, images, and software, are owned by or licensed to ClaimCheck.
            The Platform is protected by copyright, trademark, and other intellectual property laws.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Dispute Resolution</h2>
          <p className="text-gray-700 mb-6">
            Any disputes arising from or relating to these Terms or the Platform shall be resolved
            through binding arbitration in accordance with the rules of the relevant industry body.
            Nothing in these Terms shall prevent either party from seeking injunctive relief in a
            court of competent jurisdiction.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Limitation of Liability</h2>
          <p className="text-gray-700 mb-6">
            To the maximum extent permitted by law, ClaimCheck shall not be liable for any indirect,
            incidental, special, consequential, or punitive damages, or any loss of profits or
            revenues, whether incurred directly or indirectly.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Governing Law</h2>
          <p className="text-gray-700 mb-6">
            These Terms are governed by and construed in accordance with the laws of the jurisdiction
            in which ClaimCheck operates, without regard to its conflict of law provisions.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Changes to Terms</h2>
          <p className="text-gray-700 mb-6">
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time.
            We will provide notice of new terms by posting them on the Platform and updating the
            "Last Updated" date at the top of this page.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Contact Us</h2>
          <p className="text-gray-700 mb-6">
            If you have any questions about these Terms, please contact us at: support@claimcheck.com
          </p>
        </div>

        <div className="text-center">
          <Link
            to="/dashboard"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition"
          >
            Go to Dashboard
          </Link>
        </div>
      </main>
    </div>
  )
}