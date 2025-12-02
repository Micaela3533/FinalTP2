export default class CorredoresDAO {
    constructor() {
        this.corredores = new Map([
            ["COR123", { id: "COR123", latitud: -34.5000, longitud: -58.5000 }],
            ["RUN456", { id: "RUN456", latitud: -34.5001, longitud: -58.5001 }], 
            ["GOAL78", { id: "GOAL78", latitud: -34.6037, longitud: -58.3816 }]
        ]);
    }

    guardar(corredor) {
        this.corredores.set(corredor.id, corredor);
    }

    obtenerTodos() {
        return [...this.corredores.values()];
    }

    existe(id) {
        return this.corredores.has(id);
    }

    obtener(id) {
        return this.corredores.get(id);
    }
}
