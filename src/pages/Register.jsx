import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import useAuthStore from '../store/authStore'
import { isValidEmail } from '../utils'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  
  const [errors, setErrors] = useState({})
  const [globalError, setGlobalError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  
  const navigate = useNavigate()
  const { setUser } = useAuthStore()

  const validateForm = () => {
    const newErrors = {}
    if (!name.trim()) newErrors.name = 'Nama harus diisi.'
    if (!isValidEmail(email)) newErrors.email = 'Email tidak valid.'
    if (password.length < 8) newErrors.password = 'Sandi minimal 8 karakter.'
    if (password !== passwordConfirmation) newErrors.passwordConfirmation = 'Konfirmasi sandi tidak cocok.'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setGlobalError('')
    
    if (!validateForm()) return

    setIsLoading(true)

    try {
      // 1. Get CSRF Cookie First
      await authService.getCsrfCookie()

      // 2. Post Registration Data
      const response = await authService.register({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation
      })

      // 3. Note: The backend returns 201 Created on registration BUT doesn't automatically log them in
      // based on standard Laravel Fortify/Breeze patterns unless specifically coded.
      // However, our backend AuthController actually does login the user upon registration!
      // (Auth::login($user) from earlier sprint). 
      // Thus, we can save user data and redirect to Home just like Login.

      if (response.data && response.data.data) {
        setUser(response.data.data)
        navigate('/', { replace: true })
      }

    } catch (err) {
      console.error('Registration error:', err)
      if (err.response?.status === 422) {
        // Validation errors from Laravel
        const serverErrors = err.response.data.errors
        const parsedErrors = {}
        if (serverErrors.name) parsedErrors.name = serverErrors.name[0]
        if (serverErrors.email) parsedErrors.email = serverErrors.email[0]
        if (serverErrors.password) parsedErrors.password = serverErrors.password[0]
        setErrors(parsedErrors)
      } else {
        setGlobalError('Gagal mendaftar. Silakan coba lagi nanti.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#141414] px-4 pt-16 pb-8">
       {/* Background Image */}
       <div className="absolute inset-0 z-0 hidden md:block opacity-50">
        <img 
          src="https://assets.nflxext.com/ffe/siteui/vlv3/93da5c27-be66-427c-8b72-5cb39d275279/94eb5ad7-10d8-4cca-bf45-ac52e0a052c0/ID-en-20240226-popsignuptwoweeks-perspective_alpha_website_large.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Register Box */}
      <div className="relative z-10 w-full max-w-md bg-black/80 md:p-16 p-8 rounded-md mt-10">
        <h1 className="text-3xl font-bold text-white mb-8">Daftar</h1>
        
        {globalError && (
          <div className="bg-[#e87c03] text-white p-3 rounded mb-4 text-sm">
            {globalError}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <input
              type="text"
              value={name}
              onChange={(e) => {setName(e.target.value); setErrors({...errors, name: ''})}}
              placeholder="Nama Lengkap"
              className={`w-full bg-[#333] text-white rounded p-4 focus:outline-none focus:bg-[#454545] transition-colors ${errors.name ? 'border-b-2 border-[#e87c03]' : ''}`}
            />
            {errors.name && <p className="text-[#e87c03] text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => {setEmail(e.target.value); setErrors({...errors, email: ''})}}
              placeholder="Email"
              className={`w-full bg-[#333] text-white rounded p-4 focus:outline-none focus:bg-[#454545] transition-colors ${errors.email ? 'border-b-2 border-[#e87c03]' : ''}`}
            />
            {errors.email && <p className="text-[#e87c03] text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => {setPassword(e.target.value); setErrors({...errors, password: ''})}}
              placeholder="Sandi (min 8 karakter)"
              className={`w-full bg-[#333] text-white rounded p-4 focus:outline-none focus:bg-[#454545] transition-colors ${errors.password ? 'border-b-2 border-[#e87c03]' : ''}`}
            />
            {errors.password && <p className="text-[#e87c03] text-xs mt-1">{errors.password}</p>}
          </div>

          <div>
            <input
              type="password"
              value={passwordConfirmation}
              onChange={(e) => {setPasswordConfirmation(e.target.value); setErrors({...errors, passwordConfirmation: ''})}}
              placeholder="Konfirmasi Sandi"
              className={`w-full bg-[#333] text-white rounded p-4 focus:outline-none focus:bg-[#454545] transition-colors ${errors.passwordConfirmation ? 'border-b-2 border-[#e87c03]' : ''}`}
            />
            {errors.passwordConfirmation && <p className="text-[#e87c03] text-xs mt-1">{errors.passwordConfirmation}</p>}
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#E50914] text-white font-bold rounded py-3 mt-4 hover:bg-[#f40612] transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Memproses...' : 'Daftar'}
          </button>
        </form>

        <div className="mt-10 text-gray-400">
          Sudah punya akun?{' '}
          <Link text-white to="/login" className="text-white hover:underline">
            Masuk sekarang.
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Register
