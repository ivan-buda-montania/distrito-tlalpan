import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Compass, Eye, EyeOff, KeyRound, ArrowRight, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAppStore } from '@/store'
import { DEMO_PASSWORD } from '@/features/auth/store/authSlice'

const CIFRAS = [
  { valor: '26', etiqueta: 'fichas publicadas' },
  { valor: '17', etiqueta: 'pueblos y barrios' },
  { valor: '8', etiqueta: 'comunidades temáticas' },
]

export function LoginScreen() {
  const navigate = useNavigate()
  const loginWithPassword = useAppStore((s) => s.loginWithPassword)
  const loginWithGoogleMock = useAppStore((s) => s.loginWithGoogleMock)

  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [verClave, setVerClave] = useState(false)
  const [error, setError] = useState(false)
  const claveRef = useRef<HTMLInputElement>(null)

  function entrar() {
    if (loginWithPassword(clave)) {
      setError(false)
      navigate('/mapa', { replace: true })
    } else {
      setError(true)
      claveRef.current?.focus()
    }
  }

  function continuarConGoogle() {
    loginWithGoogleMock()
    toast.info('En producción esto usaría OAuth real (Google / Keycloak).')
    navigate('/mapa', { replace: true })
  }

  return (
    <div className="grid min-h-svh grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
      {/* Panel decorativo */}
      <div className="relative hidden overflow-hidden bg-brand-basalto lg:block">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(118deg, #0A1B2E 0%, #12467F 28%, #1F7AD4 50%, #F0913C 82%, #E2571F 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 90% at 18% 12%, rgba(10,27,46,.05) 0%, rgba(10,27,46,.78) 78%)',
          }}
        />

        <div className="absolute left-14 top-10 z-10 flex items-center gap-3 text-white">
          <div className="grid size-8.5 place-items-center rounded-[11px] border border-white/30 bg-white/15">
            <Compass className="size-4.5" />
          </div>
          <div className="leading-tight">
            <strong className="block text-sm font-bold">Archipiélago Creativo</strong>
            <span className="block text-xs text-white/65">Cartografía participativa</span>
          </div>
        </div>

        <div className="absolute inset-x-14 bottom-13 z-10 max-w-140 text-white">
          <p className="font-mono-label text-xs uppercase text-white/70">
            Piloto territorial · Alcaldía Tlalpan, CDMX
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight xl:text-5xl">
            Quien hace cultura en Tlalpan
            <br />
            <em className="text-brand-cempa not-italic">se pone en el mapa.</em>
          </h1>
          <p className="mt-3.5 max-w-115 text-[15px] text-white/85">
            Plataforma abierta de autorregistro y visualización del ecosistema creativo local:
            espacios, colectivos, creadores, instituciones e iniciativas — formales, híbridas y
            emergentes.
          </p>
          <div className="mt-7.5 flex gap-7.5 border-t border-white/20 pt-5.5">
            {CIFRAS.map((c) => (
              <div key={c.etiqueta}>
                <span className="font-mono-label block text-2xl font-semibold">{c.valor}</span>
                <small className="font-mono-label block text-[10px] uppercase text-white/60">
                  {c.etiqueta}
                </small>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Panel de acceso */}
      <div className="flex items-center justify-center bg-card p-6 sm:p-10">
        <div className="w-full max-w-95">
          <div className="grid size-10.5 place-items-center rounded-[13px] bg-gradient-to-br from-brand-basalto via-brand-azul to-brand-tezontle text-white">
            <Compass className="size-5.5" />
          </div>
          <h2 className="mt-3.5 text-2xl font-bold tracking-tight">Entra a la demostración</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Prototipo de evaluación con datos simulados del Distrito Tlalpan. El acceso está
            restringido mientras se valida la taxonomía con el equipo.
          </p>

          <div className="mt-6.5 flex items-center gap-2.5 rounded-xl border border-dashed border-primary/35 bg-gradient-to-r from-primary/7 to-brand-tezontle/9 px-3.5 py-2.75">
            <KeyRound className="size-4 shrink-0 text-primary" />
            <div className="flex-1 text-xs text-muted-foreground">
              Contraseña de la demo: <b className="font-mono-label text-foreground">{DEMO_PASSWORD}</b>
            </div>
            <button
              type="button"
              onClick={() => setClave(DEMO_PASSWORD)}
              className="shrink-0 whitespace-nowrap rounded-md px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/10"
            >
              Usar
            </button>
          </div>

          <div className="mt-4 space-y-1.5">
            <Label htmlFor="correoAcceso">
              Correo <span className="font-normal text-muted-foreground">— opcional en la demo</span>
            </Label>
            <Input
              id="correoAcceso"
              type="email"
              autoComplete="email"
              placeholder="nombre@archipielago.mx"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && claveRef.current?.focus()}
            />
          </div>

          <div className="mt-4 space-y-1.5">
            <Label htmlFor="claveAcceso">Contraseña</Label>
            <div className="relative">
              <Input
                id="claveAcceso"
                ref={claveRef}
                type={verClave ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Escribe la contraseña"
                value={clave}
                onChange={(e) => setClave(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && entrar()}
                className="pr-10 font-mono-label"
              />
              <button
                type="button"
                aria-label={verClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                onClick={() => setVerClave((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {verClave ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {error && (
              <p className="flex items-center gap-1.5 text-xs text-destructive">
                <AlertCircle className="size-3.5" />
                La contraseña no coincide. Usa{' '}
                <b className="font-mono-label">{DEMO_PASSWORD}</b>
              </p>
            )}
          </div>

          <Button className="mt-5 w-full" onClick={entrar}>
            Entrar al mapa <ArrowRight className="size-4" />
          </Button>

          <div className="my-4.5 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />o<span className="h-px flex-1 bg-border" />
          </div>

          <Button variant="outline" className="w-full" onClick={continuarConGoogle}>
            Continuar con Google
          </Button>

          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            Al entrar aceptas el aviso de privacidad. Los datos de contacto se tratan conforme a
            la <b>LGPDPPSO</b> y la información no sensible se publica bajo licencia{' '}
            <b>CC BY 4.0</b>.
          </p>
        </div>
      </div>
    </div>
  )
}
