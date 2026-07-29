import pais from "../interfaces/pais.interface"

//la lista de paises 
//a mostrar
export const paises: pais[] = [
    {
        nombre: "Colombia", 
        capital: "Bogotá",
        moneda: "COP",
        ciudades:[
            "Medellin", 
            "Cali",
            "Bucaramanga",
            "Santander"
        ],
        datosDemograficos:{
            poblacion:53474637,
            densidadPoblacional:46.84
        },
        datosEconomicos:{
            ingresoPerCapita:"7900USD",
            gini:0.531,
            pib:"539MUSD"
        }
    },

    {
        nombre: "España", 
        capital: "Madrid",
        moneda: "Euro",
        ciudades:[
            "Barcelona", 
            "Valencia",
            "Sevilla",
            "Zaragoza"
        ],
        datosDemograficos:{
            poblacion:49687120,
            densidadPoblacional:98.2
        },
        datosEconomicos:{
            ingresoPerCapita:"34.210 euros",
            gini:30.8,
            pib:"437MUSD"
        }
    },

    {
        nombre: "Portugal", 
        capital: "Lisboa",
        moneda: "Euro",
        ciudades:[
            "Oporto", 
            "Coimbra",
            "Coimbra",
            "Braga"
        ],
        datosDemograficos:{
            poblacion:10411834,
            densidadPoblacional:117
        },
        datosEconomicos:{
            ingresoPerCapita:"28.390euros",
            gini:0.309,
            pib:"346MUSD"
        }
    },

    {
        nombre: "Peru", 
        capital: "Lima",
        moneda: "Sol",
        ciudades:[
            "Trujillo", 
            "Chiclayo ",
            "Piura ",
            "Tacna "
        ],
        datosDemograficos:{
            poblacion:34157732,
            densidadPoblacional:26.82
        },
        datosEconomicos:{
            ingresoPerCapita:"19.200 USD",
            gini:0.40,
            pib:"341MUSD"
        }
    },

    
]