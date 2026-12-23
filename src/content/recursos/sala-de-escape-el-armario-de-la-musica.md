---
titulo: "Sala de escape: el armario de la música"
resumen: Un armario, un candado de cuatro cifras y cuatro sobres con acertijos. ¿Consigues abrirlo sin adivinar?
fecha: 2026-12-23
publico: [mayores, educadores]
formato: retos
etiquetas: [acertijos, juego, aula, lógica, misterio]
fuentes:
  - "Wason, P. C. (1968). Reasoning about a rule. Quarterly Journal of Experimental Psychology, 20(3), 273-281. https://doi.org/10.1080/14640746808400161"
orden: 8
---

Candela, la profe de música, ha cerrado su armario con un candado de cuatro cifras. En la puerta ha pegado
una nota:

> Dentro hay una sorpresa para toda la clase. La combinación está en estos cuatro sobres: cada uno esconde
> una cifra. Aviso: aquí no vale adivinar. —Candela

Coge papel y lápiz. Abre los sobres en orden y apunta las cuatro cifras.

<section class="sobre">

## Sobre 1: tres tarjetas

Dentro hay tres tarjetas. Cada una lleva un número y una frase:

- **Tarjeta roja, número 2:** «La primera cifra es la mía».
- **Tarjeta azul, número 7:** «La primera cifra no es la mía».
- **Tarjeta verde, número 4:** «La primera cifra no es la de la tarjeta roja».

Detrás, Candela ha escrito: «Una de las tres tarjetas tiene la primera cifra del candado. Y **solo una de las tres
frases es verdad**».

**Primera cifra:** el número de la tarjeta buena.

<details class="no-imprimir"><summary>Dame una pista</summary>

Haz como si la primera cifra fuera el 2. ¿Cuántas frases serían verdad? Haz lo mismo con el 7 y con el 4.

</details>

</section>

<section class="sobre">

## Sobre 2: la regla de la estrella

Candela guarda sus instrumentos en cajas y tiene una regla: **«Si una caja tiene una estrella en la tapa,
dentro hay un instrumento de madera»**.

Quiere saber si la regla se ha cumplido en estas cuatro cajas. ¿Cuáles hay que mirar por fuerza?

- **Caja 1.** Está cerrada. En la tapa hay una estrella.
- **Caja 2.** Está cerrada. En la tapa no hay ninguna estrella.
- **Caja 3.** Está abierta. Dentro hay unas castañuelas de madera. La tapa está boca abajo.
- **Caja 4.** Está abierta. Dentro hay un triángulo de metal. La tapa está boca abajo.

Puedes abrir las cajas cerradas y dar la vuelta a las tapas. Pero elige **solo las cajas que hace
falta mirar** para saber si la regla se ha cumplido.

**Segunda cifra:** la suma de los números de esas cajas.

<details class="no-imprimir"><summary>Dame una pista</summary>

En cada caja, pregúntate: «¿Podría encontrar aquí algo que rompa la regla?». Si la respuesta es no, no hace
falta mirarla.

</details>

</section>

<section class="sobre">

## Sobre 3: el piano del aula

Por el pasillo se dice que el piano tiene una tecla que no suena. Seis personas lo cuentan:

- **Aina:** «Pulsé todas las teclas, una por una. Hay una que no suena».
- **Bruno:** «Es segurísimo. Me lo ha dicho Aina, que toca genial».
- **Carla:** «Yo estaba con Aina cuando lo probó. Yo llevaba los cascos puestos y no oí nada, pero le vi la cara y lo supe».
- **Dani:** «Ayer, tocando una canción, una tecla no sonó. La pulsé tres veces más, y nada».
- **Elsa:** «Lo pone en la pizarra. Lo ha escrito Bruno».
- **Fran:** «¡Pero si lo dice todo el mundo!».

**Tercera cifra:** ¿cuántas de estas personas han comprobado por sí mismas que hay una tecla que no suena?

<details class="no-imprimir"><summary>Dame una pista</summary>

Pregúntale a cada persona: «¿Y tú cómo lo sabes?». Busca a quien pulsó la tecla y escuchó.

</details>

</section>

<section class="sobre">

## Sobre 4: ¿qué baqueta suena más fuerte?

Candela tiene una duda: ¿el tambor suena más fuerte con la baqueta gorda que con la fina? Para saberlo, ha
dejado caer una baqueta sobre un tambor cinco veces:

| Prueba | Baqueta | Tambor | Altura |
|---|---|---|---|
| 1 | gorda | grande | 40 cm |
| 2 | fina | pequeño | 40 cm |
| 3 | gorda | pequeño | 10 cm |
| 4 | fina | grande | 10 cm |
| 5 | fina | pequeño | 10 cm |

Ha apuntado cómo sonó el tambor en cada prueba. Pero solo hay **dos pruebas** que, al compararlas, responden a su duda.

**Cuarta cifra:** la suma de los números de esas dos pruebas.

<details class="no-imprimir"><summary>Dame una pista</summary>

Si cambias dos cosas a la vez, no sabes a cuál de las dos se debe la diferencia. Busca dos pruebas en las que cambie
la baqueta y todo lo demás sea igual.

</details>

</section>

## El candado

¿Tienes las cuatro cifras? Apúntalas antes de mirar dentro.

<form class="candado no-imprimir" data-candado="7528" hidden>
<p id="candado-ayuda">Escribe las cuatro cifras, en el orden de los sobres.</p>
<div class="candado-cifras" role="group" aria-label="Combinación del candado" aria-describedby="candado-ayuda">
<label>Sobre 1<input type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label>
<label>Sobre 2<input type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label>
<label>Sobre 3<input type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label>
<label>Sobre 4<input type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label>
</div>
<button type="submit" class="boton-candado">Abrir el candado</button>
<p class="candado-aviso" role="status" aria-live="polite"></p>
</form>

<details class="armario" id="dentro-del-armario"><summary>Dentro del armario (con las soluciones)</summary>

**La combinación es 7-5-2-8.** ¡Clic!

Dentro hay una caja enorme llena de *kazoos*, unos tubitos con una membrana: tarareas dentro y suenan
como un pato resfriado. Hay uno para cada persona de la clase. Y otra nota: «Ya habéis pensado bastante. ¡Ahora,
a hacer ruido!».

En el aula de al lado, el profe de mates cierra la puerta despacito.

**Sobre 1: un 7.** Si la cifra fuera el 2, serían verdad la frase roja y la azul: dos. Si fuera el 4, la azul
y la verde: otra vez dos. Con el 7, solo es verdad la verde. No hacía falta adivinar: bastaba con **probar cada
opción** y ver cuál encajaba.

**Sobre 2: 1 + 4 = 5.** En la caja 1 podría haber algo que no fuera de madera. Y la tapa de la caja 4 podría
tener una estrella. Las dos podrían romper la regla. ¿Y la caja 3? Con estrella o sin ella, la regla se
cumple, porque nadie ha dicho que las cajas sin estrella no puedan guardar madera. Por eso mismo
tampoco importa la caja 2. Mirar la 3 es buscar un «sí» que no demuestra nada. Se parece a lo que pasa con
el [sesgo de confirmación](/sesgos/sesgo-de-confirmacion/): buscamos lo que encaja y olvidamos lo que podría
llevarnos la contraria.

**Sobre 3: un 2.** Solo Aina y Dani pulsaron la tecla y escucharon. Bruno, Elsa y Fran repiten lo que han oído
o leído, y Carla lo adivinó por una cara. Bruno hace bien en escuchar a Aina, pero él
no lo ha comprobado. Seis voces, pero dos comprobaciones. Que lo diga mucha gente no basta para que sea verdad.
Creer que sí basta es una [apelación a la mayoría](/falacias/apelacion-a-la-mayoria/).

**Sobre 4: 3 + 5 = 8.** En las dos, el tambor es el pequeño y la altura, 10 cm. Solo cambia la baqueta. En las
pruebas 1 y 2, por ejemplo, cambian la baqueta y el tambor: si una suena más, no sabes si es por la
baqueta o por el tambor. Si le
echas la culpa a la baqueta sin más, puedes caer en la [causa falsa](/falacias/causa-falsa/).
¿Y cuál suena más? Haz tú la prueba, y repítela varias veces.

</details>

## Ahora tú: el quinto sobre

Inventa un sobre nuevo para el armario. La solución tiene que ser una sola cifra, y tiene que poder
**demostrarse**. Pruébalo con alguien. Si llega a otra cifra con buenas razones, ¡no ha fallado! Es tu acertijo el
que necesita un arreglo.

## Para pensar

- ¿Fallaste algún sobre que te parecía fácil? ¿Qué te despistó?
- ¿A quién le preguntarías tú si el piano funciona? ¿Por qué?
- Quieres saber si estudias mejor con música. ¿Qué dejarías igual y qué cambiarías?

<div class="caja">

**Para docentes y familias (30-40 minutos).** Imprimid la ficha y recortad cada sobre. Las soluciones salen
en una hoja aparte: guardadla hasta el final. Se juega por equipos de tres o cuatro. Una sola persona adulta hace
de candado para toda la clase: cada equipo le dice sus cuatro cifras y ella solo contesta «se abre» o «no se abre». Si tenéis un candado de combinación de verdad y una caja,
mejor. Las pistas no se imprimen: tened esta página abierta y leédselas a quien se atasque.

El sobre 2 es el más difícil y es normal fallarlo. Adapta la tarea de selección de Wason (1968). En su versión
clásica, con letras y números, la mayoría de los adultos también se equivoca. Si alguien elige la caja 3, preguntad: «Y si no tuviera estrella, ¿se
rompería la regla?».

¿Queréis más? Probad [Elige tu camino: el poto mustio](/recursos/elige-tu-camino-el-poto-mustio/) o
[El rumor del patio](/recursos/el-rumor-del-patio/).

</div>
