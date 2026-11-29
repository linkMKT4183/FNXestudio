/**
 * Qué hace FNX Consultoría, escrito desde lo que el cliente quiere resolver.
 * Ocho servicios agrupados en cuatro necesidades. Solo lo público: los importes y los criterios internos no van en
 * el repositorio.
 */
export interface Linea {
  n: string;
  titulo: string;
  para: string;
  items: string[];
}

export interface Frente {
  id: string;
  /** Lo que el cliente quiere resolver, en sus palabras. */
  titulo: string;
  lineas: Linea[];
}

export const FRENTES: Frente[] = [
  {
    id: "estrategia",
    titulo: "Ordenar tu empresa",
    lineas: [
      {
        n: "01",
        titulo: "Consultoría empresarial",
        para: "Emprendedores, pymes y organizaciones",
        items: [
          "Revisamos cómo funciona tu empresa y dónde se te van los costos.",
          "Armamos tu modelo de negocio y tu plan.",
          "Reorganizamos y te acompañamos mientras lo aplicás.",
        ],
      },
      {
        n: "08",
        titulo: "Capacitación y mentoría",
        para: "Emprendedores, empresas e instituciones",
        items: [
          "Una consulta o mentoría para destrabar una decisión.",
          "Talleres para que tu equipo trabaje mejor.",
          "Manuales para que todo quede documentado.",
        ],
      },
    ],
  },
  {
    id: "proyectos",
    titulo: "Planificar y ejecutar un proyecto",
    lineas: [
      {
        n: "02",
        titulo: "Dirección y gestión de proyectos",
        para: "Empresas, inversores y desarrolladores",
        items: [
          "Evaluamos si tu proyecto es viable, cuánto cuesta y en cuánto tiempo.",
          "Elegimos y coordinamos proveedores y equipos.",
          "Lo dirigimos hasta que está funcionando.",
        ],
      },
      {
        n: "05",
        titulo: "Proyectos de inversión",
        para: "Inversores, empresarios y emprendedores",
        items: [
          "Calculamos cuánto hay que invertir y armamos las proyecciones económicas.",
          "Preparamos la presentación para inversores.",
          "Seguimos la ejecución para que se cumpla lo planificado.",
        ],
      },
    ],
  },
  {
    id: "mercados",
    titulo: "Conseguir clientes y alianzas",
    lineas: [
      {
        n: "04",
        titulo: "Desarrollo y representación comercial",
        para: "Empresas y fabricantes nacionales e internacionales",
        items: [
          "Investigamos tu mercado, tus canales y tus proveedores.",
          "Representamos tu marca y buscamos clientes B2B.",
          "Negociamos y armamos alianzas estratégicas.",
        ],
      },
      {
        n: "06",
        titulo: "Relaciones empresariales e institucionales",
        para: "Empresas, asociaciones e instituciones",
        items: [
          "Te vinculamos con empresas, cámaras e instituciones.",
          "Armamos convenios de colaboración.",
          "Representamos a tu organización, junto a especialistas regulatorios cuando hace falta.",
        ],
      },
    ],
  },
  {
    id: "sectores",
    titulo: "Si tu rubro es el campo o el cannabis y cáñamo",
    lineas: [
      {
        n: "03",
        titulo: "Agro y agroindustria",
        para: "Productores, fincas y empresas agrícolas",
        items: [
          "Evaluamos tu unidad productiva y dónde mejorarla.",
          "Planificamos infraestructura, tecnificación y riego.",
          "Ordenamos el equipamiento y el uso de recursos.",
        ],
      },
      {
        n: "07",
        titulo: "Cannabis y cáñamo",
        para: "Empresas y organizaciones, dentro del marco legal aplicable",
        items: [
          "Evaluamos tu proyecto y lo planificamos como empresa.",
          "Coordinamos lo regulatorio y lo documental, con profesionales habilitados.",
          "Ordenamos la trazabilidad y la organización.",
        ],
      },
    ],
  },
];
