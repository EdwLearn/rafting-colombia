"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Shield,
  Users,
  Camera,
  Star,
  Phone,
  Mail,
  Instagram,
  Facebook,
  ChevronLeft,
  ChevronRight,
  Play,
  MessageCircle,
  Heart,
} from "lucide-react"
import { routes } from "@/data/routes"
import { RouteCard } from "@/components/route-card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function RaftingExperienceColombia() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState({})
  const heroRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef(null)

  const galleryItems = [
    { type: "image", src: "/placeholder.svg?height=400&width=600", alt: "Equipo de rafting en acción" },
    { type: "image", src: "/placeholder.svg?height=400&width=600", alt: "Paisaje de río colombiano" },
    { type: "image", src: "/placeholder.svg?height=400&width=600", alt: "Guía profesional" },
    { type: "image", src: "/placeholder.svg?height=400&width=600", alt: "Rafters felices" },
    { type: "video", src: "/placeholder.svg?height=400&width=600", alt: "Video de rafting" },
  ]

  const testimonials = [
    {
      name: "Maria Rodriguez",
      location: "Bogotá",
      text: "¡Experiencia increíble! Los guías fueron profesionales y el paisaje era impresionante.",
      rating: 5,
    },
    {
      name: "John Smith",
      location: "USA",
      text: "La mejor actividad de aventura en Colombia. ¡Altamente recomendado para los amantes de la adrenalina!",
      rating: 5,
    },
    {
      name: "Carlos Mendez",
      location: "Medellín",
      text: "Combinación perfecta de adrenalina y naturaleza. ¡Definitivamente volveré!",
      rating: 5,
    },
  ]

  const communityGalleryItems = [
    {
      id: 1,
      type: "reel",
      thumbnail: "/placeholder.svg?height=400&width=300&text=Epic+Rapids+Reel",
      username: "@adventure_seeker",
      caption: "¡Aventura épica en los rápidos! 🌊",
      likes: "2.4k",
      link: "https://instagram.com/reel/placeholder1",
    },
    {
      id: 2,
      type: "story",
      thumbnail: "/placeholder.svg?height=400&width=300&text=Team+Victory+Story",
      username: "@river_warriors",
      caption: "¡Momento de victoria del equipo! 🏆",
      likes: "1.8k",
      link: "https://instagram.com/stories/placeholder2",
    },
    {
      id: 3,
      type: "reel",
      thumbnail: "/placeholder.svg?height=400&width=300&text=Canyon+Jump+Reel",
      username: "@thrill_hunter",
      caption: "¡Locura de saltos en el cañón! 🤸‍♂️",
      likes: "3.2k",
      link: "https://instagram.com/reel/placeholder3",
    },
    {
      id: 4,
      type: "post",
      thumbnail: "/placeholder.svg?height=400&width=300&text=Sunset+Rafting",
      username: "@nature_lover",
      caption: "Hora dorada en el río ✨",
      likes: "1.5k",
      link: "https://instagram.com/p/placeholder4",
    },
    {
      id: 5,
      type: "reel",
      thumbnail: "/placeholder.svg?height=400&width=300&text=Family+Fun+Reel",
      username: "@family_adventures",
      caption: "¡Día de diversión familiar! 👨‍👩‍👧‍👦",
      likes: "2.1k",
      link: "https://instagram.com/reel/placeholder5",
    },
    {
      id: 6,
      type: "story",
      thumbnail: "/placeholder.svg?height=400&width=300&text=Behind+Scenes",
      username: "@guide_life",
      caption: "Magia detrás de cámaras 🎬",
      likes: "987",
      link: "https://instagram.com/stories/placeholder6",
    },
  ]

  const mapStages = [
    {
      id: 1,
      title: "Punto de Inicio",
      description:
        "Instrucción completa de seguridad, ajuste de equipos y técnicas de remo. Conoce a tu guía certificado y equipo.",
      position: { top: "20%", left: "15%" },
    },
    {
      id: 2,
      title: "Zona de Rápidos",
      description: "Navega a través de emocionantes rápidos Clase III-IV con nombres como 'El Tobogán' y 'La Lavadora'.",
      position: { top: "40%", left: "35%" },
    },
    {
      id: 3,
      title: "Aguas Tranquilas",
      description:
        "Sección tranquila perfecta para fotos, avistamiento de fauna y para disfrutar de las impresionantes vistas del cañón.",
      position: { top: "60%", left: "55%" },
    },
    {
      id: 4,
      title: "Parada Final",
      description: "Celebración a la orilla del río con refrescos, fotos grupales y entrega de certificados.",
      position: { top: "80%", left: "75%" },
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }))
        })
      },
      { threshold: 0.1 },
    )

    document.querySelectorAll("[id]").forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Mouse interaction for water drops
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const drops = document.querySelectorAll(".interactive-drop")
      drops.forEach((drop, index) => {
        const rect = drop.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2

        const deltaX = e.clientX - centerX
        const deltaY = e.clientY - centerY
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)

        if (distance < 100) {
          const force = (100 - distance) / 100
          const moveX = (deltaX / distance) * force * 10
          const moveY = (deltaY / distance) * force * 10
          ;(drop as HTMLElement).style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + force * 0.3})`
        } else {
          ;(drop as HTMLElement).style.transform = "translate(0px, 0px) scale(1)"
        }
      })
    }

    const handleScroll = () => {
      const scrollY = window.scrollY
      const drops = document.querySelectorAll(".water-drop")
      drops.forEach((drop, index) => {
        const speed = 0.5 + (index % 3) * 0.2
        ;(drop as HTMLElement).style.transform = `translateY(${scrollY * speed}px)`
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % galleryItems.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)
  }

  const openWhatsApp = () => {
    const message = encodeURIComponent("¡Hola! Quiero reservar una experiencia de rafting")
    window.open(`https://wa.me/573001234567?text=${message}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden">
      {/* Floating WhatsApp Button */}
      <button
        onClick={openWhatsApp}
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Spline 3D Scene */}
        <div className="absolute inset-0">
          <spline-viewer url="https://prod.spline.design/HACYjkPySck-rqzw/scene.splinecode"></spline-viewer>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <div className="w-6 h-10 border-2 border-white/80 rounded-full flex justify-center backdrop-blur-sm">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Adventure Routes Section */}
      <section id="routes" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Tus Rutas de Aventura
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {routes.map((route) => (
              <RouteCard key={route.id} route={route} />
            ))}
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section id="included" className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Todo Lo Que Necesitas
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { icon: Shield, title: "Casco de Seguridad", description: "Protección de grado profesional para tu aventura" },
              { icon: Users, title: "Guía Experto", description: "Profesionales certificados con experiencia local" },
              { icon: MapPin, title: "Chaleco Salvavidas", description: "Dispositivos de flotación de alta calidad para tu seguridad" },
              { icon: Camera, title: "Fotos de Acción", description: "Fotos profesionales de tu experiencia" },
            ].map((item, index) => (
              <Card
                key={index}
                className={`bg-gradient-to-br from-slate-700 to-slate-600 border-slate-500 hover:from-blue-800 hover:to-green-800 transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
                  isVisible.included ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="p-4 bg-gradient-to-r from-blue-500 to-green-500 rounded-full">
                      <item.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                  <p className="text-slate-300">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Galería de Experiencias
          </h2>

          <div className="relative max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {galleryItems.map((item, index) => (
                  <div key={index} className="w-full flex-shrink-0 relative">
                    <Image
                      src={item.src || "/placeholder.svg"}
                      alt={item.alt}
                      width={800}
                      height={500}
                      className="w-full h-96 object-cover"
                    />
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                        <Button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-full p-4">
                          <Play className="h-8 w-8" />
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full transition-all duration-300"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full transition-all duration-300"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6 space-x-2">
              {galleryItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "bg-blue-500 scale-125" : "bg-slate-600 hover:bg-slate-500"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Lo Que Dicen Nuestros Aventureros
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className={`bg-gradient-to-br from-blue-900 to-green-900 border-blue-500 hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 hover:scale-105 animate-float ${
                  isVisible.testimonials ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{
                  animationDelay: `${index * 0.3}s`,
                  animationDuration: `${3 + index}s`,
                }}
              >
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-200 mb-4 italic">"{testimonial.text}"</p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-white">{testimonial.name}</p>
                      <p className="text-slate-400 text-sm">{testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Gallery Section */}
      <section id="community" className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Galería de la Comunidad
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Mira cómo nuestros aventureros comparten sus experiencias en Instagram. ¡Únete a nuestra comunidad y comparte tus propios momentos épicos!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
            {communityGalleryItems.map((item) => (
              <div
                key={item.id}
                className="group relative bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-105 cursor-pointer"
                onClick={() => window.open(item.link, "_blank")}
              >
                {/* Thumbnail */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={item.thumbnail || "/placeholder.svg"}
                    alt={`Instagram ${item.type} by ${item.username}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                  {/* Play Icon for Reels */}
                  {item.type === "reel" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Play className="h-8 w-8 text-white ml-1" fill="white" />
                      </div>
                    </div>
                  )}

                  {/* Story Ring for Stories */}
                  {item.type === "story" && (
                    <div className="absolute top-4 left-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 p-0.5">
                        <div className="w-full h-full bg-slate-800 rounded-full flex items-center justify-center">
                          <Camera className="h-6 w-6 text-white" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Instagram Icon */}
                  <div className="absolute top-4 right-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                      <Instagram className="h-5 w-5 text-white" />
                    </div>
                  </div>

                  {/* Content Type Badge */}
                  <div className="absolute bottom-4 left-4">
                    <Badge
                      className={`${
                        item.type === "reel"
                          ? "bg-gradient-to-r from-pink-500 to-purple-500"
                          : item.type === "story"
                            ? "bg-gradient-to-r from-purple-500 to-blue-500"
                            : "bg-gradient-to-r from-blue-500 to-cyan-500"
                      } text-white border-0 font-semibold`}
                    >
                      {item.type.toUpperCase()}
                    </Badge>
                  </div>
                </div>

                {/* Content Info */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-purple-400">{item.username}</span>
                    <div className="flex items-center space-x-1 text-pink-400">
                      <Heart className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium">{item.likes}</span>
                    </div>
                  </div>
                  <p className="text-white text-sm leading-relaxed">{item.caption}</p>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 via-transparent to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-2xl p-6 shadow-2xl">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Instagram className="h-6 w-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold text-white mb-1">Comparte Tu Aventura</h3>
                <p className="text-white/80">¡Etiquétanos @raftingcolombia para tener la oportunidad de aparecer!</p>
              </div>
              <Button
                onClick={() => window.open("https://instagram.com/raftingcolombia", "_blank")}
                className="bg-white/20 hover:bg-white/30 text-white border-white/30 hover:border-white/50 transition-all duration-300"
                variant="outline"
              >
                Síguenos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Preguntas Frecuentes
          </h2>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem
                value="item-1"
                className="bg-slate-800 rounded-2xl border border-slate-600 px-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-blue-400 transition-colors py-6 hover:no-underline">
                  ¿Qué debo traer para la aventura?
                </AccordionTrigger>
                <AccordionContent className="text-slate-300 pb-6 leading-relaxed">
                  Recomendamos traer una muda de ropa, zapatos para agua o sandalias seguras, protector solar, gorro y una
                  bolsa impermeable para objetos personales. Proporcionamos todo el equipo de seguridad incluyendo cascos, chalecos salvavidas
                  y remos. ¡No olvides tu sentido de aventura!
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-2"
                className="bg-slate-800 rounded-2xl border border-slate-600 px-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-blue-400 transition-colors py-6 hover:no-underline">
                  ¿Se requiere experiencia previa?
                </AccordionTrigger>
                <AccordionContent className="text-slate-300 pb-6 leading-relaxed">
                  ¡No se requiere experiencia previa para la mayoría de nuestras rutas! Nuestros guías certificados brindan
                  instrucciones completas de seguridad y técnicas de remo antes de cada aventura. Tenemos rutas adecuadas para
                  principiantes (Clase I-II) hasta rafters experimentados (Clase IV-V).
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-3"
                className="bg-slate-800 rounded-2xl border border-slate-600 px-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-blue-400 transition-colors py-6 hover:no-underline">
                  ¿Cuál es la edad mínima para participar?
                </AccordionTrigger>
                <AccordionContent className="text-slate-300 pb-6 leading-relaxed">
                  La edad mínima varía según la dificultad de la ruta. Las rutas familiares comienzan desde los 8 años, mientras que las
                  aventuras más desafiantes requieren que los participantes tengan 14-16 años. Todos los menores deben estar acompañados por
                  un adulto. Consulta los detalles de cada ruta para requisitos de edad específicos.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-4"
                className="bg-slate-800 rounded-2xl border border-slate-600 px-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-blue-400 transition-colors py-6 hover:no-underline">
                  ¿Qué tan seguras son las rutas de rafting?
                </AccordionTrigger>
                <AccordionContent className="text-slate-300 pb-6 leading-relaxed">
                  La seguridad es nuestra máxima prioridad. Todos nuestros guías son profesionales certificados con amplia capacitación en
                  rescate en aguas rápidas. Utilizamos equipo de alta calidad, realizamos instrucciones completas de seguridad y mantenemos
                  protocolos de seguridad estrictos. Nuestras rutas son evaluadas regularmente según las condiciones actuales y cambios
                  estacionales.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-5"
                className="bg-slate-800 rounded-2xl border border-slate-600 px-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-blue-400 transition-colors py-6 hover:no-underline">
                  ¿Qué idiomas están disponibles para los tours?
                </AccordionTrigger>
                <AccordionContent className="text-slate-300 pb-6 leading-relaxed">
                  Nuestros guías hablan español e inglés con fluidez. Algunas rutas también ofrecen guías que hablan portugués y francés
                  bajo solicitud. Recomendamos reservar con anticipación si necesitas un idioma específico para asegurar
                  disponibilidad.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-6"
                className="bg-slate-800 rounded-2xl border border-slate-600 px-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-blue-400 transition-colors py-6 hover:no-underline">
                  ¿Qué pasa si llueve durante nuestra aventura?
                </AccordionTrigger>
                <AccordionContent className="text-slate-300 pb-6 leading-relaxed">
                  ¡La lluvia ligera en realidad mejora la experiencia de rafting! Sin embargo, monitoreamos las condiciones climáticas de cerca
                  y podemos posponer los viajes durante clima severo por razones de seguridad. Si cancelamos debido al clima, ofrecemos
                  reprogramación completa o reembolsos. ¡Recuerda, de todas formas te vas a mojar!
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-7"
                className="bg-slate-800 rounded-2xl border border-slate-600 px-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-blue-400 transition-colors py-6 hover:no-underline">
                  ¿Incluye comidas y transporte?
                </AccordionTrigger>
                <AccordionContent className="text-slate-300 pb-6 leading-relaxed">
                  Los paquetes básicos incluyen equipo de seguridad y guías profesionales. Las comidas y el transporte se pueden agregar
                  como extras dependiendo de la ruta. Algunas aventuras de día completo incluyen almuerzo y snacks. Contáctanos al
                  reservar para personalizar tu paquete con servicios adicionales.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-8"
                className="bg-slate-800 rounded-2xl border border-slate-600 px-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-blue-400 transition-colors py-6 hover:no-underline">
                  ¿Puedo traer mi cámara o teléfono?
                </AccordionTrigger>
                <AccordionContent className="text-slate-300 pb-6 leading-relaxed">
                  Recomendamos dejar los dispositivos electrónicos valiosos en nuestro almacenamiento seguro. Nuestros fotógrafos profesionales
                  capturan increíbles tomas de acción que están incluidas en la mayoría de los paquetes. Si quieres traer una cámara, asegúrate
                  de que sea resistente al agua y esté bien sujeta. Las GoPro y estuches impermeables son ideales para filmación
                  personal.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 bg-gradient-to-br from-blue-900 via-slate-800 to-green-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            ¿Listo para Tu Aventura?
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Reserva tu experiencia de rafting hoy y crea recuerdos que durarán toda la vida. Nuestro equipo está listo para guiarte
            a través de las aguas más emocionantes de Colombia.
          </p>

          <div className="bg-slate-800 rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-white">Reserva Rápida</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="text-left">
                <Badge className="bg-green-600 text-white mb-2">Disponible Diariamente</Badge>
                <p className="text-slate-300">Mañana: 8:00 AM - 12:00 PM</p>
                <p className="text-slate-300">Tarde: 1:00 PM - 5:00 PM</p>
              </div>
              <div className="text-left">
                <Badge className="bg-blue-600 text-white mb-2">Desde $75 USD</Badge>
                <p className="text-slate-300">Incluye todo el equipo</p>
                <p className="text-slate-300">Guía profesional</p>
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
