import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { UserStore } from "../utils/userStore";
import { notification } from "../utils/utils";
import { authenticate } from "./helpers/auth";

export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (!username || !password) {
      notification("Por favor ingresa usuario y contraseña", "error", 2000);
      return;
    }

    const isAuthenticated = authenticate(username, password);

    if (isAuthenticated) {
      notification("¡Bienvenido!", "success", 2000);
      router.push("/dashboard");
    } else {
      setUsername("");
      setPassword("");
      notification("Usuario o contraseña incorrectos", "error", 2000);
    }
  };

  useEffect(() => {
    const store = new UserStore();
    store.list();
    store.findByName("testUser");
    store.create({ id: 4, name: "nuevoUsuario", age: 28 });
    store.update(1, { age: 35 });
    store.remove(2);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      <div className="w-full max-w-md bg-gray-900/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-700 p-8">
        <h1 className="text-3xl font-extrabold text-center text-green-400 mb-6 tracking-wide">
          Login
        </h1>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Usuario
            </label>
            <input
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              value={username}
              placeholder="username"
              className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password"
              className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:outline-none"
            />
          </div>

          <button
            onClick={handleLogin}
            className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg shadow-lg hover:bg-green-700 hover:shadow-xl transition-all"
          >
            Login
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            ¿Nuevo aquí?{" "}
            <a
              href="#"
              className="text-green-500 font-semibold hover:underline"
            >
              Crear cuenta
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
