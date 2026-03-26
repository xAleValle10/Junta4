import "./style.css"

// 🧠 Estado del juego
const filas = 6
const columnas = 7

let matriz = Array.from({ length: filas }, () => Array(columnas).fill(""))
let juegoIniciado = false
let jugadorActual = "R"
let juegoTerminado = false

let nombreJugadorR = "Rojo"
let nombreJugadorY = "Amarillo"

// 🎯 Render del tablero
function renderTablero() {
  const tablero = document.getElementById("tablero")
  tablero.innerHTML = ""

  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < columnas; c++) {

      const celda = document.createElement("div")
      celda.className = `
  aspect-square bg-background border-2 border-outline-variant 
  flex items-center justify-center 
  ${juegoIniciado ? "cursor-pointer" : "cursor-not-allowed opacity-50"}
`

      celda.addEventListener("click", () => {
        colocarFicha(c)
      })

      // 🔴 ficha roja
      if (matriz[f][c] === "R") {
        const ficha = document.createElement("div")
        ficha.className = "w-[85%] h-[85%] bg-primary shadow-[inset_-4px_-4px_0_0_#640018,4px_4px_0_0_#13062b]"
        celda.appendChild(ficha)
      }

      // 🟡 ficha amarilla
      if (matriz[f][c] === "Y") {
        const ficha = document.createElement("div")
        ficha.className = "w-[85%] h-[85%] bg-secondary shadow-[inset_-4px_-4px_0_0_#574f00,4px_4px_0_0_#13062b]"
        celda.appendChild(ficha)
      }

      tablero.appendChild(celda)
    }
  }
}

// 🎮 Colocar ficha
function colocarFicha(columna) {
    if (!juegoIniciado) return
  if (juegoTerminado) return

  for (let f = filas - 1; f >= 0; f--) {
    if (matriz[f][columna] === "") {

      matriz[f][columna] = jugadorActual

      if (verificarGanador(f, columna)) {
        juegoTerminado = true
        renderTablero()

        const turno = document.getElementById("turno")
        const nombre = jugadorActual === "R" ? nombreJugadorR : nombreJugadorY
        turno.textContent = `Ganó ${nombre}`

        return
      }

      // cambiar turno
      jugadorActual = jugadorActual === "R" ? "Y" : "R"

      renderTablero()
      actualizarTurno()
      return
    }
  }

  alert("Columna llena")
}

// 🧠 Verificar ganador
function verificarGanador(fila, columna) {
  const direcciones = [
    [1, 0],
    [0, 1],
    [1, 1],
    [1, -1]
  ]

  for (let [df, dc] of direcciones) {
    if (contarEnDireccion(fila, columna, df, dc)) {
      return true
    }
  }

  return false
}

function contarEnDireccion(fila, columna, df, dc) {
  const valor = matriz[fila][columna]
  let contador = 1

  // positiva
  let f = fila + df
  let c = columna + dc

  while (dentro(f, c) && matriz[f][c] === valor) {
    contador++
    f += df
    c += dc
  }

  // negativa
  f = fila - df
  c = columna - dc

  while (dentro(f, c) && matriz[f][c] === valor) {
    contador++
    f -= df
    c -= dc
  }

  return contador >= 4
}

function dentro(f, c) {
  return f >= 0 && f < filas && c >= 0 && c < columnas
}

// 🔄 Turno UI
function actualizarTurno() {
  const turno = document.getElementById("turno")
  const nombre = jugadorActual === "R" ? nombreJugadorR : nombreJugadorY
  turno.textContent = `${nombre}`
  turno.className = jugadorActual === "R"
  ? "text-primary font-headline font-black text-2xl uppercase"
  : "text-secondary font-headline font-black text-2xl uppercase"
}

// ▶️ Iniciar juego
function iniciarJuego() {
    juegoIniciado = true
  const inputR = document.getElementById("jugadorR")
  const inputY = document.getElementById("jugadorY")
  

  nombreJugadorR = inputR.value || "Rojo"
  nombreJugadorY = inputY.value || "Amarillo"

  document.getElementById("jugadorR").disabled = true
document.getElementById("jugadorY").disabled = true
document.getElementById("btnIniciar").disabled = true
document.getElementById("jugadorR").classList.add("opacity-50")
document.getElementById("jugadorY").classList.add("opacity-50")
document.getElementById("btnIniciar").classList.add("disabled:opacity-50")
document.getElementById("btnIniciar").classList.add("disabled:cursor-not-allowed")
document.getElementById("turno1").classList.remove("hidden")

  actualizarTurno()
  renderTablero()
}

// 🔁 Reiniciar
function reiniciarJuego() {
  matriz = Array.from({ length: filas }, () => Array(columnas).fill(""))

  jugadorActual = "R"
  juegoTerminado = false
  document.getElementById("jugadorR").disabled = false
document.getElementById("jugadorY").disabled = false
document.getElementById("btnIniciar").disabled = false

document.getElementById("jugadorR").classList.remove("opacity-50")
document.getElementById("jugadorY").classList.remove("opacity-50")

document.getElementById("jugadorR").value = ""
document.getElementById("jugadorY").value = ""
document.getElementById("turno").textContent = ""
document.getElementById("turno").classList.add("hidden")
document.getElementById("turno1").classList.add("hidden")   
juegoIniciado = false

  
  renderTablero()

}

// 🎧 Eventos UI
document.addEventListener("DOMContentLoaded", () => {
  renderTablero()
  actualizarTurno()

  document.getElementById("btnIniciar").addEventListener("click", iniciarJuego)

  const resetBtn = document.querySelector("[data-reset]")
  if (resetBtn) {
    resetBtn.addEventListener("click", reiniciarJuego)
  }
})