export type IconName =
  | "calendar"
  | "check"
  | "clock"
  | "cross"
  | "heart"
  | "home"
  | "pill"
  | "mapPin"
  | "message"
  | "phone"
  | "shield"
  | "stethoscope"
  | "sparkles"
  | "star"
  | "syringe"
  | "users";

export type SiteConfig = {
  business: {
    name: string;
    tagline: string;
    description: string;
    logo: {
      src: string;
      alt: string;
    };
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  theme: {
    primary: string;
    secondary: string;
    accent: string;
    ink: string;
    muted: string;
    surface: string;
  };
  labels: {
    menuOpen: string;
    menuClose: string;
    primaryCta: string;
    heroLocationCta: string;
    whatsapp: string;
    galleryImage: string;
    contactMethods: string;
    socialLinks: string;
    footerRights: string;
  };
  navigation: Array<{
    label: string;
    href: string;
  }>;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
  };
  sections: {
    benefits: SectionCopy;
    services: SectionCopy;
    about: SectionCopy;
    gallery: SectionCopy;
    contact: SectionCopy;
  };
  benefits: Array<CardItem>;
  services: Array<CardItem>;
  about: {
    title: string;
    doctorName: string;
    doctorDescription: string;
    statementTitle: string;
    statementDescription: string;
    description: string;
    image: string;
    imageAlt: string;
    stats: Array<{
      value: string;
      label: string;
    }>;
  };
  gallery: Array<{
    src: string;
    alt: string;
  }>;
  contact: {
    address: string;
    phone: string;
    email: string;
    whatsapp: string;
    whatsappMessage: string;
    schedule: string[];
    mapEmbedUrl: string;
  };
  social: Array<{
    label: string;
    href: string;
  }>;
};

type SectionCopy = {
  eyebrow: string;
  title: string;
  description: string;
};

type CardItem = {
  title: string;
  description: string;
  icon: IconName;
};

export const siteConfig: SiteConfig = {
  business: {
    name: "Veterinaria Arami",
    tagline: "Clínica veterinaria en Bella Unión",
    description:
      "Atención veterinaria cercana, profesional y responsable para mascotas en Bella Unión, Uruguay.",
    logo: {
      src: "/images/logo_veterinaria_gris_violeta.svg",
      alt: "Logo de Veterinaria Arami"
    }
  },
  seo: {
    title: "Veterinaria Arami | Clínica veterinaria en Bella Unión",
    description:
      "Clínica veterinaria en Bella Unión para mascotas. Consultas, vacunación, desparasitación, farmacia veterinaria, alimentos y accesorios.",
    keywords: [
      "Veterinaria Arami",
      "veterinaria Bella Unión",
      "clínica veterinaria",
      "vacunación mascotas",
      "mascotas"
    ]
  },
  theme: {
    primary: "#6F3BB2",
    secondary: "#EFE4FA",
    accent: "#D83E8C",
    ink: "#22182B",
    muted: "#6F6578",
    surface: "#FCF7FF"
  },
  labels: {
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    primaryCta: "Consultar por WhatsApp",
    heroLocationCta: "Ver ubicación",
    whatsapp: "WhatsApp",
    galleryImage: "Imagen",
    contactMethods: "Canales de contacto",
    socialLinks: "Redes sociales",
    footerRights: "Todos los derechos reservados"
  },
  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Galería", href: "#galeria" },
    { label: "Contacto", href: "#contacto" }
  ],
  hero: {
    eyebrow: "Clínica veterinaria en Bella Unión",
    title: "Cuidado veterinario cercano para las mascotas",
    subtitle:
      "En Veterinaria Arami acompañamos la salud de tu mascota con consultas, prevención, farmacia veterinaria y orientación clara desde el primer contacto.",
    image: "/images/fachada-arami.svg",
    imageAlt: "Fachada de Veterinaria Arami en Bella Unión"
  },
  sections: {
    benefits: {
      eyebrow: "Por qué elegir Arami",
      title: "Atención clara para decidir con tranquilidad",
      description:
        "Una clínica cercana y enfocada en que cada familia entienda cómo cuidar mejor a su mascota."
    },
    services: {
      eyebrow: "Servicios",
      title: "Servicios veterinarios para todo tipo de animales",
      description:
        "Atención general, prevención y productos esenciales para el bienestar cotidiano de las mascotas."
    },
    about: {
      eyebrow: "",
      title: "Sobre nosotros",
      description: ""
    },
    gallery: {
      eyebrow: "Galería",
      title: "Conoce nuestro espacio",
      description:
        "Imágenes del local, la recepción y los productos disponibles para que puedas ubicarnos con confianza."
    },
    contact: {
      eyebrow: "Contacto",
      title: "Escribinos por WhatsApp",
      description:
        "La forma más directa de hacer una consulta, coordinar una visita o pedir orientación es por WhatsApp."
    }
  },
  benefits: [
    {
      title: "Trato cercano",
      description:
        "Escuchamos tu consulta y te orientamos con calma para que sepas qué necesita tu mascota.",
      icon: "heart"
    },
    {
      title: "Prevención y seguimiento",
      description:
        "Vacunas, desparasitación y controles ayudan a cuidar la salud antes de que aparezcan problemas.",
      icon: "shield"
    },
    {
      title: "Comunicación directa",
      description:
        "El contacto por WhatsApp hace más fácil consultar horarios, coordinar y resolver dudas.",
      icon: "message"
    }
  ],
  services: [
    {
      title: "Medicina general",
      description:
        "Evaluación clínica orientada al diagnóstico, tratamiento y seguimiento de mascotas en general.",
      icon: "cross"
    },
    {
      title: "Consultas veterinarias",
      description:
        "Atención para controles, síntomas, dudas de salud y recomendaciones de cuidado diario.",
      icon: "stethoscope"
    },
    {
      title: "Vacunación",
      description:
        "Aplicación y orientación sobre esquemas de vacunación según etapa y necesidad.",
      icon: "syringe"
    },
    {
      title: "Desparasitación",
      description:
        "Prevención y control de parásitos internos y externos con indicación profesional.",
      icon: "shield"
    },
    {
      title: "Farmacia veterinaria",
      description:
        "Productos veterinarios seleccionados para acompañar tratamientos y cuidados preventivos.",
      icon: "pill"
    },
    {
      title: "Alimentos y accesorios para mascotas",
      description:
        "Opciones prácticas para el cuidado cotidiano, bienestar y alimentación de mascotas en general.",
      icon: "star"
    }
  ],
  about: {
    title: "",
    doctorName: "Dra. Tamara Gómez",
    doctorDescription:
      "Atención veterinaria cercana, responsable y clara para acompañar la salud de cada mascota y orientar a su familia en cada consulta.",
    statementTitle: "Cuidar también es explicar bien",
    statementDescription:
      "Un espacio pensado para atender con calma, claridad y compromiso profesional.",
    description:
      "En Veterinaria Arami buscamos que cada consulta sea un momento de confianza, donde puedas entender qué necesita tu mascota y cómo acompañarla mejor.",
    image: "/images/recepcion-arami.svg",
    imageAlt: "Recepción de Veterinaria Arami",
    stats: []
  },
  gallery: [
    {
      src: "/images/fachada-arami.svg",
      alt: "Fachada de Veterinaria Arami"
    },
    {
      src: "/images/recepcion-arami.svg",
      alt: "Recepción de Veterinaria Arami"
    },
    {
      src: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=900&q=80",
      alt: "Productos de farmacia veterinaria"
    },
    {
      src: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80",
      alt: "Mascota recibiendo atención veterinaria"
    }
  ],
  contact: {
    address: "Bella Unión, Artigas, Uruguay",
    phone: "+598 99 123 456",
    email: "contacto@veterinariaarami.com",
    whatsapp: "59899123456",
    whatsappMessage: "Hola Veterinaria Arami, quiero hacer una consulta.",
    schedule: ["Lunes a viernes: 9:00 a 18:00", "Sábados: 9:00 a 13:00"],
    mapEmbedUrl:
      "https://www.google.com/maps?q=Bella%20Uni%C3%B3n%2C%20Artigas%2C%20Uruguay&output=embed"
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" }
  ]
};

export const getWhatsappUrl = () => {
  const encodedMessage = encodeURIComponent(siteConfig.contact.whatsappMessage);
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodedMessage}`;
};
