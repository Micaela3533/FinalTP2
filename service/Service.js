import { distanciaGPS } from "../utils/distanciaGPS.js";

export default class Service {
    static UMBRAL = 50;

    static detectarAlertas(corredorNuevo, listaCorredores) {
        const alertas = [];

        for (const c of listaCorredores) {
            if (c.id === corredorNuevo.id) continue;

            const d = distanciaGPS(
                corredorNuevo.latitud,
                corredorNuevo.longitud,
                c.latitud,
                c.longitud
            );

            if (d <= Service.UMBRAL) {
                alertas.push(c.id);
            }
        }

        return alertas;
    }
}
