# 🚀 Configuración Completa de JourNews

## 📋 **PASOS PARA CONFIGURAR LA APLICACIÓN**

### **1. Crear cuenta en Supabase**

1. Ve a [supabase.com](https://supabase.com)
2. Crea una cuenta gratuita
3. Crea un nuevo proyecto
4. Anota tu **URL** y **API Key** (anon/public)

### **2. Configurar Base de Datos**

1. Ve a tu proyecto de Supabase
2. Ve a **SQL Editor**
3. Copia y pega el contenido de `supabase-schema.sql`
4. Ejecuta el script

### **3. Configurar Autenticación**

1. Ve a **Authentication > Settings**
2. En **Site URL** pon: `http://localhost:3001`
3. En **Redirect URLs** añade: `http://localhost:3001/auth/callback`
4. Ve a **Providers** y habilita **Google** (opcional)

### **4. Configurar Variables de Entorno**

Crea un archivo `.env.local` en la raíz del proyecto:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key_de_supabase

# Optional: Analytics (PostHog)
NEXT_PUBLIC_POSTHOG_KEY=tu_posthog_key
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com

# Optional: Error Tracking (Sentry)
NEXT_PUBLIC_SENTRY_DSN=tu_sentry_dsn
```

### **5. Configurar Storage (Opcional)**

1. Ve a **Storage** en Supabase
2. Crea un bucket llamado `media`
3. Configura las políticas de acceso

### **6. Ejecutar la Aplicación**

```bash
npm run dev
```

La app estará disponible en `http://localhost:3001`

## 🔧 **FUNCIONALIDADES IMPLEMENTADAS**

### ✅ **Autenticación Completa**
- Registro con email/password
- Login con Google OAuth
- Middleware de protección de rutas
- Contexto de autenticación global

### ✅ **Base de Datos**
- Tablas: profiles, pieces, reactions, comments
- Row Level Security (RLS)
- Políticas de acceso
- Triggers automáticos

### ✅ **Frontend**
- Página de login/registro
- Protección de rutas
- Interfaz responsive
- Componentes reutilizables

## 🎯 **PRÓXIMOS PASOS**

### **1. Migrar Datos Mock a Supabase**
```bash
# Ejecutar script para insertar datos de prueba
npm run seed
```

### **2. Implementar Funcionalidades Restantes**
- [ ] Subida de archivos (videos, imágenes, audio)
- [ ] Sistema de comentarios
- [ ] Sistema de reacciones
- [ ] Búsqueda y filtros
- [ ] Notificaciones en tiempo real

### **3. Configurar Analytics**
- [ ] PostHog para analytics
- [ ] Sentry para error tracking
- [ ] Métricas de rendimiento

## 🛠️ **COMANDOS ÚTILES**

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Ejecutar en producción
npm start

# Linting
npm run lint

# Type checking
npm run type-check
```

## 📱 **ESTRUCTURA DE LA APLICACIÓN**

```
src/
├── app/                    # App Router (Next.js 14)
│   ├── login/             # Página de autenticación
│   ├── auth/              # Callbacks de OAuth
│   └── layout.tsx         # Layout principal
├── components/            # Componentes React
│   ├── ui/               # Componentes base (shadcn/ui)
│   ├── Sidebar.tsx       # Navegación lateral
│   ├── TikTokStyleFeed.tsx # Feed principal
│   └── ...
├── contexts/             # Contextos de React
│   └── AuthContext.tsx   # Contexto de autenticación
├── lib/                  # Utilidades y configuración
│   ├── supabase.ts       # Cliente de Supabase
│   ├── db.ts            # Datos mock (temporal)
│   └── types.ts         # Tipos TypeScript
└── middleware.ts         # Middleware de autenticación
```

## 🔐 **SEGURIDAD**

- ✅ Row Level Security (RLS) habilitado
- ✅ Políticas de acceso configuradas
- ✅ Middleware de autenticación
- ✅ Validación de datos
- ✅ Protección CSRF

## 🚀 **DESPLIEGUE**

### **Vercel (Recomendado)**
1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno
3. Deploy automático

### **Netlify**
1. Conecta tu repositorio
2. Configura build settings
3. Añade variables de entorno

## 📞 **SOPORTE**

Si tienes problemas:
1. Verifica las variables de entorno
2. Revisa la consola del navegador
3. Verifica los logs de Supabase
4. Asegúrate de que el schema SQL se ejecutó correctamente

---

**¡Tu aplicación JourNews está lista para funcionar con usuarios reales!** 🎉
