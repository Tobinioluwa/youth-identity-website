import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      // Check if user is admin
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user?.id)
        .single();

      if (profileError || profile?.role !== 'admin') {
        await supabase.auth.signOut();
        throw new Error('Unauthorized: Admin access only.');
      }

      toast.success('Successfully logged in!');
      navigate('/admin/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 pt-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="w-full max-w-md border-0 shadow-2xl rounded-[3rem] p-10">
          <CardHeader className="text-center pb-12">
            <div className="w-24 h-24 bg-[#204E59]/5 rounded-3xl flex items-center justify-center text-[#204E59] mx-auto mb-8 p-4">
               <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/attachments/78945f35-5d84-451e-a6ab-d03eb2edbe61/1777915762384_Official_logo.png" 
                  alt="The Nature-Nurture Initiative Logo" 
                  className="w-full h-full object-contain"
                />
            </div>
            <CardTitle className="text-4xl font-black text-[#204E59]">Admin Login</CardTitle>
            <p className="text-slate-500 mt-3 font-medium text-lg">Manage The Nature-Nurture Initiative</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-8">
              <div className="space-y-4">
                <Label htmlFor="email" className="text-[#204E59] font-black uppercase tracking-widest text-xs ml-2">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@naturenurture.org"
                  required
                  className="h-16 rounded-2xl border-gray-100 bg-slate-50 focus:bg-white px-6 text-lg"
                />
              </div>
              <div className="space-y-4">
                <Label htmlFor="password" text-xs className="text-[#204E59] font-black uppercase tracking-widest text-xs ml-2">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="h-16 rounded-2xl border-gray-100 bg-slate-50 focus:bg-white px-6 text-lg"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-16 bg-[#204E59] hover:bg-[#204E59]/90 text-white rounded-2xl text-xl font-black shadow-xl"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Login;