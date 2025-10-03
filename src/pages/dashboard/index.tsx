import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import {useRouter} from "next/router"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Dashboard() {

  const router = useRouter();

  const handleClick = () => {
    router.push("/dashboard")
  }

  const handleChangeUser = () => {

  }
  return (
    <div>
      <h1>Dashboard</h1>
      <p>You are logged in</p>
        <button onClick={handleClick}>Ingresar</button>
    </div>
  );
}
