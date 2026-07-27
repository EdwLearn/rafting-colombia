export interface Route {
  id: string
  name: string
  slug: string
  coverImage: string
  galleryImages: string[]
  price: number
  distance: string
  difficulty: string
  minAge: number
  duration: string
  languages: string[]
  gpsTrack3D: string // Placeholder for 3D path component
  whatsappPhone: string
  whatsappMessageTemplate: string
  shortDescription: string
  heroImage: string
  detailedDescription?: string
  itinerary?: string[]
  includes?: string[]
  recommendations?: string[]
  additionalServices?: string[]
  meetingPoint?: string
  startTime?: string
  privateGroupPrice?: string
}

export const routes: Route[] = [
  {
    id: "1",
    name: "Aventura Samaná Norte - 25 km",
    slug: "samana-norte",
    coverImage: "/placeholder.svg?height=300&width=400&text=Samaná+Norte+Rafting",
    heroImage: "/placeholder.svg?height=500&width=1200&text=Samaná+Norte+Hero",
    galleryImages: [
      "/placeholder.svg?height=300&width=400&text=Samaná+Rapids",
      "/placeholder.svg?height=300&width=400&text=Team+Paddling",
      "/placeholder.svg?height=300&width=400&text=Canyon+Views",
      "/placeholder.svg?height=300&width=400&text=Safety+Briefing",
      "/placeholder.svg?height=300&width=400&text=Celebration",
      "/placeholder.svg?height=300&width=400&text=Wildlife+Spotting",
      "/placeholder.svg?height=300&width=400&text=Professional+Guide",
      "/placeholder.svg?height=300&width=400&text=Equipment+Check",
    ],
    price: 420000,
    distance: "25 kilómetros",
    difficulty: "Nivel 3-4",
    minAge: 13,
    duration: "1 día",
    languages: ["Español", "Inglés"],
    gpsTrack3D: "samana-norte-3d-track",
    whatsappPhone: "573001234567",
    whatsappMessageTemplate:
      "¡Hola! Me gustaría reservar la ruta Aventura Samaná Norte (samana-norte). ¿Pueden darme más información?",
    shortDescription: "Navega por el río más conservado de Antioquia, descubriendo cascadas, montañas y rápidos de nivel 3-4 en una experiencia de día completo",
    detailedDescription: "Vive la experiencia más completa de rafting en Colombia navegando 25 kilómetros por el Río Samaná Norte, el río más conservado del Departamento de Antioquia. Esta aventura combina rápidos emocionantes de nivel 3 y 4, hermosas cascadas, senderismo por bosques ancestrales, y la oportunidad de conocer la unión de los ríos Verde y Calderas donde nace el Samaná Norte.",
    startTime: "6:20 AM",
    meetingPoint: "Restaurante Mirador Río Samaná al lado del puente de la autopista Medellín-Bogotá",
    itinerary: [
      "6:20 AM - Encuentro en Restaurante Mirador Río Samaná (puente autopista Medellín-Bogotá). Desayuno disponible mientras recibes la bienvenida e información previa",
      "Firma de registro de usuario y consentimiento informado",
      "Transporte 4x4 hacia San Francisco (1 hora 30 minutos desde San Luis)",
      "Parada en el parque principal de San Francisco para conocer el pueblo y tomar fotos",
      "Compra de hidratación personal para la actividad",
      "Continuación hasta vereda Boquerón donde se entregan los equipos de seguridad (casco, chaleco, remo)",
      "Caminata de aproximadamente 45 minutos por hermoso bosque y canelones ancestrales hasta Río Verde de los Henaos",
      "Snack de frutas y baño refrescante en el río",
      "Inicio de navegación por Río Verde (15 minutos)",
      "Encuentro con la unión del Río Calderas donde nace el Río Samaná Norte",
      "Navegación por Río Samaná Norte conociendo cascadas, grandes montañas y rápidos nivel 3-4",
      "Almuerzo tipo fiambre a la orilla del río o frente a una cascada",
      "Continuación de la navegación (aproximadamente 4 horas 30 minutos en total)",
      "Finalización en el puente de la autopista Medellín-Bogotá",
      "Actividad de reflexión sobre la experiencia vivida en este mágico territorio"
    ],
    includes: [
      "Tarjeta de Asistencia Médica todo extremo",
      "Equipo de Seguridad completo (casco, chaleco, remo)",
      "Guías de Rafting Profesionales",
      "Kayak de Seguridad",
      "Snack de frutas",
      "Almuerzo tipo fiambre",
      "Transporte 4x4 durante la actividad",
      "Acceso a cascadas",
      "Senderismo guiado",
      "Experiencia completa Samaná",
      "Parqueadero para vehículos"
    ],
    recommendations: [
      "No tener operaciones recientes ni estar en estado de gestación",
      "Usar ropa cómoda y ligera para el río",
      "Llevar ropa de cambio",
      "Cancelar el 50% para realizar la reserva",
      "Llegar al punto de encuentro minutos antes con ropa adecuada para la actividad",
      "Llevar hidratación a la actividad",
      "Evitar el trasnocho, la ingesta de licor antes de la actividad, sustancias psicoactivas y el desgaste físico",
      "Evitar realizar la actividad con anillos, pulseras, cadenas, gafas o todo lo de valor que se pueda perder en los rápidos",
      "Si desea llevar cámara GoPro puede hacerlo, o los guías prestan un servicio aparte de fotos y videos",
      "Atender en todo momento las indicaciones de los guías, de esto depende una buena experiencia",
      "Si te gustó nuestro servicio, házlo saber, esa es nuestra mejor recompensa"
    ],
    additionalServices: [
      "Transporte desde San Luis o Medellín",
      "Opciones vegetarianas o de su preferencia",
      "Servicios de alojamiento",
      "Servicio de fotos y videos profesionales (aparte de la actividad)"
    ],
    privateGroupPrice: "1.300.000 COP para 2 personas (lo que deseen de más se suma a la cuenta)"
  },
  {
    id: "2",
    name: "Río Calderas",
    slug: "rio-calderas-pro",
    coverImage: "/placeholder.svg?height=300&width=400&text=Río+Calderas+Pro",
    heroImage: "/placeholder.svg?height=500&width=1200&text=Río+Calderas+Hero",
    galleryImages: [
      "/placeholder.svg?height=300&width=400&text=Calderas+Rapids",
      "/placeholder.svg?height=300&width=400&text=Expert+Team",
      "/placeholder.svg?height=300&width=400&text=Technical+Section",
      "/placeholder.svg?height=300&width=400&text=Rock+Formations",
      "/placeholder.svg?height=300&width=400&text=Action+Shot",
      "/placeholder.svg?height=300&width=400&text=Victory+Moment",
    ],
    price: 300000,
    distance: "12 kilómetros",
    difficulty: "Nivel 3-4",
    minAge: 13,
    duration: "1/2 día",
    languages: ["Español", "Inglés"],
    gpsTrack3D: "rio-calderas-3d-track",
    whatsappPhone: "573001234567",
    whatsappMessageTemplate:
      "¡Hola! Me gustaría reservar la ruta Río Calderas (rio-calderas-pro). ¿Pueden darme más información?",
    shortDescription: "Navega por rápidos nivel 3-4 con caídas de hasta 3 metros en una aventura de medio día llena de adrenalina",
    detailedDescription: "Experimenta la emoción del Río Calderas en esta aventura de medio día navegando 12 kilómetros de rápidos emocionantes. Después de una sección de práctica, enfrentarás rápidos de nivel 3 y 4 con caídas impresionantes de 1, 2 y hasta 3 metros de altura. Perfecta para quienes buscan adrenalina pura sin comprometer todo el día.",
    meetingPoint: "Restaurante Manantial, sector de la Mañosa, Municipio de Cocorná",
    itinerary: [
      "Encuentro en Restaurante Manantial (sector la Mañosa, Cocorná). Parqueo de vehículos disponible",
      "Información previa importante para la actividad",
      "Firma de registro de usuario y consentimiento informado",
      "Transporte de 25 minutos hasta el río",
      "Almuerzo tipo fiambre a la orilla del río",
      "Entrega de equipo de seguridad (casco, chaleco, remo)",
      "Caminata hacia la confluencia del Río Cocorná y quebrada San Matías",
      "Inducción completa de rafting con comandos y situaciones que se pueden presentar",
      "Inicio de navegación en sección suave para practicar lo aprendido",
      "Segunda parte del río con rápidos nivel 3-4 y caídas de 1, 2 y 3 metros de altura",
      "Finalización en el puente de la autopista Medellín-Bogotá",
      "Transporte de regreso al punto de encuentro"
    ],
    includes: [
      "Tarjeta de Asistencia Médica todo extremo",
      "Equipo de Seguridad completo (casco, chaleco, remo)",
      "Guías de Rafting Profesionales",
      "Kayak de Seguridad",
      "Snack de frutas",
      "Almuerzo tipo fiambre",
      "Transporte durante la actividad",
      "Experiencia completa Calderas",
      "Parqueadero para vehículos"
    ],
    recommendations: [
      "No tener operaciones recientes ni estar en estado de gestación",
      "Usar ropa cómoda y ligera para el río",
      "Llevar ropa de cambio",
      "Cancelar el 50% para realizar la reserva",
      "Llegar al punto de encuentro minutos antes con ropa adecuada para la actividad",
      "Llevar hidratación a la actividad",
      "Evitar el trasnocho, la ingesta de licor antes de la actividad, sustancias psicoactivas y el desgaste físico",
      "Evitar realizar la actividad con anillos, pulseras, cadenas, gafas o todo lo de valor que se pueda perder en los rápidos",
      "Si desea llevar cámara GoPro puede hacerlo, o los guías prestan un servicio aparte de fotos y videos",
      "Atender en todo momento las indicaciones de los guías, de esto depende una buena experiencia",
      "Si te gustó nuestro servicio, házlo saber, esa es nuestra mejor recompensa"
    ],
    additionalServices: [
      "Transporte desde San Luis o Medellín",
      "Opciones vegetarianas o de su preferencia",
      "Servicios de alojamiento",
      "Servicio de fotos y videos profesionales (aparte de la actividad)",
      "Tarifa especial para grupos de +8 personas: 280.000 COP por persona"
    ],
    privateGroupPrice: "1.000.000 COP para 2 o 3 personas"
  },
  {
    id: "3",
    name: "Río Samaná - 2.5 km",
    slug: "rio-verde-family",
    coverImage: "/placeholder.svg?height=300&width=400&text=Río+Verde+Family",
    heroImage: "/placeholder.svg?height=500&width=1200&text=Río+Verde+Hero",
    galleryImages: [
      "/placeholder.svg?height=300&width=400&text=Family+Fun",
      "/placeholder.svg?height=300&width=400&text=Gentle+Rapids",
      "/placeholder.svg?height=300&width=400&text=Kids+Enjoying",
      "/placeholder.svg?height=300&width=400&text=Scenic+Views",
      "/placeholder.svg?height=300&width=400&text=Group+Photo",
      "/placeholder.svg?height=300&width=400&text=Swimming+Break",
      "/placeholder.svg?height=300&width=400&text=Nature+Walk",
    ],
    price: 150000,
    distance: "2.5 kilómetros",
    difficulty: "Nivel 3-4",
    minAge: 14,
    duration: "2 horas 30 minutos",
    languages: ["Español", "Inglés"],
    gpsTrack3D: "rio-verde-3d-track",
    whatsappPhone: "573001234567",
    whatsappMessageTemplate:
      "¡Hola! Me gustaría reservar la experiencia Río Samaná (rio-verde-family). ¿Pueden darme más información?",
    shortDescription: "Navega el río más conservado de Antioquia con rápidos nivel 3-4, visita la Quebrada La Tebaida, nada con careta y disfruta kayak en un mundo acuático",
    detailedDescription: "Vive una experiencia emocionante de 2.5 kilómetros por el Río Samaná Norte, el río más conservado de Antioquia. Navega rápidos nivel 3-4 incluyendo el famoso rápido La Cereza, explora la hermosa Quebrada La Tebaida con sus aguas cristalinas y verde paisaje, disfruta de kayak en el charco El Cajón, salta desde rocas, nada con careta en un mundo acuático y siente la adrenalina en los rápidos finales cerca del puente.",
    meetingPoint: "Restaurante Mirador Río Samaná",
    itinerary: [
      "Encuentro en Restaurante Mirador Río Samaná. Bienvenida e información previa de la actividad",
      "Firma de registro de usuario y consentimiento informado",
      "Transporte en vehículo 4x4 al sector El Playón del Río Samaná",
      "Entrega de equipo de seguridad (casco, chaleco, remo)",
      "Inducción de rafting indispensable para la experiencia Samaná",
      "Inicio de navegación en el rápido del Playón",
      "Espacio de agua plana para nadar en el río más conservado de Antioquia",
      "Llegada a la Quebrada La Tebaida: hermoso cañón de aguas cristalinas con verde paisaje",
      "Parada de 20-30 minutos en La Tebaida: oportunidad de montar kayak en el charco El Cajón, saltar desde rocas y nadar con careta en un mundo acuático",
      "Continuación de la navegación con el primer rápido nivel 4 'La Cereza' donde la adrenalina está asegurada",
      "Navegación hasta el puente del Río Samaná",
      "Finalización con 2 rápidos más de nivel 4",
      "Todos llevaremos los equipos de regreso a la bodega de Rafting Samaná"
    ],
    includes: [
      "Tarjeta de Asistencia Médica todo extremo",
      "Equipo de Seguridad (casco, chaleco, remo)",
      "Transporte logístico de la actividad",
      "Guías de rafting y kayak profesionales",
      "Snack de frutas",
      "Almuerzo (opción de pescado con excedente de 10.000 COP)",
      "Experiencia completa Samaná",
      "Parqueadero para vehículos"
    ],
    recommendations: [
      "No tener operaciones recientes ni estar en estado de gestación",
      "Usar ropa cómoda y ligera para el río",
      "Llevar ropa de cambio",
      "Cancelar el 50% para realizar la reserva",
      "Llegar al punto de encuentro minutos antes con ropa adecuada para la actividad",
      "Llevar hidratación a la actividad",
      "Evitar el trasnocho, la ingesta de licor antes de la actividad, sustancias psicoactivas y el desgaste físico",
      "Evitar realizar la actividad con anillos, pulseras, cadenas, gafas o todo lo de valor que se pueda perder en los rápidos",
      "Si desea llevar cámara GoPro puede hacerlo, o los guías prestan un servicio aparte de fotos y videos",
      "Atender en todo momento las indicaciones de los guías, de esto depende una buena experiencia",
      "Si te gustó nuestro servicio, házlo saber, esa es nuestra mejor recompensa"
    ],
    additionalServices: [
      "Transporte desde San Luis o Medellín",
      "Opciones vegetarianas o de su preferencia",
      "Servicios de alojamiento",
      "Servicio de fotos y videos profesionales (aparte de la actividad)",
      "Opción de almuerzo con pescado (excedente de 10.000 COP)"
    ]
  },
  {
    id: "4",
    name: "Río Calderas y el Río Samaná",
    slug: "canyon-xtreme",
    coverImage: "/placeholder.svg?height=300&width=400&text=Canyon+Xtreme",
    heroImage: "/placeholder.svg?height=500&width=1200&text=Canyon+Xtreme+Hero",
    galleryImages: [
      "/placeholder.svg?height=300&width=400&text=Canyon+Walls",
      "/placeholder.svg?height=300&width=400&text=Extreme+Rapids",
      "/placeholder.svg?height=300&width=400&text=Cliff+Jumping",
      "/placeholder.svg?height=300&width=400&text=Deep+Pools",
      "/placeholder.svg?height=300&width=400&text=Adventure+Team",
      "/placeholder.svg?height=300&width=400&text=Waterfall+View",
      "/placeholder.svg?height=300&width=400&text=Epic+Finish",
      "/placeholder.svg?height=300&width=400&text=Celebration+Jump",
    ],
    price: 420000,
    distance: "35 kilómetros",
    difficulty: "Nivel 3-4",
    minAge: 13,
    duration: "1 día",
    languages: ["Español", "Inglés"],
    gpsTrack3D: "canyon-xtreme-3d-track",
    whatsappPhone: "573001234567",
    whatsappMessageTemplate:
      "¡Hola! Me gustaría reservar la experiencia Río Calderas y el Río Samaná (canyon-xtreme). ¿Pueden darme más información?",
    shortDescription: "Navega 35 kilómetros combinando los ríos Calderas y Samaná Norte con grandes rápidos dentro del cañón, cascadas y montañas en una aventura épica de día completo",
    detailedDescription: "Vive la experiencia más completa navegando 35 kilómetros por dos de los ríos más espectaculares de Antioquia. Comienza tu aventura en el Río Calderas navegando 10 kilómetros por grandes rápidos dentro del cañón hasta llegar al nacimiento del Río Samaná Norte, el río más conservado del departamento. Continúa navegando por hermosas cascadas, grandes montañas y fuertes rápidos de nivel 3-4 en esta experiencia épica de día completo.",
    startTime: "7:00 AM",
    meetingPoint: "Restaurante Mirador Río Samaná al lado del puente de la autopista Medellín-Bogotá",
    itinerary: [
      "7:00 AM - Encuentro en Restaurante Mirador Río Samaná (puente autopista Medellín-Bogotá). Desayuno mientras recibes la bienvenida e información previa",
      "Firma de registro de usuario y consentimiento informado",
      "Transporte 4x4 rumbo al Río Calderas sector El Pescado (1 hora desde San Luis)",
      "Entrega de equipos de seguridad (casco, chaleco, remo)",
      "Llegada a la orilla del río e inducción de rafting indispensable para la actividad",
      "Inicio de navegación por las mágicas aguas del Río Calderas con grandes rápidos dentro del cañón",
      "Navegación de 10 kilómetros por el Río Calderas",
      "Llegada al nacimiento del Río Samaná Norte (el río más conservado del Departamento de Antioquia)",
      "Navegación por el Río Samaná Norte conociendo hermosas cascadas, grandes montañas y fuertes rápidos nivel 3-4",
      "Almuerzo tipo fiambre a la orilla del río o frente a una cascada",
      "Continuación de la navegación (aproximadamente 3 horas 30 minutos en total)",
      "Finalización en el puente de la autopista Medellín-Bogotá",
      "Actividad de reflexión sobre lo vivido en este mágico territorio"
    ],
    includes: [
      "Tarjeta de Asistencia Médica todo extremo",
      "Equipo de Seguridad completo (casco, chaleco, remo)",
      "Guías de Rafting Profesionales",
      "Kayak de Seguridad",
      "Snack de frutas",
      "Desayuno",
      "Almuerzo tipo fiambre",
      "Transporte 4x4 durante la actividad",
      "Acceso a cascadas",
      "Senderismo",
      "Experiencia completa Samaná",
      "Parqueadero para vehículos"
    ],
    recommendations: [
      "No tener operaciones recientes ni estar en estado de gestación",
      "Usar ropa cómoda y ligera para el río",
      "Llevar ropa de cambio",
      "Cancelar el 50% para realizar la reserva",
      "Llegar al punto de encuentro minutos antes con ropa adecuada para la actividad",
      "Llevar hidratación a la actividad",
      "Evitar el trasnocho, la ingesta de licor antes de la actividad, sustancias psicoactivas y el desgaste físico",
      "Evitar realizar la actividad con anillos, pulseras, cadenas, gafas o todo lo de valor que se pueda perder en los rápidos",
      "Si desea llevar cámara GoPro puede hacerlo, o los guías prestan un servicio aparte de fotos y videos",
      "Atender en todo momento las indicaciones de los guías, de esto depende una buena experiencia",
      "Si te gustó nuestro servicio, házlo saber, esa es nuestra mejor recompensa"
    ],
    additionalServices: [
      "Transporte desde San Luis o Medellín",
      "Opciones vegetarianas o de su preferencia",
      "Servicios de alojamiento",
      "Servicio de fotos y videos profesionales (aparte de la actividad)",
      "Tarifa especial para 6 o más personas: 385.000 COP por persona",
      "Tarifa especial para 10 o más personas: 365.000 COP por persona"
    ],
    privateGroupPrice: "1.500.000 COP para 2 personas (lo que deseen de más se suma a la cuenta)"
  },
  {
    id: "5",
    name: "Tubing o Rafting Cañón de Mármol - Río Claro",
    slug: "tubing-rio-cristal",
    coverImage: "/placeholder.svg?height=300&width=400&text=Tubing+Río+Cristal",
    heroImage: "/placeholder.svg?height=500&width=1200&text=Tubing+Cristal+Hero",
    galleryImages: [
      "/placeholder.svg?height=300&width=400&text=Crystal+Clear+Water",
      "/placeholder.svg?height=300&width=400&text=Tubing+Fun",
      "/placeholder.svg?height=300&width=400&text=Relaxed+Float",
      "/placeholder.svg?height=300&width=400&text=Natural+Pools",
      "/placeholder.svg?height=300&width=400&text=Friends+Together",
      "/placeholder.svg?height=300&width=400&text=Tropical+Paradise",
    ],
    price: 130000,
    distance: "7 kilómetros",
    difficulty: "Nivel 1",
    minAge: 7,
    duration: "5 horas",
    languages: ["Español", "Inglés"],
    gpsTrack3D: "tubing-cristal-3d-track",
    whatsappPhone: "573001234567",
    whatsappMessageTemplate:
      "¡Hola! Me gustaría reservar la experiencia Tubing o Rafting Cañón de Mármol - Río Claro (tubing-rio-cristal). ¿Pueden darme más información?",
    shortDescription: "Navega por aguas cristalinas entre formaciones de mármol, explora la Bóveda de Mármol y disfruta de saltos, kayak y natación en Río Claro",
    detailedDescription: "Vive una experiencia única descendiendo 7 kilómetros por el Cañón de Mármol en Río Claro, Antioquia. Navegarás entre rocas de mármol con aguas tranquilas y cristalinas, visitarás la impresionante Bóveda de Mármol (una cueva natural formada por millones de años), disfrutarás de saltos desde árboles y rocas, tendrás la oportunidad de montar en kayak, y te refrescarás en la Fuente de la Juventud. Perfecta para familias y amantes de la naturaleza.",
    meetingPoint: "Restaurante Mirador Río Samaná",
    itinerary: [
      "Encuentro en Restaurante Mirador Río Samaná. Bienvenida e información previa de la actividad",
      "Firma de registro de usuario y consentimiento informado",
      "Transporte en vehículo 4x4 hasta Río Claro",
      "Entrega de equipo de seguridad (casco, chaleco, neumático)",
      "Inducción de la actividad antes de iniciar la embarcación por el Cañón de Mármol",
      "Inicio del descenso entre las rocas de mármol de aguas tranquilas y cristalinas",
      "Llegada a Perros Bravos: oportunidad de trepar un árbol y saltar al río, snack de frutas",
      "Continuación varios kilómetros río abajo hasta la Bóveda de Mármol",
      "Parada de 20-30 minutos en la Bóveda de Mármol: exploración de la cueva natural, fotos, natación libre, oportunidad de montar en kayak y saltar desde rocas",
      "Continuación hasta pequeña playa para disfrutar de un rico almuerzo tipo fiambre al lado del río",
      "Descenso hasta la Fuente de la Juventud con baño refrescante bajo el agua que cae desde la montaña de mármol",
      "Últimos 800 metros hasta la finca La Peña donde finaliza el descenso",
      "Transporte de regreso al Restaurante Mirador Río Samaná"
    ],
    includes: [
      "Tarjeta de Asistencia Médica todo extremo",
      "Equipo de Seguridad (casco, chaleco, neumático)",
      "Transporte logístico de la actividad",
      "Kayakista de seguridad profesional",
      "Snack de frutas",
      "Almuerzo tipo fiambre",
      "Experiencia completa Entre el Mármol",
      "Parqueadero para vehículos"
    ],
    recommendations: [
      "No tener operaciones recientes ni estar en estado de gestación",
      "Usar ropa cómoda y ligera para el río",
      "Llevar ropa de cambio",
      "Cancelar el 50% para realizar la reserva",
      "Llegar al punto de encuentro minutos antes con ropa adecuada para la actividad",
      "Llevar hidratación a la actividad",
      "Evitar el trasnocho, la ingesta de licor antes de la actividad, sustancias psicoactivas y el desgaste físico",
      "Evitar realizar la actividad con anillos, pulseras, cadenas, gafas o todo lo de valor que se pueda perder en los rápidos",
      "Si desea llevar cámara GoPro puede hacerlo, o los guías prestan un servicio aparte de fotos y videos",
      "Atender en todo momento las indicaciones de los guías, de esto depende una buena experiencia",
      "Si te gustó nuestro servicio, házlo saber, esa es nuestra mejor recompensa"
    ],
    additionalServices: [
      "Transporte desde San Luis o Medellín",
      "Opciones vegetarianas o de su preferencia",
      "Servicios de alojamiento",
      "Servicio de fotos y videos profesionales (aparte de la actividad)"
    ],
    privateGroupPrice: "430.000 COP para 2 personas (lo que deseen de más se suma a la cuenta)"
  },
  {
    id: "6",
    name: "Taller de Kayak Extremo Río Samaná Norte",
    slug: "kayak-workshop-beginners",
    coverImage: "/placeholder.svg?height=300&width=400&text=Kayak+Workshop",
    heroImage: "/placeholder.svg?height=500&width=1200&text=Kayak+Workshop+Hero",
    galleryImages: [
      "/placeholder.svg?height=300&width=400&text=Kayak+Instruction",
      "/placeholder.svg?height=300&width=400&text=Practice+Session",
      "/placeholder.svg?height=300&width=400&text=Technique+Training",
      "/placeholder.svg?height=300&width=400&text=Safety+Demo",
      "/placeholder.svg?height=300&width=400&text=First+Paddle",
      "/placeholder.svg?height=300&width=400&text=Group+Learning",
      "/placeholder.svg?height=300&width=400&text=Skill+Building",
    ],
    price: 350000,
    distance: "Sector El Playón",
    difficulty: "Nivel 3-4",
    minAge: 14,
    duration: "1 día",
    languages: ["Español", "Inglés"],
    gpsTrack3D: "kayak-workshop-3d-track",
    whatsappPhone: "573001234567",
    whatsappMessageTemplate:
      "¡Hola! Me gustaría reservar el Taller de Kayak Extremo Río Samaná Norte (kayak-workshop-beginners). ¿Pueden darme más información?",
    shortDescription: "Aprende kayak extremo en el Río Samaná Norte con charla teórica, práctica guiada y la oportunidad de enfrentar rápidos nivel 3",
    detailedDescription: "Sumérgete en el mundo del kayak extremo con esta experiencia de día completo en el Río Samaná Norte. Comenzarás con una charla teórica de inducción para conocer más sobre este emocionante deporte, seguida de práctica supervisada en el sector del Playón. Dependiendo de tu nivel y las condiciones del río, podrás experimentar tu primer rápido nivel 3 con el acompañamiento de un guía en kayak de seguridad.",
    meetingPoint: "Restaurante Mirador Río Samaná al lado del puente de la autopista Medellín-Bogotá",
    itinerary: [
      "Encuentro en Restaurante Mirador Río Samaná (puente autopista Medellín-Bogotá). Bienvenida con desayuno y hermosa vista al río rodeados de naturaleza",
      "Charla teórica de inducción al kayak extremo antes de iniciar la práctica",
      "Transporte en vehículo 4x4 durante 10 minutos hasta el sector del Playón",
      "Práctica de habilidades básicas para sentir el kayak en el río",
      "Descanso para almuerzo al lado del río",
      "Dependiendo del nivel del participante y condiciones del río, oportunidad de experimentar el primer rápido nivel 3 con guía en kayak de seguridad",
      "Recolección de equipos",
      "Transporte de regreso al Restaurante Mirador Río Samaná",
      "Retroalimentación y cierre de la experiencia de kayak extremo"
    ],
    includes: [
      "Equipo de Seguridad completo (casco, chaleco, remo, falda, kayak)",
      "Tarjeta de Asistencia Médica",
      "Guías Profesionales (kayakista de seguridad)",
      "Desayuno",
      "Almuerzo",
      "Snack de frutas",
      "Transporte 4x4 durante la actividad",
      "Parqueadero para vehículos en el punto de encuentro"
    ],
    recommendations: [
      "No tener operaciones recientes ni estar en estado de gestación",
      "Usar ropa cómoda y ligera para el río",
      "Llevar ropa de cambio",
      "Cancelar el 50% para realizar la reserva",
      "Llegar al punto de encuentro minutos antes con ropa adecuada para la actividad",
      "Llevar hidratación a la actividad",
      "Evitar el trasnocho, la ingesta de licor antes de la actividad, sustancias psicoactivas y el desgaste físico",
      "Evitar realizar la actividad con anillos, pulseras, cadenas, gafas o todo lo de valor que se pueda perder en los rápidos",
      "Si desea llevar cámara GoPro puede hacerlo, o los guías prestan un servicio aparte de fotos y videos",
      "Atender en todo momento las indicaciones de los guías, de esto depende una buena experiencia",
      "Si te gustó nuestro servicio, házlo saber, esa es nuestra mejor recompensa"
    ],
    additionalServices: [
      "Transporte desde San Luis o Medellín",
      "Opciones vegetarianas o de su preferencia",
      "Servicios de alojamiento",
      "Servicio de fotos y videos profesionales (aparte de la actividad)",
      "Tarifa especial para 2-3 personas: 280.000 COP por persona",
      "Tarifa para 1 persona: 300.000 COP"
    ]
  },
  {
    id: "7",
    name: "Entre Cascadas San Luis Antioquia",
    slug: "hiking-sendero-andino",
    coverImage: "/placeholder.svg?height=300&width=400&text=Sendero+Andino",
    heroImage: "/placeholder.svg?height=500&width=1200&text=Sendero+Andino+Hero",
    galleryImages: [
      "/placeholder.svg?height=300&width=400&text=Mountain+Trail",
      "/placeholder.svg?height=300&width=400&text=Andean+Views",
      "/placeholder.svg?height=300&width=400&text=Cloud+Forest",
      "/placeholder.svg?height=300&width=400&text=Wildlife+Encounter",
      "/placeholder.svg?height=300&width=400&text=Summit+View",
      "/placeholder.svg?height=300&width=400&text=Waterfall+Stop",
      "/placeholder.svg?height=300&width=400&text=Group+Hiking",
      "/placeholder.svg?height=300&width=400&text=Panoramic+Vista",
    ],
    price: 130000,
    distance: "Cascada La Cuba, Cascada El Chispero, Cascada La Planta",
    difficulty: "Nivel 2-3",
    minAge: 5,
    duration: "1/2 día",
    languages: ["Español", "Inglés"],
    gpsTrack3D: "hiking-andino-3d-track",
    whatsappPhone: "573001234567",
    whatsappMessageTemplate:
      "¡Hola! Me gustaría reservar la experiencia Entre Cascadas San Luis Antioquia (hiking-sendero-andino). ¿Pueden darme más información?",
    shortDescription: "Descubre tres hermosas cascadas en San Luis con senderismo, natación y un tour por el municipio en una experiencia de medio día",
    detailedDescription: "Explora las cascadas más emblemáticas de San Luis, Antioquia, en esta aventura de medio día perfecta para familias. Visitarás la Cascada La Cuba (insignia del municipio), disfrutarás de un circuito de cascadas en el Río Dormilón incluyendo la Cascada La Planta, y conocerás el encantador parque principal del municipio con recomendaciones de lugares de interés de nuestros guías locales.",
    meetingPoint: "Restaurante Mirador Río Samaná",
    itinerary: [
      "Encuentro en Restaurante Mirador Río Samaná con bienvenida e información necesaria de la experiencia",
      "Desayuno delicioso antes de iniciar el recorrido",
      "Traslado a la Cascada La Cuba (insignia del Municipio de San Luis)",
      "Senderismo corto para conocer parte de esta hermosa cascada",
      "Continuación del traslado hacia la cabecera municipal de San Luis",
      "Llegada al Río Dormilón para circuito de varias cascadas",
      "Visita a la Cascada La Planta (cascada principal del circuito)",
      "Almuerzo tipo fiambre al lado del río o frente a la cascada",
      "Tiempo libre para nadar en el charco de la cascada",
      "Finalización del recorrido conociendo el parque principal del municipio",
      "Tour por lugares de interés recomendados por los guías locales"
    ],
    includes: [
      "Tarjeta de Asistencia Médica todo extremo",
      "Guías locales certificados",
      "Transporte durante la actividad",
      "Alimentación completa (desayuno y almuerzo)",
      "Snack de frutas",
      "Souvenirs",
      "Experiencia completa Entre Cascadas"
    ],
    recommendations: [
      "No tener operaciones recientes ni estar en estado de gestación",
      "Usar ropa cómoda y ligera para el río",
      "Llevar ropa de cambio",
      "Cancelar el 50% para realizar la reserva",
      "Llegar al punto de encuentro minutos antes con ropa adecuada para la actividad",
      "Llevar hidratación a la actividad",
      "Evitar el trasnocho, la ingesta de licor antes de la actividad, sustancias psicoactivas y el desgaste físico",
      "Evitar realizar la actividad con anillos, pulseras, cadenas, gafas o todo lo de valor que se pueda perder",
      "Si desea llevar cámara GoPro puede hacerlo, o los guías prestan un servicio aparte de fotos y videos",
      "Atender en todo momento las indicaciones de los guías, de esto depende una buena experiencia",
      "Si te gustó nuestro servicio, házlo saber, esa es nuestra mejor recompensa"
    ],
    additionalServices: [
      "Transporte desde San Luis o Medellín",
      "Opciones vegetarianas o de su preferencia",
      "Servicios de alojamiento",
      "Servicio de fotos y videos profesionales (aparte de la actividad)",
      "Tarifa especial para 4 personas: 145.000 COP por persona",
      "Tarifa especial para 10 o más personas: 110.000 COP por persona"
    ]
  },
]

export function getRouteBySlug(slug: string): Route | undefined {
  return routes.find((route) => route.slug === slug)
}
