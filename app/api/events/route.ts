import { NextRequest, NextResponse } from "next/server";

// Mock events Buenos Aires - reemplazar con Eventbrite API en producción
// https://www.eventbrite.com/platform/api#/reference/event/list/list-events-by-organization
const MOCK_EVENTS = [
  { id: "e1", type: "event", title: "Feria del Libro Buenos Aires 2025", description: "La feria de libros más importante de América Latina. Presentaciones, debates literarios y lanzamientos.", cover: null, city: "Buenos Aires", date: "2025-04-24", venue: "La Rural", categories: ["Literatura", "Cultura"], link: "https://www.el-libro.org.ar" },
  { id: "e2", type: "event", title: "Ciclo de Cine Arte: Nouvelle Vague", description: "Retrospectiva completa del cine francés de los años 60. Godard, Truffaut, Varda y más.", cover: null, city: "Buenos Aires", date: "2025-03-15", venue: "MALBA", categories: ["Cine", "Arte"], link: "https://malba.org.ar" },
  { id: "e3", type: "event", title: "Exposición: Xul Solar — Mundos Posibles", description: "La obra más completa del pintor visionario argentino. Pinturas, acuarelas y objetos personales.", cover: null, city: "Buenos Aires", date: "2025-03-20", venue: "Museo Xul Solar", categories: ["Arte", "Exposición"], link: "https://xulsolar.org.ar" },
  { id: "e4", type: "event", title: "TEDx Buenos Aires: Inteligencia y Creatividad", description: "Charlas sobre el futuro de la creatividad humana en la era de la inteligencia artificial.", cover: null, city: "Buenos Aires", date: "2025-04-05", venue: "Teatro Gran Rex", categories: ["Tecnología", "Filosofía"], link: "#" },
  { id: "e5", type: "event", title: "Concierto: Música de Cámara Contemporánea", description: "Obras de compositores latinoamericanos contemporáneos. Estreno de tres piezas inéditas.", cover: null, city: "Buenos Aires", date: "2025-03-28", venue: "Teatro Colón", categories: ["Música", "Clásico"], link: "https://teatrocolon.org.ar" },
  { id: "e6", type: "event", title: "Workshop: Escritura Creativa — Método Lispector", description: "Taller intensivo de escritura basado en los métodos narrativos de Clarice Lispector.", cover: null, city: "Buenos Aires", date: "2025-04-10", venue: "Centro Cultural Borges", categories: ["Literatura", "Workshop"], link: "#" },
  { id: "e7", type: "event", title: "Debate: Filosofía y Política en el Siglo XXI", description: "Panel con filósofos y pensadores sobre los desafíos políticos contemporáneos.", cover: null, city: "Buenos Aires", date: "2025-04-02", venue: "Biblioteca Nacional", categories: ["Filosofía", "Política"], link: "https://bn.gov.ar" },
  { id: "e8", type: "event", title: "Exposición: Arte Digital y Realidad Virtual", description: "Instalaciones interactivas que exploran el límite entre lo físico y lo digital.", cover: null, city: "Buenos Aires", date: "2025-03-25", venue: "Centro Cultural Recoleta", categories: ["Arte", "Tecnología"], link: "https://centroculturalrecoleta.org" },
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const city = searchParams.get("city") || "Buenos Aires";

  // TODO: Reemplazar con llamada real a Eventbrite:
  // const res = await fetch(`https://www.eventbriteapi.com/v3/events/search/?location.address=${city}&token=${process.env.EVENTBRITE_TOKEN}`)

  const filtered = MOCK_EVENTS.filter((e) =>
    e.city.toLowerCase().includes(city.toLowerCase())
  );
  return NextResponse.json(filtered);
}
