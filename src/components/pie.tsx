import Link from "next/link";
import { BotonFacebook } from "@/components/boton-facebook";
import { BotonTikTok } from "@/components/boton-tiktok";
import { BotonYouTube } from "@/components/boton-youtube";

export function Pie() {
  return (
    <footer className="pie">
      <div className="wrap">
        <div>
          <b className="disp" style={{ fontStretch: "150%", fontWeight: 900, fontSize: 20 }}>
            estudiar es clave
          </b>
          <p style={{ maxWidth: "48ch", marginTop: 8 }}>
            Simulador independiente. No está afiliado al CENEVAL ni a la BUAP. Las calificaciones son estimaciones propias.
          </p>
          <p className="redes-fila" style={{ marginTop: 14 }}>
            <BotonTikTok texto="TikTok" />
            <BotonYouTube texto="YouTube" />
            <BotonFacebook texto="Facebook" />
          </p>
        </div>
        <nav aria-label="Pie" style={{ display: "grid", gap: 6 }}>
          <Link href="/examen-admision-buap-2027">Examen de admisión BUAP 2027</Link>
          <Link href="/convocatoria-buap-2027">Convocatoria BUAP 2027</Link>
          <Link href="/simulador-examen-buap">Simulador del examen BUAP</Link>
          <Link href="/guia">Guía del examen</Link>
          <Link href="/guia-interactiva-exani-ii">Guía interactiva EXANI-II</Link>
          <Link href="/examen-buap-2027-preparatoria">Examen BUAP 2027 desde la prepa</Link>
          <Link href="/carreras">Carreras por área</Link>
          <Link href="/carreras#todas">Todas las carreras (A–Z)</Link>
          <Link href="/carreras/sedes">Carreras por sede regional</Link>
          <Link href="/areas">Áreas del examen (temarios)</Link>
          <Link href="/exani-ii-por-estado">EXANI-II en otros estados</Link>
          <Link href="/carreras/medicina">Medicina BUAP</Link>
          <Link href="/prepa">Prepa (EXANI-I)</Link>
          <Link href="/planes">Planes</Link>
          <Link href="/preguntas-frecuentes">Preguntas frecuentes</Link>
        </nav>
        <nav aria-label="Legal" style={{ display: "grid", gap: 6 }}>
          <Link href="/privacidad">Aviso de privacidad</Link>
          <Link href="/terminos">Términos</Link>
          <span>© {new Date().getFullYear()} Estudiar es Clave</span>
        </nav>
      </div>
    </footer>
  );
}
