
class Controller{ 

      constructor(factory) {
        this.factory = factory;
    }

    crearOActualizar = (req, res) => {
        try {
        console.log("BODY RECIBIDO:", req.body);  // <-- agregar esto


            const usecase = this.factory.getCrearActualizarCorredor();
            const resultado = usecase.ejecutar(req.body);

            res.status(201).json(resultado);
        } catch (e) {
            res.status(400).json({ errorMsg: e.message });
        }
    };

    listar = (req, res) => {
        try {
            const usecase = this.factory.getListarCorredores();
            const corredores = usecase.ejecutar();

            res.status(200).json(corredores);
        } catch (e) {
            res.status(500).json({ errorMsg: e.message });
        }
        };
}

    export default Controller