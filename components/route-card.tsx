import Image from "next/image"
import Link from "next/link"
import type { Route } from "@/data/routes"

interface RouteCardProps {
  route: Route
}

export function RouteCard({ route }: RouteCardProps) {
  return (
    <Link href={`/${route.slug}`} className="group block">
      <div className="bg-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-105 hover:-translate-y-2">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={route.coverImage || "/placeholder.svg"}
            alt={`${route.name} - Ruta de aventura en Colombia`}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Route name overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white font-bold text-lg md:text-xl leading-tight drop-shadow-lg">{route.name}</h3>
            <div className="flex items-center mt-2 space-x-4 text-sm text-white/80">
              <span className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">{route.difficulty}</span>
              <span className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">${route.price}</span>
            </div>
          </div>

          {/* Hover effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-green-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>
    </Link>
  )
}
