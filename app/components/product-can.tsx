import Image from "next/image";

type Flavor = "green" | "orange" | "red" | "sky" | "blue";

type ProductCanProps = {
  flavor: Flavor;
  orientation?: "vertical" | "horizontal";
};

const tintByFlavor: Record<Flavor, string> = {
  green: "#c8d600",
  orange: "#ff8000",
  red: "#ff0000",
  sky: "#00b2ff",
  blue: "#0004ff",
};

export default function ProductCan({ flavor, orientation = "vertical" }: ProductCanProps) {
  const mask = flavor === "green" ? "/assets/nitro-green-mask.png" : "/assets/nitro-mask-pack-1.png";

  return (
    <div className={`can-visual can-${orientation}`}>
      <div className="can-render">
        <Image className="can-base" src="/assets/nitro-can-base.png" alt="" fill sizes="(max-width: 767px) 180px, 300px" />
        <div className="can-label" style={{ maskImage: `url(${mask})`, WebkitMaskImage: `url(${mask})` }}>
          {/* next/image `fill` writes inline width/height/left/top (100% / 0), which beats class CSS.
              The crop (zoom into the middle of the 3-up cover sheet) lives on this wrapper instead. */}
          <div className="can-artwork-frame">
            <Image className="can-artwork" src="/assets/nitro-can-cover.png" alt="" fill sizes="(max-width: 767px) 100vw, 1200px" />
            {flavor !== "green" && <span className="can-tint" style={{ backgroundColor: tintByFlavor[flavor] }} />}
          </div>
        </div>
      </div>
    </div>
  );
}
