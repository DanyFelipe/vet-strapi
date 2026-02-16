// src/features/home/services/home.service.ts
"use cache";
import { cacheLife } from 'next/cache'
import { ApiError } from "@/lib/errors/ApiError";
import { fetcher } from "@/services/api";
import { HomeData } from "../types";
import { env } from "@/lib/config/env";

export async function fetchHomeData(): Promise<HomeData> {
  cacheLife({ stale: 300 })
  const res = await fetcher("/home?populate[hero][populate]=cover&populate[services][populate][cards][populate]=*&populate[team][populate][cards][populate]=*")

  console.log("Respuesta de Strapi:", JSON.stringify(res, null, 2));

  const data = res?.data;
  if (!data) {
    throw new ApiError("No se encontraron datos de Home en Strapi", 404, "/home");
  }

  const hero = {
    title: data.hero.title,
    description: data.hero.description,
    image: data.hero.cover
      ? {
        url: data.hero.cover.url.startsWith('http')
          ? data.hero.cover.url
          : `${env.api.mediaUrl}${data.hero.cover.url}`,
        alternativeText: data.hero.cover.alternativeText || "",
      }
      : undefined,
  };

  const services = {
    id: data.services.id.toString(),
    title: data.services.title,
    subtitle: data.services.subtitle,
    description: data.services.description,
    cards: data.services.cards.map((card: any) => ({
      id: card.id.toString(),
      title: card.title,
      description: card.description,
      image: card.image
        ? {
          url: card.image.url.startsWith('http')
            ? card.image.url
            : `${env.api.mediaUrl}${card.image.url}`,
          alternativeText: card.image.alternativeText || "",
        }
        : undefined,
    })),
  };

  const team = {
    title: data.team.title,
    cards: data.team.cards.map((card: any) => ({
      id: card.id.toString(),
      name: card.name,
      profession: card.profession,
      photo: card.photo
        ? {
          url: card.photo.url.startsWith('http')
            ? card.photo.url
            : `${env.api.mediaUrl}${card.photo.url}`,
          alternativeText: card.photo.alternativeText || "",
        }
        : undefined,
    })),
  };

  return { hero, services, team };
}

