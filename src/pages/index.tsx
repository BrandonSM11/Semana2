import { useRouter } from "next/router";
import { useState } from "react";
import { authenticate } from "./helpers/auth";
import { users } from "./helpers/utils";
import { UserStore } from "../utils/userStore";
import { notification } from "../utils/utils";


export default function Home() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleChangeUser = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser(e.target.value);
  };
  const handleChangePass = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPass(e.target.value);
  };

  const router = useRouter();

  const handleClick = () => {
    if (user === "" || pass === "") {
      alert("You must enter user and password");
      return;
    }
    
    const isAuthenticated = authenticate(user, pass);

    if (isAuthenticated) {
      router.push("/dashboard");
    } else {
      setPass(""); 
      setUser(""); 
      alert("User or password incorrect");
    }
  };

    const store = new UserStore();
    store.list();
    store.findByName("prueba");
    store.create({ name: "nuevo", age: 30 });
    store.update(1, { age: 35 });
    store.remove(2);

    notification("Operación exitosa", "success", 2000);
  

  const handleClickError = () => {
    notification("Ha ocurrido un error", "error", 10000);
  }

  const [loader, setLoader] = useState(false);
  const handlerClick = () => {
    setLoader(true);

    setTimeout(() => {
      setLoader(false);
    }, 3000);
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-sm">
        <h1 className="text-2xl font-semibold text-center text-gray-700 mb-6">
          Bienvenido
        </h1>

        <label className="block text-sm text-gray-600 mb-2">Enter your username:</label>
        <input
          onChange={handleChangeUser}
          type="text"
          value={user}  
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <label className="block text-sm text-gray-600 mb-2">Enter your password:</label>
        <input
          type="password"
          value={pass}  
          onChange={handleChangePass} 
          className="w-full p-3 mb-6 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <button
          onClick={handleClick}
          className="w-full py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition duration-200"
        >
          Ingresar
        </button>
      </div>
    </div>
  );
}

