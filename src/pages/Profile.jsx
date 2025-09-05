import { useAuth } from '../context/AuthContext.jsx'

export default function Profile() {
  const { user } = useAuth()
  return (
    <section className="container mx-auto container-max px-4 py-8">
      <h1 className="text-2xl font-bold mb-4 text-palette-dark">Your Profile</h1>
      <div className="bg-white rounded-2xl shadow-lg border border-palette-lavender p-6">
        <p className="text-palette-dark"><span className="font-semibold">Name:</span> {user?.displayName || '-'}</p>
        <p className="text-palette-dark"><span className="font-semibold">Email:</span> {user?.email}</p>
        <p className="text-sm text-palette-teal mt-2">Past orders screen not available in this starter.</p>
      </div>
    </section>
  )
}