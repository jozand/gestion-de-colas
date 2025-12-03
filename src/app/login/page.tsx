"use client";

import { useState } from "react";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("demo123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || "Credenciales inválidas");
        setLoading(false);
        return;
      }

      // Guardar token
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", JSON.stringify(data.usuario));

      // Redirección según rol
      switch (data.usuario.rol) {
        case "ADMIN":
          router.push("/admin");
          break;
        case "VENTANILLA":
          router.push("/ventanilla");
          break;
        case "KIOSKO":
          router.push("/kiosko");
          break;
        case "TV":
          router.push("/tv");
          break;
        default:
          router.push("/");
      }
    } catch (err) {
      setErrorMsg("Error interno");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4">
      {/* Card */}
      <div className="
        w-full max-w-md bg-white/10 backdrop-blur-xl
        rounded-2xl shadow-2xl border border-white/20 p-8
        animate-fade-slide
      ">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Iniciar Sesión
        </h1>

        {errorMsg && (
          <div className="mb-4 bg-red-500/20 text-red-300 p-3 rounded-lg text-sm">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              required
              className="
                w-full px-4 py-2 rounded-lg bg-white/20 text-white
                focus:outline-none focus:ring-2 focus:ring-teal-400
                placeholder-gray-300
              "
              placeholder="ejemplo@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">
              Contraseña
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                className="
                  w-full px-4 py-2 rounded-lg bg-white/20 text-white
                  focus:outline-none focus:ring-2 focus:ring-teal-400
                  placeholder-gray-300
                "
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="
                  absolute right-3 top-1/2 -translate-y-1/2 text-gray-300
                  hover:text-white transition
                "
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full py-2 rounded-lg
              bg-teal-500 hover:bg-teal-600
              text-white font-semibold transition
              flex items-center justify-center gap-2
              disabled:opacity-50
            "
          >
            {loading ? (
              <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
            ) : (
              <>
                <LogIn size={18} />
                Entrar
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
