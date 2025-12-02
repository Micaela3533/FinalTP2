
const ValidadorCorredorMiddleware = (req, res, next) => {
    const { id, latitud, longitud } = req.body;

    if (!id || typeof id !== 'string' || !/^[A-Za-z0-9]{6}$/.test(id) ) {
        return res.status(400).json({ errorMsg: 'ID inválido' });
    }

    if (typeof latitud !== "number" || typeof longitud !== "number") {
    return res.status(400).json({ errorMsg: "datos no válidos" });
    }

    if (!isFinite(latitud) || !isFinite(longitud)) {
    return res.status(400).json({ errorMsg: "datos no válidos" });
    }

    if (latitud < -90 || latitud > 90 || longitud < -180 || longitud > 180) {
    return res.status(400).json({ errorMsg: "coordenadas fuera de rango" });
    }

    next();
};

export default ValidadorCorredorMiddleware; 