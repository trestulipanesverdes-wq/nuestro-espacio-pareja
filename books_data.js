/* =========================================================================
   NUESTRO ESPACIO · BIBLIOTECA INTERACTIVA DE LOS 15 LIBROS DE PAREJA
   Resúmenes clínicos, herramientas clave y ejercicios rellenables (50/50)
   ========================================================================= */
(function () {
  "use strict";

  window.COMPENDIO_PDF_URL = "https://drive.google.com/file/d/11S2vbl_gizjxenXopnrpCWLx1d7DbkWP/view?usp=drivesdk";

  window.COMPENDIO_FILTERS = [
    { id: "all", icon: "reunion", label: "Todos (15)" },
    { id: "tension", icon: "flame", label: "Hay tensión" },
    { id: "ternura", icon: "recuerdos", label: "Falta ternura" },
    { id: "cortisol", icon: "brain", label: "Cortisol alto" },
    { id: "vinculo", icon: "anchor", label: "Vínculo y apego" },
    { id: "equipo", icon: "scale", label: "Equipo 50/50" }
  ];

  window.COMPENDIO_BOOKS = [
    {
      id: "b01",
      num: "01",
      block: "Bloque I · Vínculo",
      title: "Abrázame fuerte (Hold Me Tight)",
      author: "Dra. Sue Johnson",
      focus: "EFT · Seguridad emocional",
      sheetMatch: "abrázame fuerte",
      tags: ["vinculo", "tension"],
      idea: "Las discusiones repetitivas casi nunca van del tema superficial: son protestas de apego buscando respuesta a una pregunta silenciosa — «¿estás ahí para mí si te necesito?».",
      keys: [
        "3 Diálogos Endemoniados: Encontrar al culpable (ataque–ataque), Polka de protesta (uno persigue / el otro se cierra) y Quedarse helado (distancia fría).",
        "Test A.R.E. del vínculo seguro: ¿Soy Accesible?, ¿Respondo a tus señales?, ¿Estoy Emocionalmente comprometido/a?",
        "El enemigo no es tu pareja: el enemigo es el Ciclo Negativo en el que los dos quedáis atrapados."
      ],
      rule: "Cuando suba la tensión, nombra el patrón en lugar de culpar: «Creo que estamos cayendo en el bucle; no quiero luchar contra ti, quiero que estemos en el mismo equipo».",
      exerciseTitle: "Ejercicio 01 · Nombrar nuestro Ciclo y el Test A.R.E.",
      exerciseIntro: "Hacedlo en un momento de calma (15 min) para identificar vuestro patrón sin culpables.",
      fields: [
        { id: "bucle", label: "1. ¿Cuál de los 3 diálogos endemoniados nos atrapa más y qué nombre cariñoso le ponemos?", placeholder: "Ej. La polka de protesta / «El remolino»..." },
        { id: "debajo", label: "2. Detrás de mi enfado o silencio, ¿qué emoción más frágil suelo sentir realmente?", placeholder: "Sara: ... / Martxe: ..." },
        { id: "are", label: "3. Un gesto concreto de A.R.E. que me hace sentir seguro/a esta semana", placeholder: "Ej. Mirarme sin el móvil 5 min al llegar / un abrazo largo sin hablar..." }
      ]
    },
    {
      id: "b02",
      num: "02",
      block: "Bloque I · Vínculo",
      title: "Siete reglas de oro para vivir en pareja",
      author: "Dr. John M. Gottman",
      focus: "Método Gottman · 5:1 y 4 Jinetes",
      sheetMatch: "siete reglas de oro",
      tags: ["vinculo", "tension", "ternura"],
      idea: "Una relación estable no es la que no discute, sino la que mantiene una proporción de al menos 5 gestos positivos por cada 1 negativo y cultiva la amistad diaria.",
      keys: [
        "Los 4 Jinetes y su antídoto: Crítica → Inicio suave · Desprecio → Cultura de aprecio · Actitud defensiva → Asumir aunque sea un 10 % · Evasión → Pausa segura (TIEMPO).",
        "Intentos de conexión: pequeños gestos diarios («mira esto», un suspiro, una broma). Girar HACIA ellos llena la cuenta emocional.",
        "Los dos óvalos (problemas perpetuos): separar lo innegociable (óvalo interior) de donde sí podemos ser flexibles (óvalo exterior)."
      ],
      rule: "El 69 % de los conflictos de pareja son perpetuos por diferencias de personalidad: no se «ganan», se dialogan entendiendo el sueño que hay detrás.",
      exerciseTitle: "Ejercicio 02 · Antídoto a nuestro Jinete y los Dos Óvalos",
      exerciseIntro: "Elegid un tema recurrente (o un hábito cotidiano) y pasadlo por las herramientas de Gottman.",
      fields: [
        { id: "jinete", label: "1. ¿Qué Jinete nos visita más y cuál será nuestra frase antídoto acordada?", placeholder: "Ej. Actitud defensiva → «Tienes razón en esa parte, vamos a verlo juntos»" },
        { id: "intentos", label: "2. Dos pequeños «intentos de conexión» míos que a veces pasan desapercibidos", placeholder: "Sara: ... / Martxe: ..." },
        { id: "ovalos", label: "3. En un tema recurrente: ¿qué es innegociable (centro) y en qué sí puedo ceder (exterior)?", placeholder: "Innegociable: ... / Flexible: ..." }
      ]
    },
    {
      id: "b03",
      num: "03",
      block: "Bloque I · Vínculo",
      title: "Ocho citas (Eight Dates)",
      author: "Dres. John y Julie Gottman et al.",
      focus: "Conversaciones agradables y proyecto",
      sheetMatch: "ocho citas",
      tags: ["vinculo", "ternura"],
      idea: "Cuando la rutina y los roces monopolizan las charlas, la pareja deja de curiosearse. Ocho citas estructuradas devuelven el placer de hablar sin agendas de queja.",
      keys: [
        "Las 8 citas clave: 1) Confianza y compromiso · 2) Conflicto · 3) Intimidad · 4) Trabajo y dinero · 5) Familia · 6) Diversión y aventura · 7) Crecimiento y sentido · 8) Sueños.",
        "Regla de oro de cada cita: móvil guardado, curiosidad genuina (preguntas abiertas) y prohibido resolver viejas facturas durante la cita.",
        "La diversión y la aventura compartida son el amortiguador que evita que la relación se vuelva «solo gestión de problemas»."
      ],
      rule: "La pareja no es solo un lugar para arreglar cosas rotas; también necesita espacios blindados para reír, jugar y volver a elegirse.",
      exerciseTitle: "Ejercicio 03 · Diseñar nuestra próxima Cita sin Tensión",
      exerciseIntro: "Elegid una de las 8 temáticas (os sugerimos empezar por la Cita 6: Diversión y aventura, o la Cita 8: Sueños).",
      fields: [
        { id: "tema", label: "1. ¿Qué cita elegimos hacer próxima y cuándo la agendamos?", placeholder: "Ej. Cita 6 (Diversión y aventura) · Sábado por la tarde tomando un café" },
        { id: "preg", label: "2. ¿Qué recuerdo divertido o ilusión compartida queremos rescatar?", placeholder: "Algo que nos hacía reír o un plan que llevamos tiempo posponiendo..." },
        { id: "descubri", label: "3. Después de la cita: ¿qué me gustó descubrir o escuchar de ti?", placeholder: "Anotadlo al volver para reforzar la memoria positiva..." }
      ]
    },
    {
      id: "b04",
      num: "04",
      block: "Bloque II · Apego",
      title: "Maneras de amar (Attached)",
      author: "Dr. Amir Levine y Rachel Heller",
      focus: "Estilos de apego y comunicación clara",
      sheetMatch: "maneras de amar",
      tags: ["vinculo", "tension"],
      idea: "Necesitar cercanía no es «debilidad» ni necesitar espacio es «falta de amor»: son estrategias aprendidas del sistema de apego para protegerse.",
      keys: [
        "Estilos: Seguro (confort con intimidad y autonomía), Ansioso (radar hipersensible a la distancia) y Evitativo (protege su espacio cuando siente presión).",
        "Trampa ansioso–evitativo: cuanto más persigue uno buscando calma, más se satura y se repliega el otro (alimentándose mutuamente).",
        "Comunicación efectiva: pedir lo que necesitas de forma directa, breve y sin indirectas ni pruebas ocultas."
      ],
      rule: "Pedir con claridad («necesito un abrazo ahora» o «necesito 30 min y vuelvo contigo») da seguridad a ambos estilos a la vez.",
      exerciseTitle: "Ejercicio 04 · Traducir necesidades sin activar alarmas",
      exerciseIntro: "Identificad qué os calma a cada uno cuando el radar de apego se enciende.",
      fields: [
        { id: "alarma", label: "1. ¿Qué señal pequeña me dispara la alarma (sentirme lejos o sentirme presionado/a)?", placeholder: "Sara: ... / Martxe: ..." },
        { id: "pedido", label: "2. ¿Cómo puedo pedir lo que necesito de forma directa y amable en 1 frase?", placeholder: "Ej. «No quiero discutir, solo necesito saber que estamos bien» / «Necesito 30 min para despejarme y luego te escucho»" },
        { id: "puente", label: "3. Pequeño gesto de calma que me comprometo a dar cuando noto la alarma del otro", placeholder: "Un gesto rápido que baje el susto en menos de 1 minuto..." }
      ]
    },
    {
      id: "b05",
      num: "05",
      block: "Bloque II · Apego",
      title: "Conectados para el amor (Wired for Love)",
      author: "Dr. Stan Tatkin",
      focus: "PACT · La Burbuja de la Pareja",
      sheetMatch: "conectados para el amor",
      tags: ["vinculo", "cortisol"],
      idea: "El cerebro humano está diseñado para co-regularse en pareja. Crear una «Burbuja de la Pareja» significa proteger el sistema nervioso del otro como prioridad compartida.",
      keys: [
        "La Burbuja: pacto explícito de cuidarnos por encima del orgullo, no dejarnos solos en público ni amenazarnos con romper en caliente.",
        "Rituales de bienvenida y despedida: los primeros 2 minutos al reencontrarse regulan el tono emocional de toda la tarde.",
        "Micro-reparaciones rápidas: no dejar heridas abiertas horas enteras; un toque en el brazo o una mirada amable cortan el estrés antes de que escale."
      ],
      rule: "Convertíos en los mayores expertos en el «manual de instrucciones» del sistema nervioso del otro.",
      exerciseTitle: "Ejercicio 05 · Nuestro Ritual de Bienvenida y la Burbuja",
      exerciseIntro: "Pactad 2 micro-hábitos concretos para proteger vuestra Burbuja en el día a día.",
      fields: [
        { id: "bienvenida", label: "1. ¿Cómo queremos que sean los primeros 2 minutos al vernos tras el trabajo o un viaje?", placeholder: "Ej. Dejar móviles aparte, abrazo real, nada de problemas ni política los primeros 20 min..." },
        { id: "calma", label: "2. Tres cosas del «manual de instrucciones» que calman mi sistema nervioso rápido", placeholder: "Sara: ... / Martxe: ..." },
        { id: "burbuja", label: "3. Una regla de oro de nuestra Burbuja que ambos protegemos al 50/50", placeholder: "Ej. Nunca irnos a dormir en guerra fría sin un mínimo gesto de cariño o acuerdo de pausa" }
      ]
    },
    {
      id: "b06",
      num: "06",
      block: "Bloque II · Apego",
      title: "Reconciliables + Terapia Integral de Pareja (IBCT)",
      author: "Dres. Christensen, Jacobson y J. Barraca",
      focus: "Fórmula DEEP y Aceptación Emocional",
      sheetMatch: "reconciliables",
      tags: ["tension", "vinculo"],
      idea: "Intentar cambiar al otro por presión genera exactamente lo contrario: polarización. Paradójicamente, la aceptación genuina es la que abre la puerta al cambio real.",
      keys: [
        "Fórmula DEEP para entender un choque recurrente: Diferencias naturales · Emociones sensibles (heridas previas) · Estrés externo · Patrón de interacción.",
        "Unión empática: hablar del problema como algo que nos duele a los dos, no como un defecto moral del otro.",
        "Separación unificada: mirar el patrón «desde fuera» como dos aliados analizando un partido («mira, ahí volvió a aparecer el patrón»)."
      ],
      rule: "Pasar de «tú tienes la culpa de ser así» a «qué diferente somos en esto y qué difícil se nos hace cuando estamos cansados» desactiva la guerra.",
      exerciseTitle: "Ejercicio 06 · Mapa DEEP de un tema repetitivo",
      exerciseIntro: "Analizad juntos un roce habitual con curiosidad de equipo, sin buscar quién tiene la razón.",
      fields: [
        { id: "diff", label: "D (Diferencias) + E (Sensibilidades): ¿en qué somos distintos aquí y qué fibra nos toca?", placeholder: "Ej. Uno procesa hablando rápido y el otro necesita silencio..." },
        { id: "stress", label: "E (Estrés externo): ¿qué cansancio, trabajo o carga externa suele empeorarlo?", placeholder: "Ej. Falta de sueño, semanas intensas, hambre, prisa..." },
        { id: "patron", label: "P (Patrón) + Unión empática: ¿cómo nos hablamos de esto desde el mismo bando?", placeholder: "Una frase de «nosotros contra el patrón»..." }
      ]
    },
    {
      id: "b07",
      num: "07",
      block: "Bloque III · Comunicación",
      title: "Comunicación No Violenta: un lenguaje de vida",
      author: "Dr. Marshall Rosenberg",
      focus: "Método O–S–N–P (Jirafa vs. Chacal)",
      sheetMatch: "comunicación no violenta",
      tags: ["tension"],
      idea: "Detrás de cada crítica o tono duro («lenguaje Chacal») hay una necesidad humana legítima mal expresada. Aprender «lenguaje Jirafa» permite hablar con honestidad sin atacar.",
      keys: [
        "1. Observación (sin juicio): describir hechos como una cámara («cuando subió el volumen»), no etiquetas («siempre eres agresivo»).",
        "2. Sentimiento (tuyo, no «siento que tú...»): me sentí tensa, bloqueado, dolida, abrumado.",
        "3. Necesidad: necesito calma, respeto, claridad, sentir que me escuchas.",
        "4. Petición concreta y positiva: pedir qué SÍ hacer ahora («¿podemos bajar el tono y hablarlo en 10 min?»)."
      ],
      rule: "Cuidado con los falsos sentimientos: «siento que pasas de mí» es un juicio disfrazado. Prueba con «me siento triste porque necesito cercanía».",
      exerciseTitle: "Ejercicio 07 · Traductor Chacal → Jirafa (O–S–N–P)",
      exerciseIntro: "Tomad una frase que suele salir en caliente y traducidla juntos a los 4 pasos de la CNV.",
      fields: [
        { id: "chacal", label: "Frase original en caliente (Chacal)", placeholder: "Ej. «Nunca me escuchas, siempre impones tu opinión»" },
        { id: "os", label: "O (Observación objetiva) + S (Sentimiento real)", placeholder: "«Cuando la conversación sube de tono y me interrumpen, me siento tenso/a y bloqueado/a...»" },
        { id: "np", label: "N (Necesidad) + P (Petición concreta en positivo)", placeholder: "«...porque necesito un espacio tranquilo para explicarme. ¿Te parece si hacemos turnos de 2 min?»" }
      ]
    },
    {
      id: "b08",
      num: "08",
      block: "Bloque III · Comunicación",
      title: "Pelea bien (Fight Right)",
      author: "Dres. John y Julie Gottman",
      focus: "Reparación y «Después de la Tormenta»",
      sheetMatch: "pelea bien",
      tags: ["tension"],
      idea: "No hace falta dejar de tener desacuerdos para ser felices: hace falta evitar los errores que los convierten en heridas y saber reparar después de cada tormenta.",
      keys: [
        "Los 5 errores que estropean una discusión: empezar duro, insistir con pulsaciones >100 lpm (desbordamiento), debatir «quién tiene la verdad absoluta», ignorar reparaciones y no cerrar después.",
        "Protocolo «Después de la Tormenta» (en 5 pasos): 1) Sentimientos · 2) Dos realidades subjetivas válidas · 3) Disparadores antiguos · 4) Mi parte de responsabilidad · 5) Plan para la próxima vez.",
        "Regla clave: en una discusión de pareja no existe un único «relato objetivo»; existen dos experiencias reales que hay que escuchar antes de acordar."
      ],
      rule: "Ninguna conversación se arregla bien mientras alguno está secuestrado por el cortisol: primero pausa (TIEMPO), luego reparación.",
      exerciseTitle: "Ejercicio 08 · Cierre «Después de la Tormenta»",
      exerciseIntro: "Usad esta plantilla al día siguiente de un roce (nunca en caliente) para cerrar de verdad y no arrastrarlo.",
      fields: [
        { id: "realidades", label: "1. Las dos realidades: ¿qué vivió cada uno sin invalidar al otro?", placeholder: "Cómo lo vivió Sara: ... / Cómo lo vivió Martxe: ..." },
        { id: "parte", label: "2. Autocrítica: ¿qué parte (aunque sea pequeña) puedo reconocer que no ayudó?", placeholder: "Mi parte que puedo mejorar: ..." },
        { id: "proxima", label: "3. Plan concreto para la próxima vez que pase algo parecido", placeholder: "La próxima vez haremos / diremos..." }
      ]
    },
    {
      id: "b09",
      num: "09",
      block: "Bloque III · Comunicación",
      title: "Conversaciones cruciales",
      author: "Patterson, Grenny, McMillan y Switzler",
      focus: "Seguridad psicológica · Contraste y STATE",
      sheetMatch: "conversaciones cruciales",
      tags: ["tension"],
      idea: "Cuando hay mucho en juego, opiniones opuestas y emociones fuertes, la gente pasa al silencio o a la presión. La solución no es hablar más fuerte, sino restaurar primero la seguridad.",
      keys: [
        "Regla maestra: si notas que el otro se cierra o se pone a la defensiva, PARA el contenido y repara la seguridad antes de seguir.",
        "Herramienta del Contraste: «No quiero decir [lo que temes que piense]; lo que SÍ quiero es [mi verdadera intención positiva]».",
        "Ruta STATE: Share facts (hechos) · Tell your story (tu interpretación con humildad) · Ask (pregunta su visión) · Talk tentatively (sin dogmas) · Encourage testing (invita a disentir sin miedo)."
      ],
      rule: "Antes de abrir un tema delicado, pregúntate: «¿Qué quiero de verdad para mí, para mi pareja y para nuestra relación?».",
      exerciseTitle: "Ejercicio 09 · Frase de Contraste y Propósito Común",
      exerciseIntro: "Preparad una frase de Contraste para un tema difícil que queráis tratar sin que nadie se sienta atacado.",
      fields: [
        { id: "proposito", label: "1. Propósito común: ¿qué queremos cuidar los dos en esta conversación?", placeholder: "Ej. Queremos disfrutar juntos el fin de semana sin acabar agotados..." },
        { id: "contraste", label: "2. Frase de Contraste («No quiero... / Lo que SÍ quiero...»)", placeholder: "«No quiero echarte nada en cara ni decir que lo haces mal; lo que sí quiero es que encontremos una forma cómoda para los dos»" },
        { id: "hechos", label: "3. Hechos objetivos + pregunta abierta (STATE)", placeholder: "Hecho: ... / Pregunta: «¿Cómo lo ves tú desde tu lado?»" }
      ]
    },
    {
      id: "b10",
      num: "10",
      block: "Bloque IV · Cortisol y calma",
      title: "Sé amable contigo mismo (Self-Compassion)",
      author: "Dra. Kristin Neff",
      focus: "Autocompasión tierna y feroz",
      sheetMatch: "sé amable contigo",
      tags: ["cortisol"],
      idea: "Cuando el conflicto erosiona la autoestima y el humor, castigarte por dentro solo añade más cortisol. La autocompasión combina ternura (para calmarte) y firmeza (para poner límites sanos).",
      keys: [
        "3 pilares de la autocompasión: Atención plena (notar el dolor sin dramatizarlo), Humanidad compartida (no estoy roto/a, esto le pasa a mucha gente) y Amabilidad contigo.",
        "Autocompasión tierna: consolarte y bajar la autoexigencia tras un mal día.",
        "Autocompasión feroz: proteger tu bienestar diciendo «hasta aquí» con serenidad y claridad, sin agresividad ni culpa."
      ],
      rule: "Háblate a ti mismo/a como le hablarías a alguien a quien quieres mucho en un mal momento.",
      exerciseTitle: "Ejercicio 10 · Pausa de Autocompasión (Tierna + Feroz)",
      exerciseIntro: "Rellenadlo de forma individual o compartida para tener vuestras frases-ancla listas en días duros.",
      fields: [
        { id: "tierna", label: "1. Mi frase de autocompasión tierna cuando me noto desbordado/a o tocado/a de ánimo", placeholder: "Ej. «Hoy ha sido un día duro, es normal estar cansado/a; no tengo que resolver todo ahora mismo»" },
        { id: "feroz", label: "2. Un límite claro y respetuoso que protege mi paz (autocompasión feroz)", placeholder: "Ej. «Te quiero, pero no voy a seguir hablando con este tono; retomamos en 30 min»" },
        { id: "cuidado", label: "3. Un gesto diario pequeño que sostiene mi autoestima independientemente del día", placeholder: "Entrenar, dormir bien, paseo con música, escribir 5 min..." }
      ]
    },
    {
      id: "b11",
      num: "11",
      block: "Bloque IV · Cortisol y calma",
      title: "Burnout: desbloquear el ciclo del estrés",
      author: "Dras. Emily y Amelia Nagoski",
      focus: "7 vías científicas anticortisol",
      sheetMatch: "burnout",
      tags: ["cortisol"],
      idea: "Eliminar el problema (el estresor) NO elimina automáticamente el estrés acumulado en el cuerpo. Hay que completar el ciclo físico del estrés para que el cortisol baje de verdad.",
      keys: [
        "Las 7 vías con evidencia para cerrar el ciclo del estrés: 1) Movimiento físico (la más eficaz) · 2) Respiración con exhalación larga · 3) Interacción social positiva · 4) Risa genuina · 5) Afecto y abrazo de 20 segundos · 6) Llanto · 7) Expresión creativa.",
        "El abrazo de 20 segundos (sosteniendo cada uno su propio peso) libera oxitocina y le dice al cerebro: «ya estás a salvo».",
        "Si ambos llegáis con el ciclo del estrés abierto del día, cualquier chispa doméstica parece una amenaza vital."
      ],
      rule: "Antes de hablar de algo importante, descargad el cuerpo 5 minutos: caminar, respirar 4–6 o un abrazo silencioso de 20 segundos.",
      exerciseTitle: "Ejercicio 11 · Nuestro Botiquín Anticortisol",
      exerciseIntro: "Elegid vuestras vías favoritas de descarga para bajar revoluciones antes de que salte la chispa.",
      fields: [
        { id: "vias_sara", label: "1. Las 2 vías que mejor bajan el cortisol a Sara (en 5–15 min)", placeholder: "Ej. Gimnasio/caminar rápido, exhalación larga, ducha caliente, música..." },
        { id: "vias_martxe", label: "2. Las 2 vías que mejor bajan el cortisol a Martxe (en 5–15 min)", placeholder: "Ej. Paseo, respiración, humor/risa, desconectar pantallas..." },
        { id: "juntos", label: "3. Nuestro gesto conjunto de descarga para días cargados", placeholder: "Ej. Abrazo de 20 s al llegar / paseo de 15 min sin hablar de problemas / ver algo que nos haga reír" }
      ]
    },
    {
      id: "b12",
      num: "12",
      block: "Bloque IV · Ternura e Intimidad",
      title: "Come Together / Tal como eres",
      author: "Dra. Emily Nagoski",
      focus: "Acelerador/Freno y Foco Sensorial",
      sheetMatch: "tal como eres",
      tags: ["ternura"],
      idea: "La conexión física y el deseo no funcionan con «esfuerzo» ni presión: funcionan cuando se sueltan los frenos (estrés, cansancio, juicio) y se crea un contexto seguro y agradable.",
      keys: [
        "Modelo Dual (Acelerador y Freno): antes de «pisar el acelerador», hay que quitar el pie del freno (tensión, prisa, autoexigencia o clima frío).",
        "Deseo responsivo: en parejas estables es completamente normal que las ganas nazcan DESPUÉS de empezar con cercanía tranquila, no antes.",
        "Foco Sensorial (4 niveles graduales): empezar por tacto agradable sin metas ni expectativas (una caricia, un masaje de hombros, piel con piel tranquilo) donde el único objetivo es disfrutar el momento."
      ],
      rule: "Cero presión y cero rendimiento: la intimidad vuelve a florecer cuando el contacto físico vuelve a ser un refugio agradable.",
      exerciseTitle: "Ejercicio 12 · Mapa de Frenos y Acercamiento Sin Presión",
      exerciseIntro: "Conversación suave, en positivo y sin ningún juicio, para cuidar el contexto que os hace sentir a gusto.",
      fields: [
        { id: "frenos", label: "1. ¿Qué factores cotidianos suelen activar el «freno» (cansancio, ruido, prisa, tensión)?", placeholder: "Ej. Pantallas en la cama, ir con prisas, días de mucho estrés..." },
        { id: "contexto", label: "2. ¿Qué detalles del ambiente nos ayudan a relajarnos y sentir calma juntos?", placeholder: "Ej. Luz cálida, música suave, tiempo sin reloj, charla tranquila antes..." },
        { id: "nivel1", label: "3. Un gesto de cercanía Nivel 1 (100 % sin presión) que queremos disfrutar esta semana", placeholder: "Ej. Masaje de 5 min en cuello/espalda, abrazarnos escuchando una canción, cogernos de la mano al pasear..." }
      ]
    },
    {
      id: "b13",
      num: "13",
      block: "Bloque IV · Ternura e Intimidad",
      title: "Inteligencia erótica (Mating in Captivity)",
      author: "Esther Perel",
      focus: "Equilibrio entre seguridad y chispa",
      sheetMatch: "inteligencia erótica",
      tags: ["ternura", "vinculo"],
      idea: "En una relación convivimos con dos necesidades igual de bonitas: seguridad (hogar, calma) y vitalidad (novedad, juego, admiración). Cuidar el espacio propio también nutre a la pareja.",
      keys: [
        "La chispa respira con un poco de aire: ver a tu pareja disfrutando de algo propio (un hobby, amigos, su talento) reaviva la admiración.",
        "El juego y el humor son parientes directos de la ternura: salir de la rutina «gestores del hogar» despierta la complicidad.",
        "La curiosidad mata el «ya me sé todo de ti»: hacer preguntas nuevas sobre lo que el otro sueña o disfruta hoy."
      ],
      rule: "La seguridad nos sostiene y el juego nos da vida: reservad momentos donde solo seáis dos personas pasándolo bien.",
      exerciseTitle: "Ejercicio 13 · Rescatar la Admiración y el Juego",
      exerciseIntro: "Un ejercicio ligero y alegre para reavivar la complicidad y el sentido del humor.",
      fields: [
        { id: "admiro", label: "1. ¿Cuándo veo a mi pareja en su «mejor salsa» o brillando en algo suyo?", placeholder: "Sara sobre Martxe: ... / Martxe sobre Sara: ..." },
        { id: "juego", label: "2. Una pequeña novedad o plan distinto que nos saque del piloto automático este mes", placeholder: "Ej. Probar un sitio nuevo, cocinar algo distinto con música, excursión corta..." },
        { id: "humor", label: "3. Una broma interna, canción o recuerdo que siempre nos saca una sonrisa", placeholder: "Anotadlo para tenerlo a mano en días grises..." }
      ]
    },
    {
      id: "b14",
      num: "14",
      block: "Bloque IV · Ternura y Equipo",
      title: "Los 5 lenguajes del amor",
      author: "Dr. Gary Chapman",
      focus: "Traducir el cariño a gestos visibles",
      sheetMatch: "5 lenguajes",
      tags: ["ternura"],
      idea: "Muchas parejas se quieren muchísimo pero se sienten poco queridas porque cada uno expresa cariño en su idioma favorito y no en el idioma que el otro capta mejor.",
      keys: [
        "Los 5 canales: 1) Palabras de afirmación · 2) Tiempo de calidad (atención plena) · 3) Contacto físico afectuoso · 4) Actos de servicio · 5) Detalles simbólicos.",
        "La ternura no espera a «sentirla mágicamente»: se entrena con microgestos diarios de 30 segundos que cambian el clima emocional.",
        "A veces el mayor acto de cariño es aprender 2 gestos concretos en el idioma principal de tu pareja."
      ],
      rule: "No des por hecho que el otro «ya sabe que le quiero»: tradúcelo cada día en 1 gesto pequeño que le llegue de verdad.",
      exerciseTitle: "Ejercicio 14 · Nuestro Menú Diario de Ternura",
      exerciseIntro: "Elegid vuestros 2 lenguajes principales y traducidlos en microgestos concretos y fáciles.",
      fields: [
        { id: "lang_sara", label: "1. Los 2 lenguajes que más llenan el depósito de Sara + 2 microgestos concretos", placeholder: "Ej. Palabras de cariño + contacto físico: un mensaje bonito a mediodía, abrazarme por detrás..." },
        { id: "lang_martxe", label: "2. Los 2 lenguajes que más llenan el depósito de Martxe + 2 microgestos concretos", placeholder: "Ej. Tiempo de calidad + actos de servicio: paseo sin móvil, reconocer algo que ha hecho..." },
        { id: "micro", label: "3. Nuestro reto suave de 7 días: 1 microgesto diario de ternura", placeholder: "Qué gesto haremos cada día esta semana..." }
      ]
    },
    {
      id: "b15",
      num: "15",
      block: "Bloque IV · Ternura y Equipo",
      title: "Juego limpio (Fair Play)",
      author: "Eve Rodsky",
      focus: "Corresponsabilidad 50/50 · Método C–P–E",
      sheetMatch: "juego limpio",
      tags: ["equipo", "tension"],
      idea: "El agotamiento invisible no suele venir de «hacer tareas», sino de la carga mental: ser siempre quien recuerda, propone, organiza y tira del carro.",
      keys: [
        "Regla C–P–E (Concebir, Planificar y Ejecutar): quien asume una responsabilidad lleva las 3 fases completas, sin que el otro tenga que recordárselo ni supervisar.",
        "Esto también aplica al cuidado de la relación: alternar quién propone una cita, quién abre una lectura o quién inicia el check-in semanal.",
        "Estándar mínimo de cuidado (EMC): acordar juntos qué significa «bien hecho» para evitar fricciones y reproches silenciosos."
      ],
      rule: "Corresponsabilidad 50/50 real significa que ninguno tiene que ejercer de «jefe» o «recordatorio» del otro.",
      exerciseTitle: "Ejercicio 15 · Reparto C–P–E al 50/50 (Incluido Nuestro Espacio)",
      exerciseIntro: "Haced visible qué lleva cada uno de principio a fin (Concebir, Planificar y Ejecutar) esta semana.",
      fields: [
        { id: "cpe_sara", label: "1. Responsabilidades que lleva Sara de principio a fin (C–P–E) esta semana", placeholder: "Ej. Proponer la cita del sábado + ..." },
        { id: "cpe_martxe", label: "2. Responsabilidades que lleva Martxe de principio a fin (C–P–E) esta semana", placeholder: "Ej. Proponer cuándo leemos la siguiente ficha + preparar el plan del domingo..." },
        { id: "iniciativa", label: "3. Nuestro turno equilibrado para cuidar la pareja (sin que uno tire solo)", placeholder: "Ej. Semanas pares propone Sara / semanas impares propone Martxe (lectura y plan agradable)" }
      ]
    }
  ];
})();
