const textos = {
    "c1p1": "Holaaa Bebe, feliz cumple mi niñita hermosa 🩵 felices 16 pulguita!! Me alegra estar en tu vida un cumpleaños más 💕 aunque ahora estemos distanciadas y no lo podamos festejar juntas físicamente quiero que sepas que me encanto haberlo hecho el año pasado, espero algún día podamos volver a estar juntas 💘 gracias por hacerme parte de tu vida y formar parte de la mía, le agradezco a Dios por tu amistad y tú presencia, gracias por confiar en mi para aconsejarte 😭💖 desde el primer día que te conocí me caiste super mega bien!! En el 2024 fue uno de mis años favoritos porque conoci a muchos de mis amigos actuales y uno de ellos eres tú 💕 aunque al principio del año casi no hablábamos aún recuerdo que nos<br>",
    "c1p2": "sonreíamos (me daba pena hablarte) y no me arrepiento de que al final si nos volvimos amigas, pase muchos momentos felices contigo, compartimos risas irrepetibles así como momentos tristes, sin embargo las dos estuvimos presentes para la otra, gracias mi pulguita 💕 te extraño mucho mucho, te mando muchísimos saludos y besos, recuerda que estoy para lo que necesites, Dios te bendiga y te guíe en cada uno de tus sueños, pasos y desiciones 🩵 ¡¡¡felices 16 velitas!!!<br>-Ivonne",
    "c2": "Holi holi! Feliz cumpleaños preciosas sabes que te quiero musho mucho mucho muchísimo mochote y sobre todo te extraño, que sigas cumpliendo muchos años más de vida y que todo te salga super bien, que Diosito te bendiga y te cuide siempre, pásatela increíble en tu día, espero que te gusten mucho tus regalitos jiji te lo mereces, te mando un fuerte abrazo y muchos besitos 💗 tqm!<br>-Emy",
    "c3": "¡Feliz cumpleaños, Beberly! 🎂✨ Espero que este nuevo año de vida esté lleno de alegrías, sueños cumplidos y momentos inolvidables. Eres una persona increíble y te mereces lo mejor hoy y siempre. ¡Disfruta mucho tu día! 🥳💖<br>-Dulce",
    "c4p1": "Hola bebaaa, feliz cumpleee, espero que te la pases muy bien y que cumplas muchos años más, te quiero mucho, te extraño demasiado, no sabes cuánta falta me haces pero primero Dios nos vamos a volver a ver, gracias por estar conmigo siempre, por apoyarme en todo, por nunca dejarme sola cuando más te necesité, gracias por ser una de mis mejores amigas.",
    "c4p2": "A pesar de la distancia siempre vamos a estar juntas, espero que este año sea de muchas bendiciones para ti, que logres todas tus metas y que siempre seas muy feliz, te mando un fuerte abrazo y un beso enorme, te quiero muchooo mi pulguita hermosa. 🩵✨<br>-Katy",
    "c5": "Feliz cumple mi pulguita, te quiero mucho mucho, espero que te la pases súper bien en tu día, que Dios te bendiga siempre y que cumplas muchos años más, gracias por tu amistad, por ser como eres, nunca cambies, te extraño demasiado, espero vernos pronto. 💖🎂<br>-Pricila",
    "c6": "Ella, mi amiga ella<br>Ella, que para mi siempre a estado<br>Mi amiga bella<br>La luz en mi oscuridad<br>Ella que para mi siempre a estado<br>Ella con esos ojos brillantes<br>Su pelo rizado<br>Sus sonrisas despreocupadas<br>Y su corazón inmenso<br>No hay amiga a la que yo mas quiera<br>Ella me rescato de mi soledad<br>Me vio como persona crecer<br>Estuvo en las buenas y en las malas<br>Y le debo tanto respeto por jamás alejarse<br>-Feliz cumpleaños mi niña<br>Beberly",
    "c7": "Holiiii esposa mia, hace mucho no te llamaba asi jsjsj quiero desearte un cumple muy bendecido y alegre yo se que no será igual que como en Guate pero permítete disfrutar, te extraño día a día, y ahora soy yo la que le dice a Jostin que ESE lugar esta bonito para una película, te envío un gran abrazo y espero te guste este regalo, recuerda de cuidarte porque aunque estés lejos igual me preocupo por tu salud, te tomas todas tus pastillas y no dejes pasar ningún síntoma, tambien eh visto varias veces a ti eggs y esta más narizón y horrible JAJAJAJAJJA ojalá burlarme contigo, te amo mucho mi bebe, felices 16. Att: Eliu",
    "c8": "Feliz cumpleaños beberly! La verdad no se que decirte mas que agradecerte por los consejos que me has dado, por todas las risas y experiencias que hemos tenido, desde regañarnos mutuamente hasta celebrar pequeñas cosas, has sido la mejor amiga que he tenido, y te deseo lo mejor en este día tan especial para ti, después de todo no se cumplen 16 todos los días, deseo que te la pases bien y sobretodo que cumplas muchos años mas, y obviamente que algún día pronto regreses a Guatemal, después de todo no creo ser el único al que le gustaría verte una vez mas en persona, tqm Beberly"
};

function escribir(id, texto) {
    const elemento = document.getElementById(id);
    if (!elemento) return;
    elemento.innerHTML = "";
    let i = 0;
    function tipo() {
        if (i < texto.length) {
            if (texto.substr(i, 4) === "<br>") {
                elemento.innerHTML += "<br>";
                i += 4;
            } else {
                elemento.innerHTML += texto.charAt(i);
                i++;
            }
            setTimeout(tipo, 30);
        }
    }
    tipo();
}

// Tiempos de inicio (cada 60 segundos según el giro de la página)
setTimeout(() => escribir("c1p1", textos.c1p1), 60000);  // Aparece tras flip 1
setTimeout(() => escribir("c1p2", textos.c1p2), 120000); // Aparece tras flip 2
setTimeout(() => escribir("c2", textos.c2), 180000);     // Aparece tras flip 3 (atrás)
setTimeout(() => escribir("c3", textos.c3), 180000);     // Aparece tras flip 3 (adelante)
setTimeout(() => escribir("c4p1", textos.c4p1), 300000); // Aparece tras flip 5
setTimeout(() => escribir("c4p2", textos.c4p2), 300000);
setTimeout(() => escribir("c5", textos.c5), 360000);     // Aparece tras flip 6
setTimeout(() => escribir("c6", textos.c6), 420000);     // Aparece tras flip 7 (Poema)
setTimeout(() => escribir("c7", textos.c7), 480000);     // Aparece tras flip 8
setTimeout(() => escribir("c8", textos.c8), 540000);     // Aparece tras flip 9