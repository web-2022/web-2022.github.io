// KFV · Banco de preguntas: 10 versiones equivalentes por pregunta.
// La clave es el número de la pregunta base (0 a 19). La versión 0 es la original.
// Todas las versiones de una pregunta miden lo mismo y mantienen el mismo sentido
// (si en la original estar "de acuerdo" es bueno, en todas sus versiones también).
window.KFV_BANCO = {

/* ── TU PREPARACIÓN PERSONAL ── */
// 0 · Estar bien a solas (de acuerdo = bueno)
0:[
 "Me siento bien estando solo/a; no busco pareja para llenar un vacío o escapar de la soledad.",
 "Si esta relación no empezara, sé que podría estar bien por mi cuenta.",
 "Disfruto mi propia compañía y no necesito una pareja para sentirme completo/a.",
 "Busco pareja porque quiero compartir mi vida, no porque me sienta vacío/a.",
 "Puedo pasar un fin de semana sin compañía y sentirme tranquilo/a.",
 "Mi bienestar no depende de tener a alguien a mi lado.",
 "Estar soltero/a no me angustia ni me hace sentir menos.",
 "Si pienso en seguir sin pareja un tiempo más, me siento en paz.",
 "Tengo una vida propia (amistades, metas, actividades) que me llena sin necesidad de pareja.",
 "No estoy buscando a alguien para dejar de sentirme solo/a."
],
// 1 · Relación anterior cerrada (de acuerdo = bueno)
1:[
 "Ya superé mi relación anterior: no pienso en volver ni comparo constantemente.",
 "Puedo hablar de mi expareja con calma, sin rabia ni nostalgia fuerte.",
 "Mi relación pasada está cerrada; ya no espero nada de esa persona.",
 "Ya no reviso las redes de mi ex ni busco saber de su vida.",
 "No comparo a esta persona con mi expareja.",
 "Siento que aprendí de mi última relación y la dejé atrás.",
 "Si mi ex me buscara, no me movería el piso.",
 "No estoy empezando esta relación para olvidar a otra persona.",
 "Me tomé un tiempo después de mi última ruptura antes de abrirme a alguien nuevo.",
 "Pensar en mi relación anterior ya no me duele como antes."
],
// 2 · Estabilidad personal (de acuerdo = bueno)
2:[
 "Tengo una estabilidad básica (trabajo o estudios, orden en mis finanzas) para sostener una relación.",
 "Mi vida está lo suficientemente ordenada como para darle espacio a una pareja.",
 "Podría cubrir mis propios gastos sin depender de otra persona.",
 "Tengo claro hacia dónde va mi vida en lo laboral o en los estudios.",
 "Mis deudas están bajo control y tengo un plan para pagarlas.",
 "No espero que una pareja resuelva mis problemas económicos.",
 "Cumplo mis compromisos personales (trabajo, estudios, pagos) con regularidad.",
 "Tengo metas propias en marcha, independientes de cualquier relación.",
 "Si la relación terminara, podría sostenerme por mi cuenta.",
 "Siento que estoy en un buen momento personal para iniciar algo serio."
],
// 3 · Responsabilidad propia (de acuerdo = bueno)
3:[
 "Sé reconocer mis errores y pedir disculpas sin justificarme.",
 "Cuando me equivoco, lo admito sin buscar excusas.",
 "Puedo pedir perdón sin agregar \"pero tú también...\".",
 "Cuando me critican, primero escucho antes de defenderme.",
 "Me resulta natural decir \"tienes razón, me equivoqué\".",
 "En una discusión, puedo reconocer la parte que me toca.",
 "Pedir disculpas no me hace sentir que pierdo.",
 "Suelo ver mi responsabilidad en los problemas, no solo la de los demás.",
 "Cuando hiero a alguien, me esfuerzo por reparar el daño.",
 "Acepto las críticas justas sin sentirme atacado/a."
],

/* ── CONOCIMIENTO MUTUO ── */
// 4 · Tiempo y situaciones reales (de acuerdo = bueno)
4:[
 "Conozco a esta persona hace suficiente tiempo y la he visto en situaciones distintas (estrés, cansancio, problemas).",
 "He visto cómo reacciona esta persona cuando las cosas le salen mal.",
 "Ya compartimos momentos difíciles, no solo salidas agradables.",
 "Conozco cómo es esta persona en su día a día, no solo cuando nos vemos.",
 "Sé cómo se comporta esta persona cuando está cansada o de mal humor.",
 "Nos conocemos desde hace tiempo y no solo en la etapa de enamoramiento.",
 "He visto a esta persona manejar un problema real y sé cómo lo hace.",
 "Conozco sus hábitos, sus manías y lo que le estresa.",
 "Hemos pasado juntos por al menos una situación complicada.",
 "Siento que conozco a la persona real, no solo su mejor versión."
],
// 5 · Su entorno (de acuerdo = bueno)
5:[
 "Conozco a su familia y amigos, y ella/él conoce a los míos.",
 "He compartido tiempo con su familia y sus amistades cercanas.",
 "Esta persona me ha presentado a la gente importante de su vida.",
 "Mi familia y mis amigos ya conocen a esta persona.",
 "Sé cómo es la relación de esta persona con su familia.",
 "Conozco a las personas con las que esta persona pasa su tiempo.",
 "Ambos nos hemos integrado, aunque sea un poco, al entorno del otro.",
 "Sé cómo trata esta persona a su familia y a sus amigos.",
 "No hay una parte de su vida social que me oculte.",
 "Conocemos mutuamente a las personas más cercanas del otro."
],
// 6 · Su historia amorosa (de acuerdo = bueno)
6:[
 "Sé por qué terminaron sus relaciones anteriores y su explicación me parece coherente.",
 "Conozco la historia amorosa de esta persona y me la contó con honestidad.",
 "Cuando habla de sus exparejas, reconoce también su parte en lo que pasó.",
 "Su versión sobre sus rupturas anteriores ha sido siempre la misma.",
 "Sé qué aprendió esta persona de sus relaciones pasadas.",
 "Esta persona habla con respeto de sus relaciones anteriores.",
 "No hay temas importantes de su pasado amoroso que evite contarme.",
 "Entiendo cómo terminó su última relación y no me genera dudas.",
 "Su historia amorosa no muestra un patrón que me preocupe.",
 "Conversamos con sinceridad sobre nuestras relaciones anteriores."
],
// 7 · Presión para avanzar (de acuerdo = MALO)
7:[
 "Me siento presionado/a a formalizar rápido (por la edad, la familia, un embarazo o la soledad).",
 "Siento que \"ya es hora\" de tener pareja y eso me empuja a decidir rápido.",
 "Mi familia o la suya nos presiona para formalizar.",
 "Estoy avanzando más rápido de lo que me gustaría.",
 "Me da miedo pedir más tiempo para conocernos.",
 "Estamos pensando en convivir o casarnos más por comodidad o necesidad que por decisión.",
 "Siento que si no avanzo ahora, voy a perder mi oportunidad.",
 "Las decisiones de la relación \"se han ido dando\" sin que las conversemos.",
 "Hay algo externo (edad, embarazo, dinero, soledad) que me apura a formalizar.",
 "Si nadie opinara, iría más lento en esta relación."
],

/* ── COMUNICACIÓN Y CONFLICTOS ── */
// 8 · Discutir sin agresión (de acuerdo = bueno)
8:[
 "Cuando discutimos, podemos hablar sin insultos, gritos ni burlas.",
 "Nuestras discusiones se mantienen respetuosas aunque estemos molestos.",
 "Aun enojados, nos hablamos sin faltarnos el respeto.",
 "En nuestras peleas no hay gritos ni palabras hirientes.",
 "Podemos estar en desacuerdo sin atacarnos.",
 "Cuando algo nos molesta, lo decimos sin agredir al otro.",
 "Nuestras discusiones se centran en el problema, no en ofendernos.",
 "Cuando la discusión sube de tono, sabemos parar a tiempo.",
 "Nunca hemos llegado a insultarnos o humillarnos en una pelea.",
 "Discutimos como un equipo que busca una solución, no como rivales."
],
// 9 · Reconciliarse (de acuerdo = bueno)
9:[
 "Después de un desacuerdo, logramos arreglarlo y reconciliarnos.",
 "Cuando peleamos, alguno da el primer paso para hacer las paces.",
 "Nuestras peleas no duran días; encontramos la forma de reconciliarnos.",
 "Después de discutir, solemos terminar más cerca que antes.",
 "Sabemos pedirnos perdón y volver a estar bien.",
 "Los problemas que discutimos suelen terminar en algún acuerdo.",
 "Cuando uno de los dos intenta hacer las paces, el otro lo acepta.",
 "No acumulamos rencores después de una discusión.",
 "Podemos hablar con calma de una pelea una vez que pasó.",
 "Tenemos formas que nos funcionan para reconciliarnos."
],
// 10 · Desprecio (de acuerdo = MALO, alerta roja)
10:[
 "A veces me trata con desprecio, sarcasmo o me hace sentir menos.",
 "Esta persona se burla de mí, de mi aspecto o de mis ideas.",
 "Me corrige o me deja en ridículo delante de otras personas.",
 "Usa el sarcasmo para hacerme sentir mal.",
 "Siento que esta persona me mira \"desde arriba\".",
 "Cuando hablo, a veces pone los ojos en blanco o me ignora con desdén.",
 "Me ha dicho cosas humillantes, aunque luego diga que era broma.",
 "Hace comentarios despectivos sobre mi familia, mi trabajo o mis gustos.",
 "Siento que esta persona no me respeta como su igual.",
 "Después de hablar con esta persona, a veces me siento menos valioso/a."
],
// 11 · Hablar sin miedo (de acuerdo = bueno)
11:[
 "Puedo decirle lo que pienso sin miedo a cómo va a reaccionar.",
 "Me siento libre de expresar mis opiniones con esta persona.",
 "Puedo decirle que algo me molestó sin temer su reacción.",
 "No necesito medir mis palabras para evitar que se enoje.",
 "Puedo estar en desacuerdo con esta persona con tranquilidad.",
 "Siento que esta persona me escucha cuando le digo lo que siento.",
 "Puedo contarle mis preocupaciones sin que se burle o se moleste.",
 "Con esta persona puedo ser honesto/a sin sentir miedo.",
 "Si algo no me gusta, se lo digo sin rodeos y lo toma bien.",
 "No me callo cosas importantes por temor a su reacción."
],

/* ── VALORES Y PROYECTO DE VIDA ── */
// 12 · Hijos (de acuerdo = bueno)
12:[
 "Estamos de acuerdo sobre tener (o no tener) hijos.",
 "Ya hablamos sobre hijos y queremos lo mismo.",
 "Coincidimos en si queremos hijos, cuántos y más o menos cuándo.",
 "No hay diferencias importantes entre nosotros sobre tener hijos.",
 "Sé con claridad qué piensa esta persona sobre tener hijos, y coincidimos.",
 "Si llegaran hijos, tenemos ideas parecidas sobre cómo criarlos.",
 "El tema de los hijos no es un punto de conflicto entre nosotros.",
 "Ninguno espera que el otro \"cambie de opinión\" sobre los hijos.",
 "Ya conversamos sobre los hijos que cada uno tiene o quiere tener.",
 "Nuestros planes sobre la familia que queremos formar son compatibles."
],
// 13 · Dinero (de acuerdo = bueno)
13:[
 "Manejamos el dinero de forma parecida (ahorro, deudas, gastos).",
 "Tenemos hábitos de gasto y ahorro compatibles.",
 "Conozco la situación económica de esta persona y ella/él conoce la mía.",
 "Podemos hablar de dinero sin incomodidad ni secretos.",
 "Estamos de acuerdo en cómo manejaríamos los gastos si viviéramos juntos.",
 "Ninguno oculta deudas o gastos importantes al otro.",
 "Nuestra forma de ver el dinero no nos genera peleas.",
 "Tenemos prioridades parecidas sobre en qué gastar y cuánto ahorrar.",
 "Sé si esta persona tiene deudas y cómo piensa pagarlas.",
 "Ninguno de los dos quiere controlar el dinero del otro."
],
// 14 · Valores y estilo de vida (de acuerdo = bueno)
14:[
 "Coincidimos en los temas que son importantes para nosotros (fe, dónde vivir, el rol de la familia).",
 "Tenemos valores parecidos en lo que más nos importa.",
 "Estamos de acuerdo sobre dónde y cómo nos gustaría vivir.",
 "Nuestras creencias o nuestra fe no son un motivo de conflicto.",
 "Ya hablamos de cómo repartiríamos las tareas de la casa y estamos de acuerdo.",
 "Ninguno espera que el otro cambie su forma de vida para estar juntos.",
 "Coincidimos en el lugar que tendrán nuestras familias en nuestras decisiones.",
 "Conozco los temas no negociables de esta persona y son compatibles con los míos.",
 "Imaginamos un día a día parecido para nuestro futuro.",
 "Nuestras diferencias de estilo de vida son pequeñas y podemos manejarlas."
],
// 15 · Mismo tipo de relación (de acuerdo = bueno)
15:[
 "Queremos lo mismo de la relación (algo serio y a largo plazo, o no).",
 "Ambos buscamos el mismo tipo de compromiso.",
 "Sé con claridad qué espera esta persona de nuestra relación.",
 "Tenemos una idea parecida de cómo será la relación en unos años.",
 "Ninguno está \"viendo qué pasa\" mientras el otro busca algo serio.",
 "Ya hablamos de exclusividad y estamos de acuerdo.",
 "Entendemos la fidelidad de la misma manera.",
 "Hablamos con claridad de lo que queremos de esta relación y coincidimos.",
 "Ambos tenemos claro para qué queremos estar juntos.",
 "Nuestros planes de pareja a futuro coinciden."
],

/* ── CONFIANZA Y RESPETO ── */
// 16 · Coherencia (de acuerdo = bueno)
16:[
 "Es una persona coherente: lo que dice coincide con lo que hace.",
 "Esta persona cumple lo que promete.",
 "Puedo confiar en su palabra.",
 "Es la misma persona en público y en privado.",
 "Sus explicaciones son claras y no cambian según a quién se las cuenta.",
 "Cuando dice que hará algo, lo hace.",
 "No tengo que estar justificando su comportamiento ante otros.",
 "Sus acciones me dan seguridad, no solo sus palabras.",
 "Rara vez me ha fallado en algo que me prometió.",
 "Lo que muestra al inicio coincide con lo que veo con el tiempo."
],
// 17 · Control (de acuerdo = MALO, alerta roja)
17:[
 "Revisa mi celular, controla con quién hablo o intenta alejarme de mi familia y amigos.",
 "Se molesta cuando salgo con mis amigos o veo a mi familia.",
 "Me pide contraseñas o pruebas de dónde y con quién estoy.",
 "Decide o critica cómo me visto o con quién puedo hablar.",
 "Siento que tengo que pedirle permiso para hacer mis cosas.",
 "Desde que estoy con esta persona, veo menos a mi gente porque a ella/él no le gusta.",
 "Tengo que cuidar lo que digo o hago para que no se enoje.",
 "Se pone muy celoso/a y me lo reclama con frecuencia.",
 "Me llama o escribe constantemente para saber dónde estoy.",
 "Me hace sentir culpable cuando paso tiempo sin él/ella."
],
// 18 · Mentiras (de acuerdo = MALO, alerta roja)
18:[
 "Me ha mentido en cosas importantes o le he descubierto engaños.",
 "He descubierto cosas importantes que esta persona me ocultó.",
 "Me ha engañado con otra persona o tengo pruebas de que lo hizo.",
 "Sus explicaciones no cuadran y he descubierto mentiras.",
 "Mantiene conversaciones o contactos que me oculta.",
 "Me ha mentido sobre su estado civil, sus hijos, sus deudas u otro tema serio.",
 "Cuando descubro una mentira, la minimiza o me culpa por enterarme.",
 "Me encuentro revisando sus cosas porque no creo lo que me dice.",
 "Ya me ha prometido cambiar después de mentirme y lo volvió a hacer.",
 "Siento que no conozco toda la verdad sobre esta persona."
],
// 19 · Respeto a mis límites (de acuerdo = bueno)
19:[
 "Respeta mis límites, mi tiempo y mis decisiones.",
 "Cuando le digo que no, lo acepta sin insistir.",
 "Respeta mi espacio personal y mi privacidad.",
 "No me presiona para hacer cosas que no quiero.",
 "Respeta mis decisiones aunque no esté de acuerdo.",
 "Puedo poner un límite y sé que lo va a respetar.",
 "Me siento libre de hacer cosas por mí sin que se moleste.",
 "Respeta mi tiempo con mi familia, mis amigos y mis actividades.",
 "Nunca ha intentado obligarme a nada.",
 "Cuando le pido algo importante para mí, lo toma en serio."
]
};
