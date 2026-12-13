"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Mail, Lock, User, AtSign } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-green)] flex items-center justify-center">
            <span className="text-white font-bold text-lg">J</span>
          </div>
          <h1 className="text-2xl font-bold">Bienvenido a JourNews</h1>
          <p className="text-[var(--fg-muted)] mt-2">
            La plataforma de noticias sociales del futuro
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Iniciar Sesión</h2>
          
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                placeholder="tu@email.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)]"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Contraseña</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)]"
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-[var(--accent-green)] text-white py-2 px-4 rounded-md hover:bg-[var(--accent-emerald)] transition-colors"
            >
              Iniciar Sesión
            </button>
          </form>
          
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              ¿No tienes cuenta?{' '}
              <a href="#" className="text-[var(--accent-green)] hover:underline">
                Regístrate
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
