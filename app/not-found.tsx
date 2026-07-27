import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MapPin } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
      <div className="text-center px-4 max-w-2xl mx-auto">
        <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <MapPin className="h-12 w-12 text-white" />
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
          Ruta No Encontrada
        </h1>

        <p className="text-xl text-slate-300 mb-8">
          La ruta de aventura que buscas no existe o pudo haber sido movida.
        </p>

        <Link href="/">
          <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Volver a Todas las Rutas
          </Button>
        </Link>
      </div>
    </div>
  )
}
