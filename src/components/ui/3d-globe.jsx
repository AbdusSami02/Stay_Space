import Globe from "react-globe.gl";
import { useRef } from "react";

export default function Globe3D() {
  const globeRef = useRef();

  return (
    <div className="h-[600px] w-full">
      <Globe
        ref={globeRef}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundColor="rgba(0,0,0,0)"
        animateIn={true}
        width={500}
        height={500}
      />
    </div>
  );
}