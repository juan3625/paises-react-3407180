import chalk from "chalk"

export const imprimirPais = (nombrePais:string) => {
    console.log(
        chalk.
            bgBlueBright.
            red.
            italic(
                nombrePais.toUpperCase()
            )
    )
}

export const imprimirCapital = (nombreCapital:string) => {
    console.log(
        chalk.
            bgGray.
            blue.
            italic(
                nombreCapital.toUpperCase()
            )
    )
}

export const imprimirDatosBasicosPais = (dato: string ,
                                        valor: any) => {
    console.log(
            chalk.
            bgCyan.
            green.
            italic(
                `${dato}: ${valor}`
            )
    )
}

const imprimirCiudades = ( ciudades:string[]) => {
    console.log(chalk.yellow("Ciudades principales"))
    //recorrer el arreglo 
    ciudades.forEach( (ciudad: string) => {
        console.log(
            chalk.
            yellow(`- ${ciudad}`)
        )
    })
}

export default imprimirCiudades;