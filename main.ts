let respondido = false
let tipo = 0
let n = 0
let determinante = ""
let tiempo = 0
input.onButtonPressed(Button.A, function () {
    respondido = true
    if (tipo == 1) {
        basic.showIcon(IconNames.Yes)
        music.playTone(523, music.beat(BeatFraction.Quarter))
        music.playTone(659, music.beat(BeatFraction.Quarter))
    } else {
        basic.showIcon(IconNames.No)
        music.playTone(131, music.beat(BeatFraction.Half))
    }
})
input.onGesture(Gesture.Shake, function () {
    n = randint(1, 32)
    respondido = false
    if (n == 1) {
        determinante = "el"
        tipo = 1
    }
    if (n == 2) {
        determinante = "la"
        tipo = 1
    }
    if (n == 3) {
        determinante = "los"
        tipo = 1
    }
    if (n == 4) {
        determinante = "las"
        tipo = 1
    }
    if (n == 5) {
        determinante = "un"
        tipo = 1
    }
    if (n == 6) {
        determinante = "una"
        tipo = 1
    }
    if (n == 7) {
        determinante = "unos"
        tipo = 1
    }
    if (n == 8) {
        determinante = "unas"
        tipo = 1
    }
    if (n == 9) {
        determinante = "este"
        tipo = 2
    }
    if (n == 10) {
        determinante = "esta"
        tipo = 2
    }
    if (n == 11) {
        determinante = "estos"
        tipo = 2
    }
    if (n == 12) {
        determinante = "estas"
        tipo = 2
    }
    if (n == 13) {
        determinante = "ese"
        tipo = 2
    }
    if (n == 14) {
        determinante = "esa"
        tipo = 2
    }
    if (n == 15) {
        determinante = "esos"
        tipo = 2
    }
    if (n == 16) {
        determinante = "esas"
        tipo = 2
    }
    if (n == 17) {
        determinante = "aquel"
        tipo = 2
    }
    if (n == 18) {
        determinante = "aquella"
        tipo = 2
    }
    if (n == 19) {
        determinante = "aquellos"
        tipo = 2
    }
    if (n == 20) {
        determinante = "aquellas"
        tipo = 2
    }
    if (n == 21) {
        determinante = "mi"
        tipo = 3
    }
    if (n == 22) {
        determinante = "mis"
        tipo = 3
    }
    if (n == 23) {
        determinante = "tu"
        tipo = 3
    }
    if (n == 24) {
        determinante = "tus"
        tipo = 3
    }
    if (n == 25) {
        determinante = "su"
        tipo = 3
    }
    if (n == 26) {
        determinante = "sus"
        tipo = 3
    }
    if (n == 27) {
        determinante = "nuestro"
        tipo = 3
    }
    if (n == 28) {
        determinante = "nuestra"
        tipo = 3
    }
    if (n == 29) {
        determinante = "nuestros"
        tipo = 3
    }
    if (n == 30) {
        determinante = "nuestras"
        tipo = 3
    }
    if (n == 31) {
        determinante = "vuestro"
        tipo = 3
    }
    if (n == 32) {
        determinante = "vuestra"
        tipo = 3
    }
    basic.showString(determinante)
    tiempo = 10
    mostrarContador(tiempo)
    while (tiempo > 0 && respondido == false) {
        basic.pause(1000)
        tiempo += 0 - 1
        mostrarContador(tiempo)
    }
    if (respondido == false) {
        basic.showIcon(IconNames.No)
        music.playTone(131, music.beat(BeatFraction.Half))
    }
})
input.onButtonPressed(Button.AB, function () {
    respondido = true
    if (tipo == 3) {
        basic.showIcon(IconNames.Yes)
        music.playTone(523, music.beat(BeatFraction.Quarter))
        music.playTone(659, music.beat(BeatFraction.Quarter))
    } else {
        basic.showIcon(IconNames.No)
        music.playTone(131, music.beat(BeatFraction.Half))
    }
})
input.onButtonPressed(Button.B, function () {
    respondido = true
    if (tipo == 2) {
        basic.showIcon(IconNames.Yes)
        music.playTone(523, music.beat(BeatFraction.Quarter))
        music.playTone(659, music.beat(BeatFraction.Quarter))
    } else {
        basic.showIcon(IconNames.No)
        music.playTone(131, music.beat(BeatFraction.Half))
    }
})
function mostrarContador (segundos: number) {
    // 10 LEDs encendidos al inicio (dos filas completas)
    if (segundos == 10) {
        basic.clearScreen()
        for (let x = 0; x <= 4; x++) {
            led.plot(x, 0)
            led.plot(x, 1)
        }
    }
    if (segundos == 9) {
        led.unplot(4, 1)
    }
    if (segundos == 8) {
        led.unplot(3, 1)
    }
    if (segundos == 7) {
        led.unplot(2, 1)
    }
    if (segundos == 6) {
        led.unplot(1, 1)
    }
    if (segundos == 5) {
        led.unplot(0, 1)
    }
    if (segundos == 4) {
        led.unplot(4, 0)
    }
    if (segundos == 3) {
        led.unplot(3, 0)
    }
    if (segundos == 2) {
        led.unplot(2, 0)
    }
    if (segundos == 1) {
        led.unplot(1, 0)
    }
    if (segundos == 0) {
        led.unplot(0, 0)
    }
}
