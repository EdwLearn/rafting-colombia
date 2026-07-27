import type { Metadata } from "next"
import { routes, getRouteBySlug } from "@/data/routes"
import RouteClientPage from "./RouteClientPage"

interface RoutePageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return routes.map((route) => ({
    slug: route.slug,
  }))
}

export async function generateMetadata({ params }: RoutePageProps): Promise<Metadata> {
  const route = getRouteBySlug(params.slug)

  if (!route) {
    return {
      title: "Route Not Found",
    }
  }

  return {
    title: `${route.name} - Rafting Experience Colombia`,
    description: route.shortDescription,
    openGraph: {
      title: route.name,
      description: route.shortDescription,
      images: [route.heroImage],
    },
  }
}

export default function RoutePage({ params }: RoutePageProps) {
  return <RouteClientPage params={params} />
}
