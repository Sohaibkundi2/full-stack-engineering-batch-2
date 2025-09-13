// src/pages/Signup.jsx
import { useState } from "react"
import { Link } from "react-router-dom"
import Input from "../components/Input"
import Button from "../components/Button"
import { useNavigate } from "react-router-dom"
import { Client, Account, ID } from "appwrite";

export default function Signup() {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const client = new Client()
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID); // Your project ID

  const account = new Account(client);
  
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (!username || !email || !password) {
      setError("Please fill in all required fields")
      return
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters")
      return
    }

    setLoading(true)
    try {
      const result = await account.create(ID.unique(), email, password, username ? username : undefined)
      console.log(result)
      navigate("/login")
    } catch (error) {
      console.error("Signup error:", error)
      setError(error.message || "An error occurred during signup")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 rounded-xl shadow-md bg-gradient-to-br from-gray-950 via-slate-600 to-black">
      <h2 className="text-2xl font-semibold mb-4 text-center text-white">Sign Up</h2>

      {error && (
        <div className="w-full p-3 mb-4 rounded-lg bg-red-100 border border-red-300 text-red-600 text-sm text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="text"
          name="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <Input
          type="email"
          name="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          type="password"
          name="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </Button>

        <div className="text-center">
          <p className="text-sm text-gray-100">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </form>
    </div>
  )
}
