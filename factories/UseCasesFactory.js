import CorredoresDAO from "../Dao/CorredoresDao.js";
import CrearActualizarCorredor from "../usecases/CrearActualizarCorredor.js";
import ListarCorredores from "../usecases/ListarCorredores.js";

export default class UseCasesFactory {
    constructor() {
        this.dao = new CorredoresDAO();
    }

    getCrearActualizarCorredor() {
        return new CrearActualizarCorredor(this.dao);
    }

    getListarCorredores() {
        return new ListarCorredores(this.dao);
    }
}
