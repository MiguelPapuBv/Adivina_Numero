import { Router } from "express";

const PartidasRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

let ultimoId = 2;


PartidasRouter.post("/", (req, res) => {
    const { jugador } = req.body;

    if (!jugador || typeof jugador !== "string" || jugador.trim() === "") {
        return res.status(400).json({ message: "El nombre del jugador es obligatorio" });
    }

    ultimoId += 1;
    const numeroSecreto = Math.floor(Math.random() * 10) + 1;

    const nuevaPartida = {
        id: ultimoId,
        jugador: jugador.trim(),
        numeroSecreto: numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);

    res.status(201).json({
        id: nuevaPartida.id,
        jugador: nuevaPartida.jugador,
        intentos: nuevaPartida.intentos,
        estado: nuevaPartida.estado,
        ganado: nuevaPartida.ganado
    });
});

PartidasRouter.get("/", (req, res) => {
    res.status(200).json(partidas);
});

PartidasRouter.post("/:id/adivinar", (req, res) => {
    const id = Number(req.params.id);
    const { numero } = req.body;

    const partida = partidas.find(p => p.id === id);

    if (!partida) {
        return res.status(404).json({ message: "Partida no encontrada" });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ message: "La partida ya está finalizada" });
    }

    if (numero === undefined || typeof numero !== "number") {
        return res.status(400).json({ message: "Debes enviar un número válido en el body" });
    }

    partida.intentos += 1;

    if (numero < partida.numeroSecreto) {
        return res.status(200).json({ message: "El número secreto es mayor" });
    }

    if (numero > partida.numeroSecreto) {
        return res.status(200).json({ message: "El número secreto es menor" });
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;

    return res.status(200).json({
        message: "¡Adivinaste el número!",
        partida
    });
});

export default PartidasRouter;