import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { Plus, Trash2, LogOut, Loader2, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

interface Update {
  id: string;
  title: string;
  content: string;
  image_url?: string;
  created_at: string;
  published: boolean;
}

const Dashboard = () => {
  const [updates, setUpdates] = useState<Update[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [newUpdate, setNewUpdate] = useState({ title: '', content: '', image_url: '' });
  const navigate = useNavigate();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate('/admin/login');
        return;
      }

      // Verify admin role
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

      if (profileError || profile?.role !== 'admin') {
        setIsAuthorized(false);
        toast.error('Unauthorized: Admin access required');
        // Optional: sign out if not admin
        // await supabase.auth.signOut();
        // navigate('/admin/login');
        return;
      }

      setIsAuthorized(true);
      fetchUpdates();
    } catch (error) {
      console.error('Auth check error:', error);
      navigate('/admin/login');
    }
  };

  const fetchUpdates = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('updates')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUpdates(data || []);
    } catch (error: any) {
      console.error('Fetch updates error:', error);
      toast.error(`Error fetching updates: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUpdate.title || !newUpdate.content) {
      toast.error('Title and content are required');
      return;
    }

    setSubmitting(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { error } = await supabase
        .from('updates')
        .insert([{
          title: newUpdate.title,
          content: newUpdate.content,
          image_url: newUpdate.image_url || null,
          author_id: user?.id,
          published: true
        }]);

      if (error) throw error;

      toast.success('Update posted successfully!');
      setNewUpdate({ title: '', content: '', image_url: '' });
      setShowForm(false);
      fetchUpdates();
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this update?')) return;

    try {
      const { error } = await supabase
        .from('updates')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Update deleted');
      fetchUpdates();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const safeFormatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'No date';
      return format(date, 'MMMM dd, yyyy');
    } catch (e) {
      return 'No date';
    }
  };

  if (isAuthorized === false) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <Card className="w-full max-w-md border-0 shadow-2xl rounded-[3rem] p-12 text-center">
          <AlertCircle className="w-20 h-20 text-red-500 mx-auto mb-8" />
          <h2 className="text-4xl font-black text-[#204E59] mb-4">Access Denied</h2>
          <p className="text-slate-500 text-lg mb-10 font-medium">You do not have the required permissions to access this dashboard.</p>
          <Button onClick={() => navigate('/')} className="w-full h-16 bg-[#204E59] rounded-2xl text-xl font-black">
            Return to Homepage
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-8">
          <div>
            <h1 className="text-5xl font-black text-[#204E59] mb-4">Admin Dashboard</h1>
            <p className="text-xl text-slate-500 font-medium tracking-tight">Manage news and activities for the initiative.</p>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              onClick={() => setShowForm(!showForm)} 
              className="bg-[#76A552] hover:bg-[#76A552]/90 text-white rounded-2xl h-16 px-8 text-lg font-black shadow-lg"
            >
              {showForm ? 'Cancel' : (
                <>
                  <Plus className="mr-2" size={24} /> New Update
                </>
              )}
            </Button>
            <Button 
              variant="outline" 
              onClick={handleLogout}
              className="border-2 border-red-100 text-red-600 hover:bg-red-50 rounded-2xl h-16 px-8 text-lg font-black"
            >
              <LogOut className="mr-2" size={24} /> Logout
            </Button>
          </div>
        </div>

        {showForm && (
          <Card className="border-0 shadow-2xl rounded-[3rem] mb-16 overflow-hidden">
            <div className="bg-[#204E59] p-8 text-white">
              <h2 className="text-3xl font-black">Create New Update</h2>
            </div>
            <CardContent className="p-12">
              <form onSubmit={handleCreateUpdate} className="space-y-8">
                <div className="space-y-4">
                  <Label className="text-xs font-black uppercase tracking-widest text-[#204E59] ml-2">Update Title</Label>
                  <Input 
                    placeholder="E.g., Launching Our New Mentorship Program"
                    value={newUpdate.title}
                    onChange={e => setNewUpdate({...newUpdate, title: e.target.value})}
                    required
                    className="h-16 rounded-2xl border-gray-100 bg-slate-50 focus:bg-white px-6 text-lg"
                  />
                </div>
                <div className="space-y-4">
                  <Label className="text-xs font-black uppercase tracking-widest text-[#204E59] ml-2">Content</Label>
                  <Textarea 
                    placeholder="Share the details of the update..."
                    value={newUpdate.content}
                    onChange={e => setNewUpdate({...newUpdate, content: e.target.value})}
                    required
                    className="min-h-[200px] rounded-[2rem] border-gray-100 bg-slate-50 focus:bg-white px-6 py-4 text-lg"
                  />
                </div>
                <div className="space-y-4">
                  <Label className="text-xs font-black uppercase tracking-widest text-[#204E59] ml-2">Image URL (Optional)</Label>
                  <Input 
                    placeholder="https://images.unsplash.com/..."
                    value={newUpdate.image_url}
                    onChange={e => setNewUpdate({...newUpdate, image_url: e.target.value})}
                    className="h-16 rounded-2xl border-gray-100 bg-slate-50 focus:bg-white px-6 text-lg"
                  />
                </div>
                <Button 
                  disabled={submitting}
                  className="w-full h-16 bg-[#204E59] hover:bg-[#204E59]/90 text-white rounded-2xl text-xl font-black"
                >
                  {submitting ? <Loader2 className="animate-spin" /> : 'Post Update'}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-8">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 text-slate-400">
              <Loader2 className="animate-spin mb-4" size={48} />
              <p className="text-2xl font-black">Loading updates...</p>
            </div>
          ) : updates.length === 0 ? (
            <div className="bg-white p-32 rounded-[4rem] text-center shadow-sm border border-slate-100">
              <p className="text-3xl font-black text-slate-300">No updates found.</p>
              <Button onClick={fetchUpdates} variant="ghost" className="mt-8 text-[#204E59] font-black">
                Refresh List
              </Button>
            </div>
          ) : (
            updates.map((update) => (
              <div key={update.id} className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-xl border border-slate-50 flex flex-col md:flex-row gap-12 group hover:shadow-2xl transition-all">
                <div className="w-full md:w-64 h-48 rounded-[2rem] overflow-hidden bg-slate-100 shrink-0 relative">
                  {update.image_url ? (
                    <img src={update.image_url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                      <ImageIcon size={48} />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-black uppercase tracking-widest text-[#76A552]">
                      {safeFormatDate(update.created_at)}
                    </span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleDelete(update.id)}
                      className="text-red-300 hover:text-red-600 hover:bg-red-50 rounded-xl"
                    >
                      <Trash2 size={24} />
                    </Button>
                  </div>
                  <h3 className="text-3xl font-black text-[#204E59] mb-6">{update.title}</h3>
                  <p className="text-xl text-slate-600 line-clamp-2 mb-0 leading-relaxed">{update.content}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;