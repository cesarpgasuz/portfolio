'use client'

import { useSyncExternalStore } from "react"

function subscribeToDate(onChange) {
    const intervalId = window.setInterval(onChange, 60_000)

    return () => window.clearInterval(intervalId)
}

function getDateSnapshot() {
    return new Date().toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
}

function getServerDateSnapshot() {
    return ''
}

const FechaActual = () => {
    const fecha = useSyncExternalStore(
        subscribeToDate,
        getDateSnapshot,
        getServerDateSnapshot,
    )

    return <span className="text-c-cyan">{fecha}</span>
}

export default FechaActual