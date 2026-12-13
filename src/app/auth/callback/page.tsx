"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Loader2 } from 'lucide-react';

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const handleAuthCallback = async () => {
      const { data, error } = await supabase.auth.getSession();
      
      if (error) {
        console.error('Error during auth callback:', error);
        router.push('/login?error=auth_failed');
        return;
      }

      if (data.session) {
        // Create or update user profile
        const { user } = data.session;
        if (user) {
          const { error: profileError } = await supabase
            .from('profiles')
            .upsert({
              id: user.id,
              name: user.user_metadata?.name || user.email?.split('@')[0] || 'Usuario',
              username: user.user_metadata?.username || user.email?.split('@')[0] || 'usuario',
              avatar_url: user.user_metadata?.avatar_url,
              role: 'user',
              verified: false,
              updated_at: new Date().toISOString(),
            }, {
              onConflict: 'id'
            });

          if (profileError) {
            console.error('Error creating profile:', profileError);
          }
        }
        
        router.push('/');
      } else {
        router.push('/login');
      }
    };

    handleAuthCallback();
  }, [router]);

  return (
    <div className="min-h-screen bg-[var(--bg-base)] flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-[var(--accent-green)]" />
        <h2 className="text-xl font-semibold mb-2">Autenticando...</h2>
        <p className="text-[var(--fg-muted)]">Completando tu inicio de sesión</p>
      </div>
    </div>
  );
}
