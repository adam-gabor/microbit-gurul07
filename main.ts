function rajzol () {
    haloDisplay.clear()
    haloDisplay.setZipLedColor(led_pozicio, kitronik_halo_hd.colors(ZipLedColors.Red))
    bled_pozicio = led_pozicio + 15
    cled_pozicio = led_pozicio + 30
    dled_pozicio = led_pozicio + 45
    if (bled_pozicio > 59) {
        bled_pozicio = bled_pozicio - 60
    }
    if (cled_pozicio > 59) {
        cled_pozicio = cled_pozicio - 60
    }
    if (dled_pozicio > 59) {
        dled_pozicio = dled_pozicio - 60
    }
    haloDisplay.setZipLedColor(bled_pozicio, kitronik_halo_hd.colors(ZipLedColors.Green))
    haloDisplay.setZipLedColor(cled_pozicio, kitronik_halo_hd.colors(ZipLedColors.Green))
    haloDisplay.setZipLedColor(dled_pozicio, kitronik_halo_hd.colors(ZipLedColors.Green))
    haloDisplay.show()
}
function tulmegy () {
    if (led_pozicio > 59) {
        led_pozicio = led_pozicio - 60
    }
    if (led_pozicio < 0) {
        led_pozicio = 60 + led_pozicio
    }
}
function atan_led (xx1: number, yy1: number) {
    if (xx1 == 0) {
        aled = 0
    } else if (yy1 == 0) {
        aled = 15
    } else {
        xxpyy = Math.abs(xx1) / Math.abs(yy1)
        if (xxpyy <= 1) {
            if (xxpyy <= 0.3839) {
                if (xxpyy <= 0.1584) {
                    if (xxpyy <= 0.0524) {
                        aled = 0
                    } else {
                        aled = 1
                    }
                } else {
                    if (xxpyy <= 0.2679) {
                        aled = 2
                    } else {
                        aled = 3
                    }
                }
            } else {
                if (xxpyy <= 0.6494) {
                    if (xxpyy <= 0.5095) {
                        aled = 4
                    } else {
                        aled = 5
                    }
                } else {
                    if (xxpyy <= 0.8098) {
                        aled = 6
                    } else {
                        aled = 7
                    }
                }
            }
        } else {
            if (xxpyy <= 2.6051) {
                if (xxpyy <= 1.5399) {
                    if (xxpyy <= 1.2349) {
                        aled = 8
                    } else {
                        aled = 9
                    }
                } else {
                    if (xxpyy <= 1.9626) {
                        aled = 10
                    } else {
                        aled = 11
                    }
                }
            } else {
                if (xxpyy <= 6.3138) {
                    if (xxpyy <= 3.7321) {
                        aled = 12
                    } else {
                        aled = 13
                    }
                } else {
                    if (xxpyy <= 19.0811) {
                        aled = 14
                    } else {
                        aled = 15
                    }
                }
            }
        }
    }
    if (yy1 > 0) {
        aled = 30 - aled
    }
    if (xx1 < 0) {
        aled = 60 - aled
    }
    if (aled >= 60) {
        aled = 0
    }
    return aled
}
let sebesseg = 0
let vektor = 0
let kulonbseg = 0
let yy = 0
let xx = 0
let xxpyy = 0
let aled = 0
let dled_pozicio = 0
let cled_pozicio = 0
let bled_pozicio = 0
let led_pozicio = 0
let haloDisplay: kitronik_halo_hd.ZIPHaloHd = null
haloDisplay = kitronik_halo_hd.createZIPHaloDisplay(60)
let led_uj = 0
let led_regi = 0
led_pozicio = 0
basic.forever(function () {
    xx = input.acceleration(Dimension.X)
    yy = input.acceleration(Dimension.Y)
    led_uj = atan_led(xx, yy)
    for (let index = 0; index < 4; index++) {
        kulonbseg = led_uj - led_pozicio
        if (kulonbseg > 29) {
            kulonbseg = kulonbseg - 60
        }
        if (kulonbseg < -29) {
            kulonbseg = kulonbseg + 60
        }
        if (kulonbseg > 0) {
            led_pozicio = led_pozicio + 1
            tulmegy()
        } else if (kulonbseg < 0) {
            led_pozicio = led_pozicio - 1
            tulmegy()
        }
        rajzol()
        vektor = Math.sqrt(xx ** 2 + yy ** 2)
        sebesseg = Math.map(vektor, 0, 1100, 20, 0)
        basic.pause(sebesseg)
    }
})
