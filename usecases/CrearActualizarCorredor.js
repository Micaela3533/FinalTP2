import Corredor from "../models/Corredor.js";
import Service from "../service/Service.js";

export default class CrearActualizarCorredor {
    constructor(dao) {
        this.dao = dao;
    }

    ejecutar(data) {
        const { id, latitud, longitud } = data;

        if (!/^[A-Za-z0-9]{6}$/.test(id)) {
            throw new Error("ID inválido: debe ser alfanumérico de 6 caracteres");
        }
        if (typeof latitud !== "number" || typeof longitud !== "number") {
            throw new Error("Latitud y longitud deben ser numéricas");
        }

        const corredor = new Corredor(id, latitud, longitud);
        this.dao.guardar(corredor);

        const alertas = Service.detectarAlertas(
            corredor,
            this.dao.obtenerTodos()
        );

        return { corredor, alertas };
    }
}
