// Marca de MSA en el panel (pantalla de inicio de sesión y menú). Sin dependencias del front.
import React from 'react'

export function AdminLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: 'var(--theme-text)' }}>
      <span style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 44, fontWeight: 500, letterSpacing: 1 }}>MSA</span>
      <span style={{ width: 1, height: 46, background: 'currentColor', opacity: 0.5 }} />
      <span style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 14, lineHeight: 1.15 }}>
        Mateos
        <br />
        Saint Malo
        <br />& Asociados
      </span>
    </div>
  )
}

export function AdminIcon() {
  return (
    <span
      style={{
        display: 'grid',
        placeItems: 'center',
        width: 28,
        height: 28,
        borderRadius: 8,
        background: '#0c1a47',
        color: '#fff',
        fontFamily: 'Georgia, "Times New Roman", serif',
        fontSize: 12,
        letterSpacing: 0.5,
      }}
    >
      MSA
    </span>
  )
}

export function BeforeLogin() {
  return (
    <div style={{ marginBottom: 24, color: 'var(--theme-elevation-800)', lineHeight: 1.5 }}>
      <p style={{ margin: 0, fontWeight: 600 }}>Panel del sitio de MSA Consultores</p>
      <p style={{ margin: '6px 0 0', fontSize: 14, color: 'var(--theme-elevation-600)' }}>
        Aquí se editan las páginas, los servicios, el equipo, el blog y los ajustes del sitio en los cuatro idiomas.
        ¿Olvidaste tu contraseña? Pide a un administrador que la restablezca.
      </p>
    </div>
  )
}
