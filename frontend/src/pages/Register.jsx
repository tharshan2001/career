import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    education: '',
    company: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...data } = formData;
      await register(data);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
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
          <h2 className="text-2xl font-semibold text-[#1A1A1A] mb-2">Join UNI Career Connect</h2>
          <p className="text-[#666666] text-sm mb-6">Make the most of your professional life</p>
          
          {error && (
            <div className="bg-[#FEE2E2] text-[#DC2626] p-3 rounded-md mb-4 text-sm">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#666666] mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="First name Last name"
                required
                className="w-full p-3 border border-[#E0E0E0] rounded-md focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2]"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#666666] mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email or phone"
                required
                className="w-full p-3 border border-[#E0E0E0] rounded-md focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2]"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#666666] mb-1">I am a</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full p-3 border border-[#E0E0E0] rounded-md focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2] bg-white"
              >
                <option value="student">Student / Job Seeker</option>
                <option value="employee">Employer / Recruiter</option>
              </select>
            </div>
            
            {formData.role === 'student' && (
              <div>
                <label className="block text-sm font-medium text-[#666666] mb-1">University</label>
                <input
                  type="text"
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  placeholder="e.g., SLIIT, UOM"
                  className="w-full p-3 border border-[#E0E0E0] rounded-md focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2]"
                />
              </div>
            )}
            
            {formData.role === 'employee' && (
              <div>
                <label className="block text-sm font-medium text-[#666666] mb-1">Company Name</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company name"
                  className="w-full p-3 border border-[#E0E0E0] rounded-md focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2]"
                />
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-[#666666] mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="6+ characters"
                required
                className="w-full p-3 border border-[#E0E0E0] rounded-md focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2]"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#666666] mb-1">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                required
                className="w-full p-3 border border-[#E0E0E0] rounded-md focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2]"
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0A66C2] text-white py-3 rounded-full font-semibold hover:bg-[#004182] transition disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Agree & Join'}
            </button>
          </form>
          
          <p className="text-center text-[#666666] text-sm mt-6">
            Already on UNI Career Connect?{' '}
            <Link to="/login" className="text-[#0A66C2] font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
