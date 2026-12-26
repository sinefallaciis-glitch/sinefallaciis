---
titulo: Olvido de la tasa base
resumen: Un detector que falla poco señala a alguien y pensamos «¡culpable!». Pero si lo que busca es raro, muchos de los señalados pueden ser inocentes.
pregunta: "Sin contar esta prueba, ¿es algo frecuente o raro?"
fecha: 2026-12-26
publico: [jovenes, adultos]
fuentes:
  - "Kahneman, D. y Tversky, A. (1973). On the psychology of prediction. Psychological Review, 80(4), 237-251."
  - "Casscells, W., Schoenberger, A. y Graboys, T. B. (1978). Interpretation by physicians of clinical laboratory results. New England Journal of Medicine, 299(18), 999-1001."
  - "Gigerenzer, G. y Hoffrage, U. (1995). How to improve Bayesian reasoning without instruction: Frequency formats. Psychological Review, 102(4), 684-704."
  - "Koehler, J. J. (1996). The base rate fallacy reconsidered: Descriptive, normative, and methodological challenges. Behavioral and Brain Sciences, 19(1), 1-17."
  - "Weber-Wulff, D. y otros (2023). Testing of detection tools for AI-generated text. International Journal for Educational Integrity, 19, artículo 26."
etiquetas: [psicología, sesgos, probabilidad, inteligencia artificial, salud]
orden: 7
---

## Pruébalo: el detector de trabajos

En un instituto, 100 alumnos entregan un trabajo. Había que hacerlo sin inteligencia artificial (IA), pero **10 han
hecho trampa** y la han usado. Los otros **90** no.

El profesor no sabe quiénes son. Para averiguarlo, pasa los 100 trabajos por un detector (inventado). Es bueno, pero
falla 1 de cada 10 veces:

- De cada 10 trabajos hechos con IA, pilla 9 y se le escapa 1.
- De cada 10 trabajos hechos sin IA, marca 1 por error.

<div class="detector" data-detector></div>

<details>
<summary>La cuenta, paso a paso</summary>

- De los **10** que hicieron trampa, el detector pilla a **9**.
- De los **90** que no, marca por error a 1 de cada 10: otros **9**. Son **falsos positivos**.
- En total marca **18** trabajos: 9 con trampa y 9 sin ella.

El trabajo de Alba es uno de esos 18. ¿Ha hecho trampa? Con lo que sabemos, no se puede decir: la mitad de los
marcados sí y la otra mitad no.
</details>

## Qué es

El detector falla poco. Entonces, ¿por qué la mitad de los marcados son inocentes? Porque **hay muchos más inocentes que
tramposos**. Fallar con 1 de cada 10 parece poco. Pero hay 90 inocentes, así que son 9 personas: tantas como los tramposos que pilla.

La **tasa base** es lo frecuente que es algo en un grupo, antes de hacer ninguna prueba. Aquí, 10 tramposos de cada
100 alumnos.

El sesgo consiste en olvidarse de ese número. Pensamos: «El detector acierta 9 de cada 10 veces y ha marcado a Alba; casi seguro
que ha hecho trampa». Pero son dos cosas distintas:

- De los que hacen trampa, el detector marca a 9 de cada 10.
- De los que marca el detector, han hecho trampa 5 de cada 10.

**Cuanto más raro es lo que buscas, mayor es la parte de inocentes entre los señalados.**

## Más ejemplos

> «He oído cascos. ¡Una cebra!»

Una cebra hace ese ruido al andar, sí. Pero un caballo también, y por los caminos de España pasan muchos más caballos que
cebras. La pista encaja con los dos; lo que decide es cuál es más frecuente.

> «El banco me ha bloqueado la tarjeta: seguro que me han robado los datos.»

Puede ser, pero no es seguro: casi todas las compras son normales, así que muchos de esos avisos pueden saltar por
una compra tuya que al banco le pareció rara. Compruébalo llamando al número que viene en tu tarjeta. Si te ha llegado
un mensaje, no llames al número que ponga ni pulses sus enlaces.

> «La prueba ha dado positivo, y falla muy poco. Seguro que estoy enfermo.»

Si la enfermedad es muy rara y la prueba se hace a mucha gente sana, buena parte de los positivos pueden ser falsos positivos: personas sanas a las que la prueba da por enfermas. Por eso
muchas veces se hace una segunda prueba. Ni asustarse ni ignorarlo: preguntar al médico qué significa ese resultado
en tu caso. Si además tienes síntomas, la cuenta cambia.

### Lo que dicen los experimentos

- **Hasta en la facultad de Medicina.** Casscells y su equipo (1978) preguntaron a 60 médicos y estudiantes por una
  enfermedad que tiene 1 de cada 1.000 personas y una prueba que da positivo, por error, en el 5 % de los sanos. ¿Qué
  probabilidad hay de que alguien con un positivo esté enfermo? La respuesta más repetida fue 95 %. La correcta
  ronda el **2 %** (si la prueba detecta a todos los enfermos): de cada 1.000 personas, 1 está enferma y unas 50 sanas también dan
  positivo. Acertaron 11 de los 60.
- **Ingenieros y abogados.** Kahneman y Tversky (1973) dieron a los participantes descripciones de personas y les pidieron calcular la probabilidad
  de que cada una fuera ingeniera o abogada. A unos participantes les dijeron que en el grupo había 30 ingenieros y 70 abogados; a otros, lo contrario.
  Las respuestas casi no cambiaron: se fijaron en la descripción y apenas en el número. Sin descripción, en cambio, sí lo
  usaban bien.

## Por qué ocurre

- **La pista brilla y el número aburre.** Un aviso llama la atención. Un «10 de cada 100 usan IA», no.
- **Le damos la vuelta a la frase sin notarlo.** «El detector marca a casi todos los culpables» no es lo mismo que «casi
  todos los que marca son culpables».
- **Los porcentajes lo esconden.** Gigerenzer y Hoffrage (1995) vieron que se acierta bastante más cuando el
  problema se cuenta con personas («10 de cada 100») que con porcentajes.

## Cómo protegerse

- **Imagina a 100 personas (o a 1.000).** ¿Cuántas tienen de verdad lo que busca la prueba? ¿A cuántas marca por error? Compara
  los dos montones.
- **Pregunta por los falsos positivos.** «Acierta mucho» no basta: ¿a cuántos señala por error?
- **Usa el resultado para mirar mejor, no para sentenciar.** El profesor puede pedir a Alba que le cuente cómo hizo el
  trabajo o ver los borradores.

<div class="caja">

**Con matices.** Tener en cuenta la tasa base no quiere decir que los detectores no sirvan. Antes del detector, la sospecha
sobre Alba era de 10 entre 100; después, de 1 entre 2. Con este detector inventado, es una buena pista. Pero no es una prueba.

Tampoco olvidamos siempre la tasa base. Cuando suena la alarma de un coche aparcado, casi nadie piensa en un ladrón: hemos
oído demasiadas que saltan solas. Koehler (1996) revisó muchos estudios y concluyó que la gente casi siempre
tiene en cuenta la tasa base, unas veces más y otras menos, según cómo se le plantee el problema.

¿Y los detectores de IA de verdad? Weber-Wulff y otros (2023) probaron 14 y concluyeron que no eran ni precisos ni
fiables. Su fallo más común era dejar pasar textos de IA, pero algunos también marcaron textos escritos por personas. Las herramientas cambian deprisa, pero la pregunta sigue valiendo: ¿cuántos textos marcan por error?

</div>

## Para pensar

Un control de equipajes registra 1.000 maletas. Solo **una** lleva algo prohibido. La máquina siempre la pilla, pero
también pita sin motivo con 1 de cada 100 maletas. La máquina pita con la maleta de una viajera. ¿Qué es más probable: que
lleve algo prohibido o que la máquina se haya equivocado? Haz los dos montones antes de mirar.

<details>
<summary>Solución</summary>

Que la máquina se haya equivocado. Pita con la maleta prohibida (1) y, por error, con unas 10 de las otras 999. De unas 11 maletas señaladas, solo
una lleva algo. Aun así tiene sentido abrirlas: mirar 11 es mucho más fácil que mirar 1.000.
</details>

Hay avisos que compensan aunque fallen a menudo. El detector de humo hay que tomárselo en serio **siempre**, aunque otras veces haya sido una tostada:
si salta, avisa a un adulto; y si hay humo o fuego, salid de casa y llamad al 112.

Y ahora tú: busca algo que avise a tu alrededor (el filtro de correo basura, el antivirus, la alarma de una tienda). ¿Cuántas
veces avisa por error? ¿Compensa aguantar esos errores con tal de no perderse un aviso de verdad?

**Relacionadas:** el [sesgo de disponibilidad](/sesgos/sesgo-de-disponibilidad/) también nos hace calcular mal lo frecuente que es algo, y
la [generalización apresurada](/falacias/generalizacion-apresurada/) saca una regla de muy pocos casos.
