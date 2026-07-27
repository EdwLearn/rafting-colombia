"use client"

import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Clock,
  Users,
  TrendingUp,
  MessageCircle,
  ArrowLeft,
  Globe,
  Shield,
  Camera,
  Heart,
  Phone,
  Mail,
  Instagram,
  Facebook,
} from "lucide-react"
import { getRouteBySlug } from "@/data/routes"

interface RoutePageProps {
  params: {
    slug: string
  }
}

export default function RouteClientPage({ params }: RoutePageProps) {
  const route = getRouteBySlug(params.slug)

  if (!route) {
    notFound()
  }

  const openWhatsApp = () => {
    const message = encodeURIComponent(route.whatsappMessageTemplate)
    window.open(`https://wa.me/${route.whatsappPhone}?text=${message}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Floating WhatsApp Button */}
      <button
        onClick={openWhatsApp}
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Back to Home Button */}
      <div className="fixed top-6 left-6 z-50">
        <Link href="/">
          <Button
            variant="outline"
            className="bg-black/50 backdrop-blur-sm border-white/20 text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver a Rutas
          </Button>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={route.heroImage || "/placeholder.svg"}
            alt={`${route.name} hero image`}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/50" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-white to-green-400 bg-clip-text text-transparent drop-shadow-2xl">
            {route.name}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 drop-shadow-lg max-w-2xl mx-auto">
            {route.shortDescription}
          </p>
          <Button
            onClick={openWhatsApp}
            className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Reservar Esta Aventura
          </Button>
        </div>
      </section>

      {/* Quick Facts Section */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Datos Rápidos
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            <Card className="bg-gradient-to-br from-slate-700 to-slate-600 border-slate-500 text-center">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-green-400 mb-2">${route.price}</div>
                <div className="text-sm text-slate-300">Precio</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-slate-700 to-slate-600 border-slate-500 text-center">
              <CardContent className="p-6">
                <MapPin className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                <div className="text-lg font-bold text-white mb-1">{route.distance}</div>
                <div className="text-sm text-slate-300">Distancia</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-slate-700 to-slate-600 border-slate-500 text-center">
              <CardContent className="p-6">
                <TrendingUp className="h-6 w-6 text-orange-400 mx-auto mb-2" />
                <div className="text-lg font-bold text-white mb-1">{route.difficulty}</div>
                <div className="text-sm text-slate-300">Dificultad</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-slate-700 to-slate-600 border-slate-500 text-center">
              <CardContent className="p-6">
                <Users className="h-6 w-6 text-purple-400 mx-auto mb-2" />
                <div className="text-lg font-bold text-white mb-1">{route.minAge}+</div>
                <div className="text-sm text-slate-300">Edad Mínima</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-slate-700 to-slate-600 border-slate-500 text-center">
              <CardContent className="p-6">
                <Clock className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
                <div className="text-lg font-bold text-white mb-1">{route.duration}</div>
                <div className="text-sm text-slate-300">Duración</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-slate-700 to-slate-600 border-slate-500 text-center">
              <CardContent className="p-6">
                <Globe className="h-6 w-6 text-cyan-400 mx-auto mb-2" />
                <div className="flex flex-wrap justify-center gap-1 mb-1">
                  {route.languages.map((lang) => (
                    <Badge key={lang} variant="secondary" className="text-xs">
                      {lang}
                    </Badge>
                  ))}
                </div>
                <div className="text-sm text-slate-300">Idiomas</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3D Track Section */}
      <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Vista Previa 3D de la Ruta
          </h2>

          <div className="max-w-6xl mx-auto">
            <div
              id="3d-track-container"
              className="bg-gradient-to-br from-blue-900 via-slate-800 to-green-900 rounded-2xl p-8 min-h-96 flex items-center justify-center border border-blue-500/20"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Visualización 3D</h3>
                <p className="text-slate-400 max-w-md">
                  La visualización interactiva 3D de la ruta se montará aquí. ID de ruta:{" "}
                  <code className="bg-slate-700 px-2 py-1 rounded text-blue-300">{route.gpsTrack3D}</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Galería de Fotos
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {route.galleryImages.map((image, index) => (
              <div key={index} className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer">
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${route.name} gallery image ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Qué Esperar
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="bg-gradient-to-br from-blue-900 to-blue-800 border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Qué Esperar</h3>
                <p className="text-blue-100 leading-relaxed">
                  Experimenta paisajes impresionantes, rápidos emocionantes y momentos inolvidables con nuestros guías expertos.
                  Cada aventura está cuidadosamente planeada para maximizar la emoción mientras garantizamos tu seguridad y comodidad.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-900 to-green-800 border-green-500/30 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Requisitos y Seguridad</h3>
                <p className="text-green-100 leading-relaxed">
                  Todos los participantes deben sentirse cómodos en el agua y cumplir con los requisitos de edad mínima. Proporcionamos todo el
                  equipo de seguridad e instrucciones completas. No se requiere experiencia previa para la mayoría de las rutas.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-900 to-purple-800 border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Camera className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Incluido y Extras</h3>
                <p className="text-purple-100 leading-relaxed">
                  Equipo profesional, guías certificados, instrucción de seguridad y fotos de acción incluidas. Extras opcionales
                  como almuerzo, transporte y paquetes de video disponibles bajo solicitud.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Primary CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-slate-800 to-green-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            ¿Listo para Esta Aventura?
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Reserva tu experiencia {route.name} hoy y crea recuerdos que durarán toda la vida. Nuestro equipo está listo para
            guiarte a través de este increíble viaje.
          </p>

          <div className="bg-slate-800 rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-white">{route.name}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="text-left">
                <Badge className="bg-green-600 text-white mb-2">Desde ${route.price} USD</Badge>
                <p className="text-slate-300">Duración: {route.duration}</p>
                <p className="text-slate-300">Dificultad: {route.difficulty}</p>
              </div>
              <div className="text-left">
                <Badge className="bg-blue-600 text-white mb-2">Disponible Diariamente</Badge>
                <p className="text-slate-300">Edad Mínima: {route.minAge} años</p>
                <p className="text-slate-300">Distancia: {route.distance}</p>
              </div>
            </div>

            <Button
              onClick={openWhatsApp}
              className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white py-4 text-lg rounded-full shadow-xl hover:shadow-green-500/25 transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Reservar por WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 border-t border-slate-700">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                Rafting Experience Colombia
              </h3>
              <p className="text-slate-400 mb-4">
                Tu destino principal para auténticas aventuras de rafting colombianas. Seguridad, emoción y
                recuerdos inolvidables garantizados.
              </p>
              <Badge className="bg-green-600 text-white">Certificado Ecoturismo</Badge>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4 text-white">Información de Contacto</h4>
              <div className="space-y-2">
                <div className="flex items-center text-slate-400">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+57 300 123 4567</span>
                </div>
                <div className="flex items-center text-slate-400">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>info@raftingcolombia.com</span>
                </div>
                <div className="flex items-center text-slate-400">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>San Gil, Santander, Colombia</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4 text-white">Síguenos</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                  <Facebook className="h-6 w-6" />
                </a>
              </div>
              <div className="mt-4">
                <Badge className="bg-blue-600 text-white">Certificado Seguridad Primero</Badge>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Rafting Experience Colombia. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
