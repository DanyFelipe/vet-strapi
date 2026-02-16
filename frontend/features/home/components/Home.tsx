import Hero from "./Hero";
import Services from "./Services";
import Team from "./Team";

import { fetchHomeData } from "../services/home.service";

interface Props { }

export default async function Home(props: Props) {
  const home = await fetchHomeData();

  if (!home) {
    return <p className="text-center py-20">No hay datos disponibles</p>;
  }

  return (
    <main>
      <Hero hero={home.hero} />
      <Services services={home.services} />
      <Team team={home.team} />

    </main>
  );
}
