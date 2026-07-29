//interfaces:
//definir la estructura bade
//de un objeto (atributos, metodos)
interface pais{
    nombre:string,
    capital:string,
    moneda:string,
    ciudades:string[],
    datosDemograficos: {
        poblacion:number,
        densidadPoblacional:number
    },
    datosEconomicos:{
        pib:string
        ingresoPerCapita:string
        gini:number
    }
}


export default pais