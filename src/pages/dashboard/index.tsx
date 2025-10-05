import { useRouter } from "next/router";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/"); // vuelve al login
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-gray-100">
      <h1 className="text-4xl font-bold mb-4 text-green-400">
        Bienvenido al Dashboard
      </h1>
      <p className="text-lg mb-8">
        Has iniciado sesión correctamente
      </p>
      <button
        onClick={handleLogout}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
      >
        Logout
      </button>
    </div>
  );
}
