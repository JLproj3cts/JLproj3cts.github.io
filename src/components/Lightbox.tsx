import { useEffect, useRef } from 'react';
import type { Screenshot } from '../types';
import { asset } from '../lib/asset';

interface Props {
  title: string;
  shots: Screenshot[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/** Visor de capturas a pantalla completa. Usa <dialog> nativo: foco atrapado y Esc para cerrar. */
export function Lightbox({ title, shots, index, onIndexChange, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const shot = shots[index];
  const many = shots.length > 1;

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  useEffect(() => {
    if (!many) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onIndexChange((index + 1) % shots.length);
      if (e.key === 'ArrowLeft') onIndexChange((index - 1 + shots.length) % shots.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, many, shots.length, onIndexChange]);

  if (!shot) return null;

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={`Capturas de ${title}`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="lightbox__frame">
        <header className="lightbox__bar">
          <p>
            <strong>{title}</strong>
            {many && (
              <span className="lightbox__count">
                {index + 1} / {shots.length}
              </span>
            )}
          </p>
          <button type="button" className="lightbox__close" onClick={() => ref.current?.close()} aria-label="Cerrar">
            ✕
          </button>
        </header>
        <figure className="lightbox__figure">
          <img src={asset(shot.src)} alt={shot.alt} />
          <figcaption>{shot.alt}</figcaption>
        </figure>
        {many && (
          <div className="lightbox__nav">
            <button
              type="button"
              className="button button--small"
              onClick={() => onIndexChange((index - 1 + shots.length) % shots.length)}
            >
              ← Anterior
            </button>
            <button type="button" className="button button--small" onClick={() => onIndexChange((index + 1) % shots.length)}>
              Siguiente →
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
