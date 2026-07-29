import imprimirCiudades, { imprimirPais, 
         imprimirDatosBasicosPais }
    from "./funciones/funcionesChalk";

import { paises } from 
    "./data/listaPaises"

import pais from 
    "./interfaces/pais.interface";

//Recorrer paises:
paises.forEach((pais:pais)=>{
    imprimirPais(pais.nombre)
    imprimirDatosBasicosPais("Capital", pais.capital)
    imprimirDatosBasicosPais("Población", pais.datosDemograficos.poblacion)
    imprimirDatosBasicosPais("Densidad", pais.datosDemograficos.densidadPoblacional)
    imprimirDatosBasicosPais("Gini", pais.datosEconomicos.gini)
    imprimirDatosBasicosPais("PIB", pais.datosEconomicos.pib)
    console.log("________")
})

