import React, { useState } from 'react';
import { X, Lock, Mail, Shield, ShieldCheck, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const success = await login(email, password);
      if (success) {
        onClose();
        setEmail('');
        setPassword('');
      } else {
        setError('Authentication failed. Please verify credentials.');
      }
    } catch (err: any) {
      setError(err.message || 'Invalid email or password credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in no-print">
      <div className="bg-white border border-slate-200 w-full max-w-md rounded-xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-forest text-parchment p-4 border-b border-brass/40 flex justify-between items-center">
          <div className="flex items-center space-x-2 font-serif font-bold text-sm">
            <Shield className="w-5 h-5 text-brass-light" />
            <span>CADET & ANO PORTAL LOGIN</span>
          </div>
          <button onClick={onClose} className="text-parchment/70 hover:text-white p-1 rounded hover:bg-forest-light min-h-[44px] min-w-[44px] flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs bg-parchment">
          <div className="text-center space-y-1">
            <h3 className="text-base font-bold text-forest font-serif">Sign in to 16 Raj BN NCC Portal</h3>
            <p className="text-forest/70 text-[11px] font-sans">Enter authorized unit email and password credentials.</p>
          </div>

          {error && (
            <div className="bg-burgundy/10 border border-burgundy/30 p-3 rounded text-burgundy text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-burgundy flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5 font-sans">
            <label className="block text-forest font-bold">Institutional Email Address:</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-forest/40 absolute left-3 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. ano@16rajncc.inst or cadet001@16rajncc.inst"
                className="w-full bg-ivory border border-brass/40 rounded pl-9 pr-3 py-2.5 text-forest placeholder-forest/40 focus:outline-none focus:border-brass text-xs font-medium min-h-[44px]"
              />
            </div>
          </div>

          <div className="space-y-1.5 font-sans">
            <label className="block text-forest font-bold">Account Password:</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-forest/40 absolute left-3 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-ivory border border-brass/40 rounded pl-9 pr-3 py-2.5 text-forest placeholder-forest/40 focus:outline-none focus:border-brass text-xs font-medium min-h-[44px]"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-brass hover:bg-brass-dark text-forest font-serif font-bold text-xs uppercase tracking-wider rounded shadow flex items-center justify-center space-x-1.5 disabled:opacity-50 min-h-[48px]"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isLoading ? 'Verifying Credentials...' : 'Authenticate Account'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
