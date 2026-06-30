import { cn } from "../lib/utils";

export default function CrossBackground({ className }: { className?: string }) {
  return (
    <div className={cn("fixed inset-0 pointer-events-none", className)}>
      {/* Croix en haut à gauche - FIXE */}
      <svg
        className="fixed top-[calc(4.5rem-6px)] z-[101]"
        style={{left: 'calc(50vw - 384px - 6.5px)'}}
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M6 0V12M0 6H12" stroke="currentColor"></path>
      </svg>
      {/* Croix en haut à droite - FIXE */}
      <svg
        className="fixed top-[calc(4.5rem-6px)] z-[101]"
        style={{right: 'calc(50vw - 384px - 6.5px)'}}
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M6 0V12M0 6H12" stroke="currentColor"></path>
      </svg>
      {/* Croix au milieu gauche (bordure solide) - FIXE */}
      <svg
        className="fixed top-[calc(4.5rem-6px)] z-[101]"
        style={{left: 'calc(50vw - 384px - 8vh - 6px)'}}
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M6 0V12M0 6H12" stroke="currentColor"></path>
      </svg>
      {/* Croix au milieu droite (bordure solide) - FIXE */}
      <svg
        className="fixed top-[calc(4.5rem-6px)] z-[101]"
        style={{right: 'calc(50vw - 384px - 8vh - 6px)'}}
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M6 0V12M0 6H12" stroke="currentColor"></path>
      </svg>
      {/* Croix en bas à gauche */}
      <svg
        className="absolute -left-[6.5px] -bottom-[5.5px] z-[1]"
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M6 0V12M0 6H12" stroke="currentColor"></path>
      </svg>
      {/* Croix en bas à droite */}
      <svg
        className="absolute -right-[6.5px] -bottom-[5.5px] z-[1]"
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M6 0V12M0 6H12" stroke="currentColor"></path>
      </svg>
      {/* Croix en bas milieu gauche (bordure solide) */}
      <svg
        className="absolute left-[calc(-8vh-6px)] -bottom-[5.5px] z-[1]"
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M6 0V12M0 6H12" stroke="currentColor"></path>
      </svg>
      {/* Croix en bas milieu droite (bordure solide) */}
      <svg
        className="absolute right-[calc(-8vh-6px)] -bottom-[5.5px] z-[1]"
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M6 0V12M0 6H12" stroke="currentColor"></path>
      </svg>
    </div>
  );
}
