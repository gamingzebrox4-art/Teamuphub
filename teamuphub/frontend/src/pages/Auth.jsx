import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../components/ui/Button.jsx';
import GlassCard from '../components/GlassCard.jsx';
import { requestOtp, verifyOtp, login } from '../store/slices/authSlice.js';
import { Navigate } from 'react-router-dom';

export default function Auth() {
  const dispatch = useDispatch();
  const { isAuthenticated, loading } = useSelector((s) => s.auth);
  const [email, setEmail] = useState('alice@example.com');
  const [otpRequested, setOtpRequested] = useState(false);
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('password');

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const onRequestOtp = async () => {
    const res = await dispatch(requestOtp({ email }));
    if (res.meta.requestStatus === 'fulfilled') setOtpRequested(true);
  };

  const onVerify = () => {
    dispatch(verifyOtp({ email, otp, password }));
  };

  const onLogin = () => {
    dispatch(login({ email, password }));
  };

  return (
    <div className="max-w-xl mx-auto">
      <GlassCard>
        <h2 className="text-2xl font-bold">Welcome to TeamUpHub</h2>
        <p className="text-muted-foreground mt-1">Login via OTP or password.</p>
        <div className="mt-6 space-y-3">
          <input className="w-full rounded-xl bg-muted/30 px-4 py-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {!otpRequested ? (
            <Button onClick={onRequestOtp} disabled={loading} className="w-full">Request OTP</Button>
          ) : (
            <div className="space-y-3">
              <input className="w-full rounded-xl bg-muted/30 px-4 py-3" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
              <input className="w-full rounded-xl bg-muted/30 px-4 py-3" placeholder="Set Password (optional)" value={password} onChange={(e) => setPassword(e.target.value)} />
              <Button onClick={onVerify} disabled={loading} className="w-full">Verify OTP</Button>
            </div>
          )}
          <div className="text-center text-sm text-muted-foreground">— or —</div>
          <input className="w-full rounded-xl bg-muted/30 px-4 py-3" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button onClick={onLogin} disabled={loading} className="w-full">Login with Password</Button>
        </div>
      </GlassCard>
    </div>
  );
}