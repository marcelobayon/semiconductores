import type { Locale } from "@/lib/i18n";

type L = Record<Locale, string>;

export interface HubSection {
  heading: L;
  body: L;
}

export interface SelectionParam {
  name: L;
  why: L;
}

export interface HubSource {
  label: string;
  publisher: string;
  url: string;
  type: string; // e.g. "Design reference", "Application note", "Datasheet", "Textbook"
}

/**
 * A technical category hub: an editorial, SEO-oriented page that explains a
 * component category and connects the reader to components, comparison, and
 * sourcing. Reusable for MOSFETs, MLCCs, etc. — add another entry.
 *
 * `slug` is localized per locale so the Spanish URL is a real Spanish slug.
 * `catalogCategorySlug` links to the catalog's browse listing for the same
 * family (component discovery), which is separate from this editorial hub.
 */
export interface CategoryHub {
  key: string;
  slug: L;
  catalogCategorySlug?: string;
  title: L;
  description: L;
  h1: L;
  intro: L;
  overview: HubSection[];
  selectionIntro: L;
  selection: SelectionParam[];
  selectionNote: L;
  applications: L[];
  discovery: L; // honest framing of component records
  relatedComponents: string[]; // catalog slugs
  relatedGuides: string[]; // guide en-slugs
  sourcingNote: L;
  sources: HubSource[];
  publishedAt: string;
  lastReviewedAt: string;
}

const EDITOR_ORG = "Semiconductores.net";

export const categoryHubs: CategoryHub[] = [
  {
    key: "operational-amplifiers",
    slug: { en: "operational-amplifiers", es: "amplificadores-operacionales" },
    catalogCategorySlug: "amplifiers",
    title: {
      en: "Operational Amplifiers — Selection Guide & Components",
      es: "Amplificadores Operacionales — Guía de Selección y Componentes",
    },
    description: {
      en: "What operational amplifiers are, how to choose one (gain-bandwidth, slew rate, offset, rail-to-rail), typical applications, and op-amp components you can look up and source.",
      es: "Qué son los amplificadores operacionales, cómo elegir uno (producto ganancia-ancho de banda, slew rate, offset, rail-to-rail), aplicaciones típicas y componentes op-amp que puedes consultar y abastecer.",
    },
    h1: { en: "Operational Amplifiers", es: "Amplificadores Operacionales" },
    intro: {
      en: "An operational amplifier (op-amp) is a high-gain, DC-coupled differential voltage amplifier — one of the most widely used analog building blocks. With external feedback it performs amplification, buffering, filtering, and signal conditioning. This hub explains what op-amps do, the parameters that matter when selecting one, and links to op-amp components, a cross-reference tool, and a sourcing request.",
      es: "Un amplificador operacional (op-amp) es un amplificador diferencial de voltaje de alta ganancia y acoplado en DC — uno de los bloques analógicos más usados. Con realimentación externa realiza amplificación, buffering, filtrado y acondicionamiento de señal. Este centro explica qué hacen los op-amp, los parámetros que importan al elegir uno, y enlaza a componentes op-amp, una herramienta de referencia cruzada y una solicitud de abastecimiento.",
    },
    overview: [
      {
        heading: { en: "What an op-amp does", es: "Qué hace un op-amp" },
        body: {
          en: "An op-amp has two inputs — inverting (−) and non-inverting (+) — and one output. It amplifies the difference between the two inputs by a very large open-loop gain. In almost every practical circuit, negative feedback sets a precise, predictable closed-loop gain, so that gain depends mainly on external resistors rather than on the device itself.",
          es: "Un op-amp tiene dos entradas — inversora (−) y no inversora (+) — y una salida. Amplifica la diferencia entre ambas entradas por una ganancia en lazo abierto muy grande. En casi todo circuito práctico, la realimentación negativa fija una ganancia en lazo cerrado precisa y predecible, de modo que esa ganancia depende principalmente de resistencias externas y no del dispositivo en sí.",
        },
      },
      {
        heading: { en: "Common configurations", es: "Configuraciones comunes" },
        body: {
          en: "Three configurations cover most uses. A non-inverting amplifier has a gain of 1 + Rf/Rg and a high input impedance. An inverting amplifier has a gain of −Rf/Rin and a virtual-ground input. A voltage follower (buffer) has unity gain and very high input impedance, used to isolate a high-impedance source from a load.",
          es: "Tres configuraciones cubren la mayoría de los usos. Un amplificador no inversor tiene una ganancia de 1 + Rf/Rg y alta impedancia de entrada. Un amplificador inversor tiene una ganancia de −Rf/Rin y una entrada en tierra virtual. Un seguidor de voltaje (buffer) tiene ganancia unitaria y muy alta impedancia de entrada, usado para aislar una fuente de alta impedancia de una carga.",
        },
      },
      {
        heading: { en: "Ideal versus practical", es: "Ideal frente a práctico" },
        body: {
          en: "An ideal op-amp has infinite gain and bandwidth, infinite input impedance, zero output impedance, and no offset. Real devices have finite gain-bandwidth, a slew-rate limit, input offset voltage, input bias current, noise, and limited output swing. The selection parameters below exist to quantify those departures from ideal so you can match a device to a circuit.",
          es: "Un op-amp ideal tiene ganancia y ancho de banda infinitos, impedancia de entrada infinita, impedancia de salida cero y sin offset. Los dispositivos reales tienen un producto ganancia-ancho de banda finito, un límite de slew rate, voltaje de offset de entrada, corriente de polarización de entrada, ruido y excursión de salida limitada. Los parámetros de selección de abajo cuantifican esas desviaciones del ideal para poder ajustar un dispositivo a un circuito.",
        },
      },
    ],
    selectionIntro: {
      en: "These are the parameters engineers evaluate when choosing an op-amp. Which ones dominate depends on the application.",
      es: "Estos son los parámetros que los ingenieros evalúan al elegir un op-amp. Cuáles dominan depende de la aplicación.",
    },
    selection: [
      {
        name: { en: "Supply voltage & range", es: "Voltaje de alimentación y rango" },
        why: {
          en: "Sets the rails the op-amp can run from (single- or dual-supply) and must match your system voltage.",
          es: "Define los rieles desde los que el op-amp puede operar (alimentación simple o dual) y debe coincidir con el voltaje de tu sistema.",
        },
      },
      {
        name: { en: "Input common-mode range", es: "Rango de modo común de entrada" },
        why: {
          en: "The input-voltage span over which the op-amp behaves correctly; signals outside it cause errors or phase reversal.",
          es: "El rango de voltaje de entrada en el que el op-amp se comporta correctamente; señales fuera de él causan errores o inversión de fase.",
        },
      },
      {
        name: { en: "Output voltage swing (rail-to-rail)", es: "Excursión de salida (rail-to-rail)" },
        why: {
          en: "How close the output can get to the supply rails. Rail-to-rail output maximizes dynamic range at low supply voltages.",
          es: "Qué tan cerca puede llegar la salida a los rieles de alimentación. La salida rail-to-rail maximiza el rango dinámico con bajos voltajes de alimentación.",
        },
      },
      {
        name: { en: "Gain-bandwidth product (GBW)", es: "Producto ganancia-ancho de banda (GBW)" },
        why: {
          en: "For a compensated op-amp, closed-loop bandwidth ≈ GBW ÷ closed-loop gain — so GBW sets how much bandwidth remains at your chosen gain.",
          es: "Para un op-amp compensado, el ancho de banda en lazo cerrado ≈ GBW ÷ ganancia en lazo cerrado — así que el GBW define cuánto ancho de banda queda a la ganancia elegida.",
        },
      },
      {
        name: { en: "Slew rate", es: "Slew rate" },
        why: {
          en: "The maximum rate of output change (V/µs). It limits large-signal bandwidth and distorts signals that demand a faster edge than the device can deliver.",
          es: "La tasa máxima de cambio de la salida (V/µs). Limita el ancho de banda de gran señal y distorsiona señales que exigen un flanco más rápido del que el dispositivo puede entregar.",
        },
      },
      {
        name: { en: "Input offset voltage", es: "Voltaje de offset de entrada" },
        why: {
          en: "A small DC error between the inputs that adds directly to your signal; critical in precision DC and high-gain designs.",
          es: "Un pequeño error en DC entre las entradas que se suma directamente a tu señal; crítico en diseños de precisión en DC y de alta ganancia.",
        },
      },
      {
        name: { en: "Input bias current", es: "Corriente de polarización de entrada" },
        why: {
          en: "The small current drawn by the inputs; it creates voltage errors across source impedance, so it matters most with high-impedance sources.",
          es: "La pequeña corriente que toman las entradas; crea errores de voltaje sobre la impedancia de fuente, por lo que importa más con fuentes de alta impedancia.",
        },
      },
      {
        name: { en: "Input noise", es: "Ruido de entrada" },
        why: {
          en: "Voltage- and current-noise density set the noise floor; important in low-level sensor and audio signal chains.",
          es: "La densidad de ruido de voltaje y de corriente fija el piso de ruido; importante en cadenas de señal de bajo nivel para sensores y audio.",
        },
      },
      {
        name: { en: "Quiescent current", es: "Corriente en reposo" },
        why: {
          en: "The current the op-amp draws with no load; a key trade-off against speed and noise in battery-powered designs.",
          es: "La corriente que el op-amp consume sin carga; un compromiso clave frente a velocidad y ruido en diseños alimentados por batería.",
        },
      },
      {
        name: { en: "Channels, package & temperature range", es: "Canales, encapsulado y rango de temperatura" },
        why: {
          en: "Single, dual, or quad parts affect board area and matching; the package and temperature grade determine assembly, thermal behavior, and rated environment.",
          es: "Piezas simples, dobles o cuádruples afectan el área de placa y el emparejamiento; el encapsulado y el grado de temperatura determinan el ensamblaje, el comportamiento térmico y el entorno nominal.",
        },
      },
    ],
    selectionNote: {
      en: "No single parameter decides suitability. A precision DC measurement weighs offset voltage and bias current; an audio or high-speed stage weighs gain-bandwidth, slew rate, and noise. Always confirm values against the manufacturer datasheet at your actual operating conditions.",
      es: "Ningún parámetro decide por sí solo la idoneidad. Una medición de precisión en DC pondera el offset y la corriente de polarización; una etapa de audio o de alta velocidad pondera el GBW, el slew rate y el ruido. Confirma siempre los valores con la hoja de datos del fabricante en tus condiciones reales de operación.",
    },
    applications: [
      { en: "Signal conditioning — scaling and level-shifting sensor outputs", es: "Acondicionamiento de señal — escalado y desplazamiento de nivel de salidas de sensores" },
      { en: "Sensor interfaces — bridge, photodiode, and thermocouple front-ends", es: "Interfaces de sensores — etapas de entrada para puentes, fotodiodos y termopares" },
      { en: "Active filters — low-, high-, and band-pass without inductors", es: "Filtros activos — paso bajo, alto y banda sin inductores" },
      { en: "Audio circuits — preamplifiers and line drivers", es: "Circuitos de audio — preamplificadores y controladores de línea" },
      { en: "Instrumentation & measurement — precision gain and difference amplifiers", es: "Instrumentación y medición — ganancia de precisión y amplificadores de diferencia" },
      { en: "Industrial electronics — 4–20 mA loops and control-signal buffering", es: "Electrónica industrial — lazos de 4–20 mA y buffering de señales de control" },
      { en: "Analog signal processing — summing, integration, and comparison", es: "Procesamiento analógico de señal — suma, integración y comparación" },
    ],
    discovery: {
      en: "The component records linked below are curated demonstration data with provenance on every value — they are not live inventory, pricing, or supplier offers. Use them to see how the category connects to specific parts; confirm all specifications against the manufacturer datasheet before designing in a part.",
      es: "Los registros de componentes enlazados abajo son datos de demostración curados con procedencia en cada valor — no son inventario en vivo, precios ni ofertas de proveedores. Úsalos para ver cómo la categoría se conecta con piezas específicas; confirma todas las especificaciones con la hoja de datos del fabricante antes de diseñar con una pieza.",
    },
    relatedComponents: ["lm358p"],
    relatedGuides: ["what-is-an-operational-amplifier"],
    sourcingNote: {
      en: "Need to source op-amps? Submit a sourcing request and we route qualified requests to suppliers. Semiconductores.net is a discovery and sourcing intermediary — it does not hold inventory or sell components directly.",
      es: "¿Necesitas abastecer op-amps? Envía una solicitud de abastecimiento y dirigimos las solicitudes calificadas a proveedores. Semiconductores.net es un intermediario de descubrimiento y abastecimiento — no mantiene inventario ni vende componentes directamente.",
    },
    sources: [
      { label: "Op Amps for Everyone (Design Reference, SLOD006)", publisher: "Texas Instruments", url: "https://www.ti.com/lit/pdf/slod006", type: "Design reference" },
      { label: "Analog Engineer's Circuit Cookbook: Op Amps (SLYY137)", publisher: "Texas Instruments", url: "https://www.ti.com/lit/pdf/slyy137", type: "Design reference" },
      { label: "AN-20: An Applications Guide for Op Amps (SNOA621)", publisher: "Texas Instruments", url: "https://www.ti.com/lit/pdf/snoa621", type: "Application note" },
      { label: "Op Amp Applications Handbook (Walt Jung, ed.)", publisher: "Analog Devices", url: "https://www.analog.com/en/resources/technical-books/op-amp-applications-handbook.html", type: "Reference book" },
      { label: "The Art of Electronics, 3rd ed., Ch. 4", publisher: "Horowitz & Hill, Cambridge University Press", url: "https://artofelectronics.net/", type: "Textbook" },
    ],
    publishedAt: "2026-11-28",
    lastReviewedAt: "2026-11-28",
  },
  {
    key: "mosfets",
    slug: { en: "mosfets", es: "mosfets" },
    catalogCategorySlug: "mosfets",
    title: {
      en: "MOSFETs — Selection Guide & Components",
      es: "MOSFETs — Guía de Selección y Componentes",
    },
    description: {
      en: "What a MOSFET is, enhancement vs depletion and N- vs P-channel, switching and power uses, the parameters that matter (V_DS, I_D, R_DS(on), gate charge, V_GS(th)), and MOSFET components you can look up and source.",
      es: "Qué es un MOSFET, enriquecimiento frente a empobrecimiento y canal N frente a canal P, usos en conmutación y potencia, los parámetros que importan (V_DS, I_D, R_DS(on), carga de puerta, V_GS(th)) y componentes MOSFET que puedes consultar y abastecer.",
    },
    h1: { en: "MOSFETs", es: "MOSFETs" },
    intro: {
      en: "A MOSFET (metal-oxide-semiconductor field-effect transistor) is a voltage-controlled switch and amplifier — the dominant device for power switching, motor control, and logic. A small gate voltage controls a much larger drain current while drawing almost no steady gate current. This hub explains how MOSFETs work, the parameters that decide which one to use, and links to MOSFET components, a cross-reference tool, and a sourcing request.",
      es: "Un MOSFET (transistor de efecto de campo de metal-óxido-semiconductor) es un interruptor y amplificador controlado por voltaje — el dispositivo dominante para conmutación de potencia, control de motores y lógica. Un pequeño voltaje de puerta controla una corriente de drenaje mucho mayor sin apenas consumir corriente de puerta en estado estable. Este centro explica cómo funcionan los MOSFET, los parámetros que deciden cuál usar, y enlaza a componentes MOSFET, una herramienta de referencia cruzada y una solicitud de abastecimiento.",
    },
    overview: [
      {
        heading: { en: "What a MOSFET is", es: "Qué es un MOSFET" },
        body: {
          en: "A MOSFET has three terminals — gate, drain, and source. The gate-to-source voltage (V_GS) controls how strongly the channel between drain and source conducts. Because the gate is insulated by a thin oxide, it draws essentially no steady current, so the device is controlled by voltage rather than current. That makes MOSFETs efficient, fast switches and the default power-switching device in modern electronics.",
          es: "Un MOSFET tiene tres terminales — puerta, drenaje y fuente. El voltaje de puerta a fuente (V_GS) controla con qué intensidad conduce el canal entre drenaje y fuente. Como la puerta está aislada por un óxido delgado, prácticamente no consume corriente en estado estable, así que el dispositivo se controla por voltaje y no por corriente. Eso hace de los MOSFET interruptores eficientes y rápidos, y el dispositivo de conmutación de potencia por defecto en la electrónica moderna.",
        },
      },
      {
        heading: { en: "Enhancement versus depletion mode", es: "Modo de enriquecimiento frente a empobrecimiento" },
        body: {
          en: "Enhancement-mode MOSFETs are off with zero gate-source voltage and turn on as V_GS rises past the threshold — by far the most common type, used in nearly all switching. Depletion-mode MOSFETs conduct at zero V_GS and are turned off by reverse gate bias; they are comparatively rare. If a datasheet does not say otherwise, assume enhancement mode.",
          es: "Los MOSFET de enriquecimiento están apagados con voltaje puerta-fuente cero y se encienden cuando V_GS supera el umbral — con mucho el tipo más común, usado en casi toda la conmutación. Los MOSFET de empobrecimiento conducen con V_GS cero y se apagan con polarización inversa de puerta; son comparativamente raros. Si una hoja de datos no dice lo contrario, supón modo de enriquecimiento.",
        },
      },
      {
        heading: { en: "N-channel versus P-channel", es: "Canal N frente a canal P" },
        body: {
          en: "N-channel MOSFETs conduct when the gate is driven positive relative to the source; they have lower on-resistance for a given die size and are preferred for efficiency, usually placed on the low side (source to ground). P-channel MOSFETs turn on when the gate is pulled below the source and simplify high-side switching, at the cost of higher on-resistance. Many designs use an N-channel device with a gate driver instead of a P-channel part.",
          es: "Los MOSFET de canal N conducen cuando la puerta se lleva a un valor positivo respecto a la fuente; tienen menor resistencia de encendido para un mismo tamaño de pastilla y se prefieren por eficiencia, normalmente en el lado bajo (fuente a tierra). Los MOSFET de canal P se encienden cuando la puerta se lleva por debajo de la fuente y simplifican la conmutación del lado alto, a costa de una mayor resistencia de encendido. Muchos diseños usan un dispositivo de canal N con un controlador de puerta en lugar de una pieza de canal P.",
        },
      },
    ],
    selectionIntro: {
      en: "These are the parameters engineers evaluate when choosing a MOSFET. For switching, the gate-drive conditions matter as much as the raw numbers.",
      es: "Estos son los parámetros que los ingenieros evalúan al elegir un MOSFET. En conmutación, las condiciones de excitación de puerta importan tanto como los números por sí solos.",
    },
    selection: [
      { name: { en: "Drain-source voltage (V_DS)", es: "Voltaje drenaje-fuente (V_DS)" }, why: { en: "The maximum voltage the device can block between drain and source. Choose a rating with margin above your bus voltage, including switching spikes.", es: "El voltaje máximo que el dispositivo puede bloquear entre drenaje y fuente. Elige un valor nominal con margen sobre tu voltaje de bus, incluyendo los picos de conmutación." } },
      { name: { en: "Continuous drain current (I_D)", es: "Corriente continua de drenaje (I_D)" }, why: { en: "The maximum continuous current, specified at a case temperature. The usable current in your design is almost always lower, set by thermal limits — treat the datasheet number as a ceiling, not an operating point.", es: "La corriente continua máxima, especificada a una temperatura de encapsulado. La corriente utilizable en tu diseño casi siempre es menor, limitada por la temperatura — trata el número de la hoja de datos como un techo, no como un punto de operación." } },
      { name: { en: "On-resistance (R_DS(on))", es: "Resistencia de encendido (R_DS(on))" }, why: { en: "The drain-source resistance when fully on, specified at a given V_GS. It sets conduction loss (I squared times R_DS(on)) and therefore efficiency and heat. Always read it at the gate voltage you will actually apply.", es: "La resistencia drenaje-fuente cuando está totalmente encendido, especificada a un V_GS dado. Fija la pérdida de conducción (I al cuadrado por R_DS(on)) y, por tanto, la eficiencia y el calor. Léela siempre al voltaje de puerta que realmente vas a aplicar." } },
      { name: { en: "Gate charge (Q_g)", es: "Carga de puerta (Q_g)" }, why: { en: "The charge needed to switch the gate. It sets switching speed and gate-driver current and dominates switching loss at high frequency. Lower R_DS(on) parts usually have higher gate charge — a trade-off.", es: "La carga necesaria para conmutar la puerta. Fija la velocidad de conmutación y la corriente del controlador de puerta, y domina la pérdida de conmutación a alta frecuencia. Las piezas con menor R_DS(on) suelen tener mayor carga de puerta — un compromiso." } },
      { name: { en: "Gate threshold voltage (V_GS(th))", es: "Voltaje de umbral de puerta (V_GS(th))" }, why: { en: "The gate-source voltage at which the device just begins to conduct a tiny current — NOT the voltage needed to fully turn it on. For switching you drive V_GS well above threshold; a logic-level MOSFET is specified fully on at 4.5–5 V, while a standard part may need 10 V. Never select a switch on V_GS(th) alone — size it by R_DS(on) at your actual gate voltage.", es: "El voltaje puerta-fuente al que el dispositivo apenas empieza a conducir una corriente mínima — NO el voltaje necesario para encenderlo del todo. Para conmutar, se excita V_GS bastante por encima del umbral; un MOSFET de nivel lógico se especifica totalmente encendido a 4,5–5 V, mientras que una pieza estándar puede necesitar 10 V. Nunca elijas un interruptor solo por V_GS(th) — dimensiónalo por R_DS(on) a tu voltaje de puerta real." } },
      { name: { en: "Power dissipation & thermal", es: "Disipación de potencia y térmica" }, why: { en: "Conduction and switching losses become heat. Thermal resistance and the package set how much power the device can dissipate before exceeding its maximum junction temperature; most real current limits are thermal.", es: "Las pérdidas de conducción y conmutación se convierten en calor. La resistencia térmica y el encapsulado definen cuánta potencia puede disipar el dispositivo antes de superar su temperatura de unión máxima; la mayoría de los límites reales de corriente son térmicos." } },
      { name: { en: "Package", es: "Encapsulado" }, why: { en: "Through-hole (e.g. TO-220) or surface-mount; the package determines assembly, current capability, and how heat leaves the die.", es: "De orificio pasante (p. ej. TO-220) o de montaje superficial; el encapsulado determina el ensamblaje, la capacidad de corriente y cómo sale el calor de la pastilla." } },
    ],
    selectionNote: {
      en: "No single parameter decides suitability — and gate threshold voltage in particular does not. A switching design is defined by V_DS margin, R_DS(on) at the available gate drive, gate charge at the switching frequency, and the thermal path. Always confirm values against the manufacturer datasheet at your operating conditions.",
      es: "Ningún parámetro decide por sí solo la idoneidad — y el voltaje de umbral de puerta en particular no lo hace. Un diseño de conmutación se define por el margen de V_DS, la R_DS(on) a la excitación de puerta disponible, la carga de puerta a la frecuencia de conmutación y el camino térmico. Confirma siempre los valores con la hoja de datos del fabricante en tus condiciones de operación.",
    },
    applications: [
      { en: "Switching power supplies (buck, boost, SMPS)", es: "Fuentes conmutadas (buck, boost, SMPS)" },
      { en: "Motor control and H-bridges (BLDC, brushed, stepper)", es: "Control de motores y puentes H (BLDC, con escobillas, paso a paso)" },
      { en: "Load switches and power sequencing", es: "Interruptores de carga y secuenciación de alimentación" },
      { en: "Battery management and protection", es: "Gestión y protección de baterías" },
      { en: "Class-D audio and PWM amplifiers", es: "Audio clase D y amplificadores PWM" },
      { en: "Logic-driven loads — relays, solenoids, LEDs", es: "Cargas controladas por lógica — relés, solenoides, LED" },
    ],
    discovery: {
      en: "The component records linked below are curated demonstration data with provenance on every value — they are not live inventory, pricing, or supplier offers. Use them to see how the category connects to specific parts; confirm all specifications against the manufacturer datasheet before designing in a part.",
      es: "Los registros de componentes enlazados abajo son datos de demostración curados con procedencia en cada valor — no son inventario en vivo, precios ni ofertas de proveedores. Úsalos para ver cómo la categoría se conecta con piezas específicas; confirma todas las especificaciones con la hoja de datos del fabricante antes de diseñar con una pieza.",
    },
    relatedComponents: ["irlz44n"],
    relatedGuides: ["what-is-a-mosfet"],
    sourcingNote: {
      en: "Need to source MOSFETs? Submit a sourcing request and we route qualified requests to suppliers. Semiconductores.net is a discovery and sourcing intermediary — it does not hold inventory or sell components directly.",
      es: "¿Necesitas abastecer MOSFETs? Envía una solicitud de abastecimiento y dirigimos las solicitudes calificadas a proveedores. Semiconductores.net es un intermediario de descubrimiento y abastecimiento — no mantiene inventario ni vende componentes directamente.",
    },
    sources: [
      { label: "AN-558: Introduction to Power MOSFETs and Their Applications (SNVA008)", publisher: "Texas Instruments", url: "https://www.ti.com/lit/pdf/snva008", type: "Application note" },
      { label: "AN-9010: MOSFET Basics", publisher: "onsemi", url: "https://www.onsemi.com/pub/Collateral/AN-9010.pdf", type: "Application note" },
      { label: "AN605: Power MOSFET Basics — Understanding MOSFET Characteristics", publisher: "Vishay Siliconix", url: "https://www.vishay.com/docs/71933/71933.pdf", type: "Application note" },
      { label: "IRLZ44N datasheet", publisher: "Infineon", url: "https://www.infineon.com/assets/row/public/documents/24/49/infineon-irlz44npbf-datasheet-en.pdf", type: "Datasheet" },
      { label: "The Art of Electronics, 3rd ed., Ch. 3", publisher: "Horowitz & Hill, Cambridge University Press", url: "https://artofelectronics.net/", type: "Textbook" },
    ],
    publishedAt: "2026-11-28",
    lastReviewedAt: "2026-11-28",
  },
  {
    key: "mlcc",
    slug: { en: "mlcc", es: "mlcc" },
    catalogCategorySlug: "capacitors",
    title: {
      en: "MLCC Ceramic Capacitors — Selection Guide & Components",
      es: "Capacitores Cerámicos MLCC — Guía de Selección y Componentes",
    },
    description: {
      en: "What a multilayer ceramic capacitor (MLCC) is, dielectric classes (C0G/NP0, X7R, X5R, Y5V), why real in-circuit capacitance drops under DC bias, temperature, and aging, how to choose one, and MLCC components you can look up and source.",
      es: "Qué es un capacitor cerámico multicapa (MLCC), las clases de dieléctrico (C0G/NP0, X7R, X5R, Y5V), por qué la capacitancia real en circuito cae con la tensión DC, la temperatura y el envejecimiento, cómo elegir uno y componentes MLCC que puedes consultar y abastecer.",
    },
    h1: { en: "MLCC Ceramic Capacitors", es: "Capacitores Cerámicos MLCC" },
    intro: {
      en: "A multilayer ceramic capacitor (MLCC) is the most widely used capacitor in modern electronics — tiny, inexpensive, and with very low parasitic resistance and inductance. It is built from many thin ceramic dielectric layers stacked between interleaved electrodes. The catch most newcomers miss: the capacitance printed on the part is a nominal value, and the capacitance you actually get in a circuit can be far lower once DC voltage, temperature, and aging are accounted for. This hub explains the dielectric classes, the parameters that decide which MLCC to use, and links to MLCC components, a cross-reference tool, and a sourcing request.",
      es: "Un capacitor cerámico multicapa (MLCC) es el capacitor más usado en la electrónica moderna — diminuto, económico y con resistencia e inductancia parásitas muy bajas. Se construye con muchas capas delgadas de dieléctrico cerámico apiladas entre electrodos intercalados. El detalle que muchos pasan por alto: la capacitancia impresa en la pieza es un valor nominal, y la capacitancia que realmente obtienes en un circuito puede ser mucho menor una vez considerados la tensión DC, la temperatura y el envejecimiento. Este centro explica las clases de dieléctrico, los parámetros que deciden qué MLCC usar, y enlaza a componentes MLCC, una herramienta de referencia cruzada y una solicitud de abastecimiento.",
    },
    overview: [
      {
        heading: { en: "What an MLCC is", es: "Qué es un MLCC" },
        body: {
          en: "An MLCC is a monolithic block of alternating ceramic dielectric and metal electrode layers, co-fired into a single chip and terminated at both ends. Stacking many layers in parallel packs a large capacitance into a very small volume. MLCCs are non-polarized, cheap, and have very low equivalent series resistance (ESR) and inductance (ESL), which makes them the default choice for decoupling and high-frequency filtering. Their main limitation is that the ceramic itself is brittle and, for the high-capacitance types, electrically unstable.",
          es: "Un MLCC es un bloque monolítico de capas alternas de dieléctrico cerámico y electrodos metálicos, cocidas juntas en un solo chip y terminadas en ambos extremos. Apilar muchas capas en paralelo concentra una gran capacitancia en un volumen muy pequeño. Los MLCC no son polarizados, son baratos y tienen una resistencia (ESR) e inductancia (ESL) en serie equivalentes muy bajas, lo que los convierte en la opción por defecto para desacoplo y filtrado de alta frecuencia. Su principal limitación es que el cerámico en sí es frágil y, en los tipos de alta capacitancia, eléctricamente inestable.",
        },
      },
      {
        heading: { en: "Dielectric classes: the one thing to understand first", es: "Clases de dieléctrico: lo primero que hay que entender" },
        body: {
          en: "MLCCs split into classes by their ceramic. Class I (C0G, also called NP0, and U2J) is temperature-compensating and ultra-stable, with low loss — but low capacitance for its size. Class II (X7R, X5R) uses a high-permittivity ferroelectric ceramic that packs far more capacitance into the same case, at the cost of stability. Class III (Y5V, Z5U) packs the most of all and is the least stable. The three-character code decodes the temperature behavior: the first character is the low-temperature limit, the second the high-temperature limit, and the third the allowed capacitance change across that range — so X7R means roughly a 15 percent change from -55 to +125 degrees Celsius, while C0G drifts only about 30 parts per million per degree.",
          es: "Los MLCC se dividen en clases según su cerámica. La Clase I (C0G, también llamada NP0, y U2J) es compensadora de temperatura y ultraestable, con baja pérdida — pero poca capacitancia para su tamaño. La Clase II (X7R, X5R) usa una cerámica ferroeléctrica de alta permitividad que concentra mucha más capacitancia en el mismo encapsulado, a costa de la estabilidad. La Clase III (Y5V, Z5U) concentra la mayor cantidad de todas y es la menos estable. El código de tres caracteres descifra el comportamiento con la temperatura: el primer carácter es el límite de temperatura baja, el segundo el de temperatura alta y el tercero el cambio de capacitancia permitido en ese rango — así X7R significa aproximadamente un 15 por ciento de cambio de -55 a +125 grados Celsius, mientras que C0G solo deriva unas 30 partes por millón por grado.",
        },
      },
      {
        heading: { en: "Why real capacitance is less than the nameplate", es: "Por qué la capacitancia real es menor que la nominal" },
        body: {
          en: "The high-permittivity Class II and III ceramics lose capacitance when a DC voltage is applied — the DC bias characteristic. A Class II part operated near its rated voltage can deliver well under half of its nominal value, and the effect is worse in smaller case sizes. The same ceramics also drift with temperature and age: aging is a slow, logarithmic loss of capacitance over time, steepest in the first hours after the part cools from soldering, and it resets each time the part is reheated. Class I (C0G) shows none of this DC-bias behavior and effectively does not age. The practical rule: never trust the printed value for a Class II part — read the manufacturer's DC-bias and temperature curves at your actual voltage and temperature.",
          es: "Las cerámicas de alta permitividad de Clase II y III pierden capacitancia cuando se les aplica una tensión DC — la característica de polarización DC. Una pieza de Clase II operada cerca de su tensión nominal puede entregar bastante menos de la mitad de su valor nominal, y el efecto es peor en encapsulados más pequeños. Esas mismas cerámicas también derivan con la temperatura y envejecen: el envejecimiento es una pérdida lenta y logarítmica de capacitancia con el tiempo, más pronunciada en las primeras horas tras enfriarse del soldado, y se reinicia cada vez que la pieza se vuelve a calentar. La Clase I (C0G) no muestra nada de este comportamiento de polarización DC y prácticamente no envejece. La regla práctica: nunca confíes en el valor impreso de una pieza de Clase II — consulta las curvas de polarización DC y de temperatura del fabricante a tu tensión y temperatura reales.",
        },
      },
    ],
    selectionIntro: {
      en: "These are the parameters engineers evaluate when choosing an MLCC. After the capacitance value, the dielectric class and the voltage derating decide how much capacitance you actually keep in the circuit.",
      es: "Estos son los parámetros que los ingenieros evalúan al elegir un MLCC. Después del valor de capacitancia, la clase de dieléctrico y el margen de tensión deciden cuánta capacitancia conservas realmente en el circuito.",
    },
    selection: [
      { name: { en: "Capacitance & tolerance", es: "Capacitancia y tolerancia" }, why: { en: "The nominal value and its tolerance code (e.g. K = 10 percent). Treat it as a starting point, not the in-circuit value — the dielectric class determines how much of it survives DC bias and temperature.", es: "El valor nominal y su código de tolerancia (p. ej. K = 10 por ciento). Trátalo como punto de partida, no como el valor en circuito — la clase de dieléctrico determina cuánto sobrevive a la polarización DC y la temperatura." } },
      { name: { en: "Dielectric / temperature characteristic", es: "Dieléctrico / característica de temperatura" }, why: { en: "C0G/NP0 for stability (timing, filters), X7R/X5R for density (decoupling, bulk), Y5V only where stability does not matter. This is the single most important choice after the value.", es: "C0G/NP0 para estabilidad (temporización, filtros), X7R/X5R para densidad (desacoplo, reserva), Y5V solo donde la estabilidad no importa. Es la decisión más importante después del valor." } },
      { name: { en: "Rated voltage & DC-bias derating", es: "Tensión nominal y margen de polarización DC" }, why: { en: "The maximum continuous DC voltage — but for Class II the capacitance falls as the working voltage approaches the rating, so choose a rated voltage well above the working voltage (often two times or more) to keep usable capacitance. Confirm against the DC-bias curve, not the nameplate.", es: "La tensión DC continua máxima — pero en Clase II la capacitancia cae al acercarse la tensión de trabajo a la nominal, así que elige una tensión nominal bastante por encima de la de trabajo (a menudo el doble o más) para conservar capacitancia útil. Confírmalo con la curva de polarización DC, no con la placa." } },
      { name: { en: "Case size", es: "Tamaño de encapsulado" }, why: { en: "EIA/metric codes such as 0402, 0603, 0805. For a given value, a larger case usually gives better DC-bias behavior and higher voltage rating, but costs board area and raises flex-crack risk.", es: "Códigos EIA/métricos como 0402, 0603, 0805. Para un mismo valor, un encapsulado mayor suele dar mejor comportamiento de polarización DC y mayor tensión nominal, pero cuesta área de placa y aumenta el riesgo de grietas por flexión." } },
      { name: { en: "Aging", es: "Envejecimiento" }, why: { en: "Class II capacitance decreases logarithmically over time (a percentage per decade of hours) and resets when the part is reheated. For long-life or precision designs, budget for the aged value, not the fresh one.", es: "La capacitancia de Clase II disminuye logarítmicamente con el tiempo (un porcentaje por década de horas) y se reinicia al recalentar la pieza. Para diseños de larga vida o de precisión, presupuesta el valor envejecido, no el recién fabricado." } },
      { name: { en: "ESR, ESL & self-resonance", es: "ESR, ESL y autorresonancia" }, why: { en: "MLCCs have very low series resistance and inductance, which is why they excel at high-frequency decoupling. The self-resonant frequency set by ESL marks the top of the useful band — above it the part looks inductive.", es: "Los MLCC tienen resistencia e inductancia en serie muy bajas, por lo que destacan en el desacoplo de alta frecuencia. La frecuencia de autorresonancia fijada por la ESL marca el tope de la banda útil — por encima, la pieza se comporta como inductancia." } },
      { name: { en: "Mechanical robustness (flex cracking)", es: "Robustez mecánica (grietas por flexión)" }, why: { en: "Ceramic is strong in compression but weak in tension, so board bending, depanelization, and thermal shock can crack an MLCC and short or open it. Keep large cases away from board edges and mounting holes, and use soft-termination parts in high-stress locations.", es: "El cerámico es fuerte en compresión pero débil en tracción, así que la flexión de la placa, el despanelado y el choque térmico pueden agrietar un MLCC y provocar un corto o un circuito abierto. Mantén los encapsulados grandes lejos de bordes y orificios de montaje, y usa piezas de terminación blanda en zonas de alto estrés." } },
      { name: { en: "Package height & mounting", es: "Altura y montaje" }, why: { en: "Profile height and the termination style affect fit under shields, assembly yield, and susceptibility to board flex; they often decide between two otherwise equivalent parts.", es: "La altura de perfil y el estilo de terminación afectan el ajuste bajo blindajes, el rendimiento de ensamblaje y la susceptibilidad a la flexión de placa; a menudo deciden entre dos piezas por lo demás equivalentes." } },
    ],
    selectionNote: {
      en: "No single number defines an MLCC — and the printed capacitance least of all. The DC bias characteristic, the temperature coefficient, and aging decide how much capacitance you actually keep, while case size and termination decide mechanical reliability. Always confirm the dielectric class and the DC-bias and temperature curves against the manufacturer datasheet at your operating conditions.",
      es: "Ningún número por sí solo define un MLCC — y la capacitancia impresa menos que ninguno. La característica de polarización DC, el coeficiente de temperatura y el envejecimiento deciden cuánta capacitancia conservas realmente, mientras que el tamaño de encapsulado y la terminación deciden la fiabilidad mecánica. Confirma siempre la clase de dieléctrico y las curvas de polarización DC y de temperatura con la hoja de datos del fabricante en tus condiciones de operación.",
    },
    applications: [
      { en: "Decoupling & bypass — stabilizing the supply at digital ICs", es: "Desacoplo y bypass — estabilizar la alimentación en circuitos digitales" },
      { en: "High-frequency filtering — low ESR/ESL makes MLCCs effective at RF", es: "Filtrado de alta frecuencia — baja ESR/ESL hace eficaces a los MLCC en RF" },
      { en: "Bulk & reservoir capacitance — Class II for energy storage in a small size", es: "Capacitancia de reserva — Clase II para almacenar energía en poco espacio" },
      { en: "Timing & resonant circuits — C0G/NP0 where stability is essential", es: "Circuitos de temporización y resonantes — C0G/NP0 donde la estabilidad es esencial" },
      { en: "DC blocking & coupling — passing signal while blocking DC", es: "Bloqueo y acoplo de DC — dejar pasar la señal bloqueando la DC" },
      { en: "Snubbers & filters in power supplies", es: "Snubbers y filtros en fuentes de alimentación" },
    ],
    discovery: {
      en: "The component records linked below are curated demonstration data with provenance on every value — they are not live inventory, pricing, or supplier offers. Use them to see how the category connects to specific parts; confirm all specifications against the manufacturer datasheet before designing in a part.",
      es: "Los registros de componentes enlazados abajo son datos de demostración curados con procedencia en cada valor — no son inventario en vivo, precios ni ofertas de proveedores. Úsalos para ver cómo la categoría se conecta con piezas específicas; confirma todas las especificaciones con la hoja de datos del fabricante antes de diseñar con una pieza.",
    },
    relatedComponents: ["grm188r71c104ka01d"],
    relatedGuides: ["what-is-an-mlcc"],
    sourcingNote: {
      en: "Need to source MLCCs? Submit a sourcing request and we route qualified requests to suppliers. Semiconductores.net is a discovery and sourcing intermediary — it does not hold inventory or sell components directly.",
      es: "¿Necesitas abastecer MLCCs? Envía una solicitud de abastecimiento y dirigimos las solicitudes calificadas a proveedores. Semiconductores.net es un intermediario de descubrimiento y abastecimiento — no mantiene inventario ni vende componentes directamente.",
    },
    sources: [
      { label: "DC Bias Characteristic of Ceramic Capacitors (MLCC FAQ)", publisher: "Murata", url: "https://www.murata.com/en-us/support/faqs/products/capacitor/mlcc/char/0005", type: "Application note" },
      { label: "Here's What Makes MLCC Dielectrics Different (C0G, X7R, X5R, U2J)", publisher: "KEMET", url: "https://www.kemet.com/en/us/technical-resources/heres-what-makes-mlcc-dielectrics-different.html", type: "Design reference" },
      { label: "What is MLCC aging? (Capacitor aging characteristics FAQ)", publisher: "TDK", url: "https://product.tdk.com/en/contact/faq/capacitors-0043.html", type: "Application note" },
      { label: "Flex Crack Countermeasures in MLCCs", publisher: "TDK", url: "https://product.tdk.com/en/products/solutionguide/mlcc_flex-crack.html", type: "Application note" },
      { label: "The Art of Electronics, 3rd ed., Ch. 1 (passive components)", publisher: "Horowitz & Hill, Cambridge University Press", url: "https://artofelectronics.net/", type: "Textbook" },
    ],
    publishedAt: "2026-11-29",
    lastReviewedAt: "2026-11-29",
  },
];

export function getHubBySlug(slug: string, locale: Locale): CategoryHub | undefined {
  return categoryHubs.find((h) => h.slug[locale] === slug);
}

/** All (locale, localized-slug) pairs for generateStaticParams. */
export function hubParams(locales: readonly Locale[]): { lang: Locale; slug: string }[] {
  const out: { lang: Locale; slug: string }[] = [];
  for (const h of categoryHubs) for (const lang of locales) out.push({ lang, slug: h.slug[lang] });
  return out;
}

export { EDITOR_ORG };
