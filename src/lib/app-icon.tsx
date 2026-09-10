/**
 * Marca del icono de la app (anillo + punto sobre gradiente), parametrizada por
 * tamaño y radio de esquina. La reutilizan las rutas de iconos generados
 * (`icon`, `apple-icon`, `icon-192`, `icon-512`) con `next/og`.
 */
export function AppIconMark({ size, radius }: { size: number; radius: number }) {
  const dot = Math.round(size * 0.42);
  const ring = Math.round(size * 0.66);

  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(160deg, #4b6cb7 0%, #182848 100%)",
        borderRadius: radius,
      }}
    >
      <div
        style={{
          width: ring,
          height: ring,
          borderRadius: "50%",
          border: `${Math.round(size * 0.05)}px solid rgba(255,255,255,0.35)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: dot,
            height: dot,
            borderRadius: "50%",
            background: "white",
          }}
        />
      </div>
    </div>
  );
}
