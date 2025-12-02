export default class ListarCorredores {
    constructor(dao) {
        this.dao = dao;
    }

    ejecutar() {
        return this.dao.obtenerTodos();
    }
}
