import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(email, password, role);
      if (user.role === 'student') {
        navigate('/student');
      } else {
        navigate('/employee');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F2EE] flex items-center justify-center p-4">
      <div className="w-full max-w-[400px]">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-[#0A66C2] mb-2">UNI</h1>
          <p className="text-[#666666] text-lg">Career Connect</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-8 border border-[#E0E0E0]">
          <h2 className="text-2xl font-semibold text-[#1A1A1A] mb-6">Sign in</h2>
          
          {error && (
            <div className="bg-[#FEE2E2] text-[#DC2626] p-3 rounded-md mb-4 text-sm">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#666666] mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email or phone"
                required
                className="w-full p-3 border border-[#E0E0E0] rounded-md focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2]"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#666666] mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="w-full p-3 border border-[#E0E0E0] rounded-md focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2]"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#666666] mb-1">Login as</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full p-3 border border-[#E0E0E0] rounded-md focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2] bg-white"
              >
                <option value="student">Student / Job Seeker</option>
                <option value="employee">Employer / Recruiter</option>
              </select>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0A66C2] text-white py-3 rounded-full font-semibold hover:bg-[#004182] transition disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
          
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E0E0E0]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-[#666666]">or</span>
            </div>
          </div>
          
          <p className="text-center text-[#666666]">
            New to UNI Career Connect?{' '}
            <Link to="/register" className="text-[#0A66C2] font-semibold hover:underline">
              Join now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
