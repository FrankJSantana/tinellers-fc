// js/jugadores-datos.js — única fuente de datos de jugadores y partidos (fichas, estadísticas, fantasy).
// Para añadir una jornada:
//   1) añade el partido en PARTIDOS (gf, gc y, si los hubo, propia: goles que nos marcaron en propia puerta),
//   2) en cada jugador, añade esa jornada en "jornadas" con nota, goles, asistencias, paradas, amarillas, mvp y el análisis,
//      por ejemplo: 5: { nota: 8.50, goles: 1, asistencias: 2, mvp: false, analisis: [] },
//      Si no jugó: { estado: 'No jugó' } o { estado: 'Sancionado' }.
//   Nada más: la temporada (pj, goles, asistencias, paradas, mvp, amarillas), la media de cada jugador, los líderes,
//   la tabla y los goles de estadisticas.html y de la portada se calculan solos al final de este archivo.
// Datos opcionales de cada jornada: titular (true/false), tiros (a puerta, sin contar los goles), paradas (porteros),
// amarillas, rojas. Una sanción para una jornada futura se apunta ya: 6: { estado: 'Sancionado' } (el fantasy no deja ficharlo).
// El Fantasy puntúa con la nota, el resultado, titular, goles, asistencias, tiros, mvp, tarjetas y los goles encajados ("gc").
// "analisis" es el texto que explica la nota; cada elemento de la lista es un párrafo (vacío = «Análisis próximamente»).
// "media": si la escribes a mano manda sobre el cálculo (ahora no la usa nadie).
// Jornada jugada pero aún SIN NOTAS: pon el partido en PENDIENTES (no en PARTIDOS) y apunta ya goles, asistencias, etc.
//   La web enseña el resultado y las estadísticas, pero el Fantasy no la puntúa ni se envían los correos de puntos.
//   Cuando tengas las notas, añádelas y mueve el partido de PENDIENTES a PARTIDOS.
window.TINELLERS = {
  temporada: '2026',

  PARTIDOS: {
    1: { fecha: '18 oct', rival: 'Balkans FC', escudo: 'img/escudo-balkans.svg', local: false, gf: 3, gc: 2 },
    2: { fecha: '25 oct', rival: 'La Banda del Patio', escudo: 'img/escudo-banda-patio.svg', local: true, gf: 6, gc: 2 },
    // Jornada 3: 6–0 con goles de Alejandro Cuevas (3), Alfa Umaro y 2 en propia puerta (propia: 2).
    3: { fecha: '8 nov', rival: 'Cocidos Madrileños FC', escudo: 'img/escudo-cocidos.svg', local: false, gf: 6, gc: 0, propia: 2 },
    // Jornada 4: 1–4 ante La Trese FC, gol de Alfa Umaro. Notas y alineación estimadas (no se registraron
    // las estadísticas de ese partido): mal partido de todos.
    4: { fecha: '15 nov', rival: 'La Trese FC', escudo: 'img/escudo-la-trese.svg', local: true, gf: 1, gc: 4 },
    // Jornada 5: 2–6 con goles de Luis Núñez (3), Alfa Umaro (2) y Alejandro Cuevas. Notas con la opción B
    // (media de los entrenadores de 0 a 10 + bonus, máximo 10).
    5: { fecha: '22 nov', rival: 'El Club de Carl', escudo: 'img/escudo-club-de-carl.svg', local: false, gf: 6, gc: 2 },
    // Jornada 6: 5–3 a Les Fifiwis con goles de Gilbert De Jesus (2), Jefferson Marte, Esteban Morales y Fidel Escalante;
    // asistencias de Gilbert, Jefferson, Eloy y Luis. Notas del informe de los entrenadores (base de 0 a 10 + bonus, máximo 10);
    // a Luis se le suma su asistencia (+0,30), que no estaba en el informe. MVP: Fidel Escalante.
    6: { fecha: '29 nov', rival: 'Les Fifiwis', escudo: 'img/escudo-les-fifiwis.svg', local: true, gf: 5, gc: 3 },
    // Jornada 7: 2–5 en Hortaleza con hat-trick de Alejandro Cuevas y doblete de Luis Núñez;
    // asistencias de Jefferson (2), Alfa, Gilbert y Arian (que hizo 7 paradas). Notas del informe de los entrenadores.
    // MVP: Arian Burguillo. Titulares: Arian, Alfa, Fidel, Esteban, Jefferson, Luis y Alejandro.
    7: { fecha: '13 dic', rival: 'Hortaleza Eleven FC', escudo: 'img/escudo-hortaleza-eleven.svg', local: false, gf: 5, gc: 2 }
  },

  // Jugadas, pero a la espera de las notas (ver arriba): el Fantasy aún no las puntúa.
  // Ejemplo: 8: { fecha: '20 dic', rival: 'Lineal King', escudo: 'img/escudo-lineal-king.svg', local: true, gf: 0, gc: 0 }
  PENDIENTES: {},

  JUGADORES: [
    {
      id: 'arian-burguillo', foto: 'img/jugadores/arian-burguillo.webp', nombre: 'Arian Burguillo', dorsal: 1, puesto: 'Portero y capitán', portero: true,
      jornadas: {
        1: { nota: 7.67, goles: 0, paradas: 3, mvp: false, analisis: ["Dio 3 paradas en todo el partido, en el que el rival tiró poco. Encajó dos goles, uno de ellos de penalti. Buena comunicación, aunque fue un partido desapercibido para él."] },
        2: { nota: 10.00, goles: 0, paradas: 9, mvp: true, analisis: ["MVP indiscutible: 9 paradas que dejaron al equipo como el de menos goles encajados de la liga. Buen posicionamiento y comunicación en los balones salientes; sin él el partido pudo quedar muy ajustado o incluso perderse, y sus paradas mantuvieron fuerte al equipo. A mejorar: demasiados balones largos al delantero que acababan en posesión rival."] },
        3: { nota: 8.90, goles: 0, asistencias: 0, paradas: 8, mvp: false, analisis: ["Nota con el nuevo sistema: 7,40 de base sobre 8,5 (posicionamiento 10, solidez defensiva 10, comunicación 8,5, aportación ofensiva 9, decisiones con balón 6) y +1,50 de bonus (tope; las estadísticas suman 1,70): 8 paradas (+1,20) y portería a cero (+0,50).", "Además evitó dos situaciones de gol saliendo del área."] },
        4: { titular: true, nota: 5.80, goles: 0, mvp: false, analisis: [] },
        5: { titular: true, nota: 7.20, goles: 0, mvp: false, analisis: [] },
        6: { titular: true, nota: 8.55, goles: 0, paradas: 5, mvp: false, analisis: ["Nota: 7,80 de base (táctica 9, defensa 8, comunicación 8, ataque 7, con balón 7) y +0,75 de bonus por 5 paradas.", "Cinco paradas y muy buena colocación (9), con defensa y comunicación en 8. Bajan algo su nota la salida de balón y las decisiones con el pie (7). Encajó tres goles."] },
        7: { titular: true, nota: 9.25, goles: 0, asistencias: 1, paradas: 7, mvp: true, analisis: ["Nota: 7,80 de base (táctica 7, defensa 9, comunicación 7, ataque 9, con balón 7) y +1,45 de bonus: 7 paradas (+1,05) y 1 asistencia (+0,40).", "Siete paradas y una asistencia desde la portería, algo que no se ve todos los días. Muy firme bajo palos (9 en solidez defensiva) y también aportó en la salida (9 en aportación ofensiva). Posicionamiento, comunicación y decisiones con balón se quedan en 7. Encajó dos goles."] }
      }
    },
    {
      id: 'alfa-junior-umaro', nombre: 'Alfa Junior Umaro', dorsal: 4, puesto: 'Jugador de campo',
      jornadas: {
        1: { nota: 9.75, goles: 1, asistencias: 1, mvp: false, analisis: ["Titular, con 1 gol y 1 asistencia; pudo ser MVP perfectamente. Jugó todo el partido sin cambios, dio pases con visión y marcó el gol de la victoria. Solo se le corrigió que invadiera la posición de Luis en una ocasión. Partido de 10."] },
        2: { nota: 9.90, goles: 2, asistencias: 1, mvp: false, analisis: ["Titular los 50 minutos, con 2 goles y 1 asistencia. Se inventó él solo sus goles, con buen regate, presión, posicionamiento y tiro. Partido súper completo, nada que criticar: 10/10 para el míster."] },
        3: { nota: 8.07, goles: 1, asistencias: 0, mvp: false, analisis: ["Nota con el nuevo sistema: 6,97 de base sobre 8,5 (posicionamiento 6, solidez defensiva 9, comunicación 7, aportación ofensiva 10, decisiones con balón 9) y +1,10 de bonus: 1 gol (+0,50), 1 autogol del rival provocado (+0,20) y portería a cero (+0,40)."] },
        4: { titular: true, nota: 6.40, goles: 1, mvp: false, analisis: [] },
        5: { titular: true, nota: 7.90, goles: 2, asistencias: 1, mvp: false, analisis: [] },
        6: { titular: true, nota: 8.40, goles: 0, mvp: false, analisis: ["Nota: 8,40 de base (táctica 9, defensa 9, comunicación 6, ataque 9, con balón 9), sin bonus individual.", "Un 9 en táctica, defensa, ataque y juego con balón: de lo más completo del equipo. Esta vez no marcó ni asistió, y la comunicación (6) es lo que le impide estar más arriba."] },
        7: { titular: true, nota: 6.10, goles: 0, asistencias: 1, mvp: false, analisis: ["Nota: 5,80 de base (táctica 4, defensa 5, comunicación 5, ataque 7, con balón 8) y +0,30 de bonus por 1 asistencia.", "Dio la asistencia del primer gol y tomó buenas decisiones con balón (8). Tuvo que salirse de su posición para cubrir el hueco que dejó Jefferson en el medio. Partido discreto en lo demás: 7 en ataque, 5 en defensa y comunicación, y 4 en posicionamiento."] }
      }
    },
    {
      id: 'luis-nunez', foto: 'img/jugadores/luis-nunez.webp', nombre: 'Luis Núñez', dorsal: 6, puesto: 'Capitán',
      jornadas: {
        1: { nota: 9.43, goles: 1, asistencias: 1, mvp: false, analisis: ["Titular de mediapunta, con 1 gol y 1 asistencia. De los tres posibles MVP, el míster lo situó tercero. Sin él no había transición de balón: buen reparto de pases y posicionamiento, hizo lo que se le pidió al 100%, con todos los tiros a las frontales y buena compenetración con Alfa. Fue más líder aquí que en la jornada 2."] },
        2: { nota: 5.78, goles: 0, asistencias: 1, mvp: false, analisis: ["Titular de mediapunta, con 1 asistencia. Partido flojo del capitán: lo notó perdido, con poca comunicación frente a la jornada 1 y algunas decisiones fáciles, quizá por nervios. Muy buena compenetración con Alfa. Pisó posiciones de los laterales y dejó al rival distribuir por el medio; pases flojos y pocos tiros. Aun así, sin él no hay transición de balón: el equipo bajó mucho cuando lo sentó."] },
        3: { nota: 4.97, goles: 0, asistencias: 1, mvp: false, analisis: ["Nota con el nuevo sistema: 4,42 de base sobre 8,5 (posicionamiento 6,5, solidez defensiva 5, comunicación 6, aportación ofensiva 4,5, decisiones con balón 4) y +0,55 de bonus: 1 asistencia (+0,30) y portería a cero (+0,25)."] },
        4: { titular: true, nota: 5.50, goles: 0, mvp: false, analisis: [] },
        5: { titular: true, nota: 9.70, goles: 3, asistencias: 1, mvp: true, analisis: [] },
        6: { titular: true, nota: 8.10, goles: 0, asistencias: 1, mvp: false, analisis: ["Nota: 7,80 de base (táctica 9, defensa 7, comunicación 6, ataque 8, con balón 9) y +0,30 de bonus por 1 asistencia.", "Muy bien colocado (9) y con buenas decisiones con balón (9), además de aportar en ataque (8) y dar una asistencia. Le bajan la nota la comunicación (6) y la solidez defensiva (7)."] },
        7: { titular: true, nota: 7.40, goles: 2, asistencias: 0, mvp: false, analisis: ["Nota: 6,40 de base (táctica 3, defensa 6, comunicación 7, ataque 9, con balón 7) y +1,00 de bonus por 2 goles.", "Doblete del capitán y gran aportación ofensiva (9). Pero no tuvo un sitio fijo: a ratos de extremo, a ratos de central y a ratos de lateral. Eso explica el 3 en posicionamiento, su nota más baja, y una defensa justa (6). Comunicación y decisiones con balón en 7."] }
      }
    },
    {
      id: 'esteban-morales', foto: 'img/jugadores/esteban-morales.webp', nombre: 'Esteban Morales', dorsal: 8, puesto: 'Capitán',
      jornadas: {
        1: { nota: 5.00, goles: 0, asistencias: 1, mvp: false, analisis: ["Titular de lateral. Partido desapercibido casi siempre, pero jugó bien en equipo: dio una asistencia sin gol que dejó a Alfa solo ante el portero y destacó sobre todo en los pases. Alguna vez se posicionó mal por el cansancio; tuvo una defensa rígida y en ataque hizo jugar a los compañeros. Provocó el penalti del rival."] },
        2: { nota: 6.00, goles: 0, amarillas: 1, mvp: false, analisis: ["Suplente. Partido normalito comparado con la jornada 1: buenos pases y buen repliegue, pero muy desapercibido tanto en defensa como en ataque. Vio una tarjeta amarilla. Como capitán, le falta presencia en el campo."] },
        3: { nota: 6.12, goles: 0, asistencias: 0, mvp: false, analisis: ["Nota con el nuevo sistema: 5,87 de base sobre 8,5 (posicionamiento 8, solidez defensiva 7,5, comunicación 4, aportación ofensiva 7,5, decisiones con balón 7,5) y +0,25 de bonus por portería a cero."] },
        4: { titular: true, nota: 4.80, goles: 0, mvp: false, analisis: [] },
        5: { titular: true, nota: 6.60, goles: 0, mvp: false, analisis: [] },
        6: { titular: true, nota: 8.90, goles: 1, mvp: false, analisis: ["Nota: 8,40 de base (táctica 10, defensa 8, comunicación 8, ataque 8, con balón 8) y +0,50 de bonus por 1 gol.", "Un 10 en posicionamiento y táctica: estuvo siempre donde tenía que estar. Rindió a buen nivel en todo lo demás (8 en los cuatro criterios) y marcó su primer gol en liga."] },
        7: { titular: true, nota: 5.60, goles: 0, asistencias: 0, mvp: false, analisis: ["Nota: 5,60 de base (táctica 5, defensa 8, comunicación 4, ataque 5, con balón 6), sin bonus.", "Partido desapercibido, pero robó buenos balones: su mejor nota es la solidez defensiva (8). Cero aportación ofensiva (5), y se quedó corto en comunicación (4), posicionamiento (5) y decisiones con balón (6)."] }
      }
    },
    {
      id: 'jefferson-marte', foto: 'img/jugadores/jefferson-marte.webp', nombre: 'Jefferson Marte', dorsal: 10, puesto: 'Jugador de campo',
      jornadas: {
        1: { nota: 3.71, goles: 0, mvp: false, analisis: ["Titular de central. Para el míster fue el partido más flojo del equipo: un gol vino por él y comprometió al portero unas tres veces en los primeros 10 minutos. Se sentó y volvió en la segunda parte de medio centro, donde también estuvo muy perdido en posición y decisiones. No era su día, no le salió nada."] },
        2: { nota: 7.09, goles: 0, mvp: false, analisis: ["Titular de medio recuperador. Buen partido comparado con la jornada 1: imperial en el medio campo pese a la altura del rival, ganó balones aéreos, fue un tanque en los duelos físicos y se entendió bien con su lateral, Nacho. Diez minutos perfectos para lo que se le pidió. A mejorar: se cansa muy pronto y le falta hablar más."] },
        3: { nota: 6.23, goles: 0, asistencias: 0, mvp: false, analisis: ["Nota con el nuevo sistema: 5,78 de base sobre 8,5 (posicionamiento 7, solidez defensiva 8, comunicación 4,5, aportación ofensiva 8, decisiones con balón 6,5) y +0,45 de bonus: 1 autogol del rival provocado (+0,20) y portería a cero (+0,25)."] },
        4: { titular: true, nota: 5.20, goles: 0, mvp: false, analisis: [] },
        5: { titular: true, nota: 8.40, goles: 0, asistencias: 2, amarillas: 1, mvp: false, analisis: [] },
        6: { titular: true, nota: 9.00, goles: 1, asistencias: 1, mvp: false, analisis: ["Nota: 8,20 de base (táctica 9, defensa 8, comunicación 8, ataque 8, con balón 8) y +0,80 de bonus: 1 gol (+0,50) y 1 asistencia (+0,30).", "Gol y asistencia. Muy bien en lo táctico (9) y sólido en todo lo demás: defensa, comunicación, ataque y juego con balón (8). Un partido completo en el medio del campo."] },
        7: { titular: true, nota: 7.40, goles: 0, asistencias: 2, mvp: false, analisis: ["Nota: 6,80 de base (táctica 3, defensa 9, comunicación 6, ataque 9, con balón 7) y +0,60 de bonus por 2 asistencias.", "Dos asistencias y muy completo en las dos áreas (9 en defensa y en ataque). Pero se puso de doble central, que no es lo que pidió el míster: obligó a Alfa a salirse de su posición y dejó el medio campo muy solo. Por eso el 3 en posicionamiento."] }
      }
    },
    {
      id: 'sebas-rodriguez-yanez', nombre: 'Sebas Rodriguez Yañez', dorsal: 11, puesto: 'Jugador de campo',
      jornadas: {
        1: { nota: 6.14, goles: 0, mvp: false, analisis: ["Suplente que jugó en banda. Defendió con picardía, como se le pidió, tomó buenas decisiones y jugó en equipo. Lo único a corregir: subía demasiado a la delantera siendo defensa."] },
        2: { nota: 7.00, goles: 0, mvp: false, analisis: ["Cubriendo varias posiciones, es hasta ahora el mejor parche para cubrir y dar descanso a otros jugadores. Frente a la jornada 1 minimiza fallos, corrige errores y va ganando opciones de titularidad. Gestionó su rol y su tiempo a la perfección, siempre con picardía. No sube más la nota porque, cuando genere peligro con pases y tiros, será el parche perfecto del equipo."] },
        3: { estado: 'No jugó' },
        4: { titular: false, nota: 4.50, goles: 0, mvp: false, analisis: [] },
        5: { titular: false, nota: 5.30, goles: 0, mvp: false, analisis: [] },
        6: { estado: 'No jugó' },
        7: { titular: false, nota: 4.20, goles: 0, asistencias: 0, mvp: false, analisis: ["Nota: 4,20 de base (táctica 4, defensa 8, comunicación 3, ataque 3, con balón 3), sin bonus.", "Perdido todo el partido. Solo destacó en defensa (8); en el resto se quedó muy bajo: 4 en posicionamiento y 3 en comunicación, ataque y decisiones con balón."] }
      }
    },
    {
      id: 'eloy-marte', nombre: 'Eloy Marte', dorsal: 14, puesto: 'Jugador de campo',
      jornadas: {
        1: { nota: 3.89, goles: 0, mvp: false, analisis: ["Partido desapercibido como titular; fue cambiado un par de veces por el cansancio. Buena presión en campo rival, aunque alguna sobraba para evitar la fatiga. Generó pocas ocasiones de gol, pero arrastró la marca de los defensas rivales en varias ocasiones."] },
        2: { nota: 7.91, goles: 0, asistencias: 1, mvp: false, analisis: ["Titular de 9. Buen partido: a diferencia de la jornada 1, presionó con mucha cabeza. Su asistencia nace de una presión por la espalda que dejó solo a Alfa ante el portero. Tuvo dos palos y no marcó por mala suerte; se posicionó donde debía. A mejorar: para ser un 9 debe aprovechar más las ocasiones que le da el equipo."] },
        3: { estado: 'No jugó' },
        4: { titular: true, nota: 4.60, goles: 0, mvp: false, analisis: [] },
        5: { titular: true, nota: 5.70, goles: 0, mvp: false, analisis: [] },
        6: { titular: false, nota: 6.30, goles: 0, asistencias: 1, mvp: false, analisis: ["Nota: 6,00 de base (táctica 6, defensa 8, comunicación 6, ataque 6, con balón 4) y +0,30 de bonus por 1 asistencia.", "Dio una asistencia y cumplió en defensa (8). Las decisiones con balón (4) son su punto más flojo y le restan nota, y en táctica, comunicación y ataque se quedó en 6."] },
        7: { titular: false, nota: 4.20, goles: 0, asistencias: 0, mvp: false, analisis: ["Nota: 4,20 de base (táctica 7, defensa 8, comunicación 2, ataque 2, con balón 2), sin bonus.", "Perdido todo el partido. Cumplió en lo defensivo (8 en solidez y 7 en posicionamiento), pero comunicación, aportación ofensiva y decisiones con balón se quedan en 2, y eso hunde la nota."] }
      }
    },
    {
      id: 'piero-malasquez', foto: 'img/jugadores/piero-malasquez.webp', nombre: 'Piero Malasquez', dorsal: 16, puesto: 'Jugador de campo',
      jornadas: {
        1: { nota: 9.29, goles: 1, mvp: true, analisis: ["Era un perfil desconocido para todos y, al faltar Fidel, jugó de titular y sorprendió a todos. Evitó errores de los laterales que podían acabar en un 1 contra 1 con el portero, marcó desde la frontal del área, no falló ni un regate, comunicó muy bien y fue el líder de la defensa. MVP merecidísimo."] },
        2: { nota: 8.71, goles: 1, mvp: false, analisis: ["Titular de central. Buen partido, a ratos desapercibido. Hizo de capitán de la defensa, lideró el posicionamiento de los laterales y nunca dejó el área al descubierto. Marcó el gol que abrió el marcador, con buena aceleración. Defensa impecable, nada que criticar."] },
        3: { nota: 8.13, goles: 0, asistencias: 1, mvp: false, analisis: ["Nota con el nuevo sistema: 7,23 de base sobre 8,5 (posicionamiento 9, solidez defensiva 8, comunicación 7,5, aportación ofensiva 9, decisiones con balón 9) y +0,90 de bonus: 1 asistencia (+0,40) y portería a cero (+0,50)."] },
        4: { titular: true, nota: 5.00, goles: 0, mvp: false, analisis: [] },
        5: { titular: true, nota: 6.63, goles: 0, rojas: 1, mvp: false, analisis: [] },
        6: { estado: 'Sancionado' },   // tarjeta roja en la J5: no puede jugar la J6
        7: { estado: 'No jugó' }
      }
    },
    {
      id: 'junior-de-jesus', nombre: 'Junior De Jesus', dorsal: 22, puesto: 'Jugador de campo',
      jornadas: {
        1: { estado: 'No jugó' },
        2: { nota: 6.89, goles: 1, mvp: false, analisis: ["Suplente de 9. Primer tiempo muy flojo: lento, con poca actitud y perdido mientras entraba en sintonía con el equipo. En el segundo cambió por completo: hizo el rol de 9 que se pide, bajó las pelotas del portero y del equipo, jugó de cara al mediapunta, tuvo dos cabezazos que no entraron por poco, marcó 1 gol y estuvo bien posicionado en los córners. Si sigue así sumará más minutos en la segunda parte."] },
        3: { estado: 'No jugó' },
        4: { estado: 'No jugó' },
        5: { estado: 'No jugó' },
        6: { estado: 'No jugó' },
        7: { estado: 'No jugó' }
      }
    },
    {
      id: 'nacho-escalante', nombre: 'Nacho Escalante', dorsal: 23, puesto: 'Jugador de campo',
      jornadas: {
        1: { nota: 6.88, goles: 0, mvp: false, analisis: ["Entró de suplente. Buen ataque pero mala organización en defensa en la primera parte. En la segunda dejó de regatear en la salida de defensa, se posicionó donde correspondía y basculó bien la pelota. Su nivel le ganó la titularidad para la jornada 2."] },
        2: { nota: 7.08, goles: 0, mvp: false, analisis: ["Titular de lateral izquierdo. Partido desapercibido con buena comunicación y posicionamiento. Se la jugó atrás varias veces, pero esta vez fue más culpa del equipo que suya: hubo tramos sin apoyo y con descolocación total, y tuvo que ir un par de veces a la banda opuesta a recuperar por un compañero descolgado. A mejorar: las decisiones en el medio campo."] },
        3: { estado: 'No jugó' },
        4: { estado: 'No jugó' },
        5: { estado: 'No jugó' },
        6: { estado: 'No jugó' },
        7: { titular: false, nota: 6.00, goles: 0, asistencias: 0, mvp: false, analisis: ["Nota: 6,00 de base (táctica 6, defensa 7, comunicación 5, ataque 5, con balón 7), sin bonus.", "Partido desapercibido, pero robó buenos balones (7 en solidez defensiva) y cumplió con balón (7). Cero aportación ofensiva (5) y poca comunicación (5)."] }
      }
    },
    {
      id: 'fidel-escalante-mateo', foto: 'img/jugadores/fidel-escalante.webp', nombre: 'Fidel Escalante', dorsal: 25, puesto: 'Jugador de campo',
      jornadas: {
        1: { estado: 'No jugó' },
        2: { estado: 'Sancionado' },
        3: { nota: 6.71, goles: 0, asistencias: 0, mvp: false, analisis: ["Nota con el nuevo sistema: 6,21 de base sobre 8,5 (posicionamiento 8,5, solidez defensiva 8,5, comunicación 5,5, aportación ofensiva 6, decisiones con balón 8) y +0,50 de bonus por portería a cero."] },
        4: { titular: false, nota: 4.70, goles: 0, mvp: false, analisis: [] },
        5: { titular: false, nota: 6.20, goles: 0, mvp: false, analisis: [] },
        6: { titular: true, nota: 10.00, goles: 1, mvp: true, analisis: ["Nota: 9,40 de base (táctica 10, defensa 9, comunicación 10, ataque 8, con balón 10) y +0,60 de bonus por 1 gol.", "MVP de la jornada como defensa central: ganó todos los duelos aéreos, no perdió ni un balón y no le regatearon ni una vez. Además marcó su primer gol de la temporada."] },
        7: { titular: true, nota: 6.40, goles: 0, asistencias: 0, mvp: false, analisis: ["Nota: 6,40 de base (táctica 4, defensa 8, comunicación 8, ataque 5, con balón 7), sin bonus.", "Sólido en defensa y en comunicación (8) y correcto con balón (7). Pero a veces subía y obligaba a los medios a cubrirle la espalda, lo que dejaba al equipo sin salida de balón: de ahí el 4 en posicionamiento. Poca aportación en ataque (5)."] }
      }
    },
    {
      id: 'alejandro-cuevas', foto: 'img/jugadores/alejandro-cuevas.webp', nombre: 'Alejandro Cuevas', dorsal: 90, puesto: 'Jugador de campo',
      jornadas: {
        1: { estado: 'No jugó' },
        2: { nota: 9.36, goles: 2, asistencias: 1, mvp: false, analisis: ["Suplente en mediapunta, delantero y lateral, volviendo de una lesión (el míster no la tuvo en cuenta en la nota). De lateral y mediapunta, sin presión: en defensa se sentía uno menos, pero en ofensiva marcó el ritmo de todo el equipo, dio transición con los laterales y salía con facilidad de presiones de cuatro. De delantero, peligro en cada balón que tocaba: 2 goles, con auténticos golazos, y 1 asistencia en menos de 20 minutos. Dio capitanía dentro y fuera del campo. La nota se resiente solo por la falta de presión."] },
        3: { nota: 8.64, goles: 3, asistencias: 0, tiros: 2, mvp: true, analisis: ["Nota con el nuevo sistema: 7,14 de base sobre 8,5 (posicionamiento 7,5, solidez defensiva 6, comunicación 10, aportación ofensiva 9,5, decisiones con balón 9) y +1,50 de bonus (tope; las estadísticas suman 1,60): 3 goles (+1,20), 2 tiros a puerta (+0,30) y portería a cero (+0,10)."] },
        4: { titular: false, nota: 5.30, goles: 0, mvp: false, analisis: [] },
        5: { titular: false, nota: 6.80, goles: 1, asistencias: 1, mvp: false, analisis: [] },
        6: { titular: true, nota: 6.20, goles: 0, mvp: false, analisis: ["Nota: 6,20 de base (táctica 7, defensa 5, comunicación 8, ataque 6, con balón 5), sin bonus individual.", "Aportó liderazgo (8 en comunicación) y estuvo bien colocado (7), pero en ataque se quedó en 6 y esta vez no marcó ni asistió. La solidez defensiva y las decisiones con balón (5) son lo que más baja su nota."] },
        7: { titular: true, nota: 8.00, goles: 3, asistencias: 0, mvp: false, analisis: ["Nota: 6,80 de base (táctica 4, defensa 2, comunicación 8, ataque 10, con balón 10) y +1,20 de bonus por 3 goles.", "Hat-trick y balón a casa: una máquina de goles, de 10 en ataque y con balón, y con voz en el campo (8 en comunicación). Pero presionó cero, estuvo más pendiente de hablar que de atender al juego y bajaba a sacar la pelota cuando no es su función. Por eso el 2 en solidez defensiva y el 4 en posicionamiento dejan su nota en 8."] }
      }
    },
    {
      id: 'gilbert-natanael-de-jesus', foto: 'img/jugadores/gilbert-natanael-de-jesus.webp', nombre: 'Gilbert Natanael De Jesus', dorsal: 99, puesto: 'Jugador de campo',
      jornadas: {
        3: { estado: 'No jugó' },
        4: { estado: 'No jugó' },
        5: { estado: 'No jugó' },
        6: { titular: false, nota: 10.00, goles: 2, asistencias: 1, mvp: false, analisis: ["Nota: 9,60 de base (táctica 10, defensa 10, comunicación 9, ataque 10, con balón 9) y +1,60 de bonus: 2 goles (+1,20) y 1 asistencia (+0,40), con el tope de 10.", "Debut en liga: partido redondo desde la defensa, con dos goles y una asistencia, y la base más alta del equipo. El que más juego generó y el segundo mejor jugador del partido: el mejor debut de la historia del club."] },
        7: { titular: false, nota: 8.20, goles: 0, asistencias: 1, mvp: false, analisis: ["Nota: 7,80 de base (táctica 9, defensa 8, comunicación 8, ataque 6, con balón 8) y +0,40 de bonus por 1 asistencia.", "Muy bien colocado (9) y fiable en defensa, liderazgo y juego con balón (8). Dio la asistencia del segundo gol. Lo único por debajo es la aportación ofensiva (6)."] }
      }
    }
  ]
};

// ---------- Cálculos: lo que se puede sacar de las jornadas no se escribe a mano ----------
(function (D) {
    const dos = n => Math.round(n * 100) / 100;
    // Todas las jornadas jugadas: las puntuadas (PARTIDOS) y las que esperan notas (PENDIENTES)
    D.JUGADOS = Object.assign({}, D.PARTIDOS, D.PENDIENTES || {});
    D.ULTIMA = Math.max(...Object.keys(D.JUGADOS).map(Number));   // última jornada jugada
    D.JUGADORES.forEach(j => {
        const jugadas = Object.values(j.jornadas).filter(r => !r.estado);
        const suma = k => jugadas.reduce((a, r) => a + (r[k] || 0), 0);
        j.temporada = {
            pj: jugadas.length, goles: suma('goles'), asistencias: suma('asistencias'),
            paradas: suma('paradas'), mvp: jugadas.filter(r => r.mvp).length, amarillas: suma('amarillas'), rojas: suma('rojas')
        };
        if (typeof j.media !== 'number') {
            const notas = jugadas.map(r => r.nota).filter(n => typeof n === 'number');
            j.media = notas.length ? dos(notas.reduce((a, n) => a + n, 0) / notas.length) : null;
        }
    });
})(window.TINELLERS);
