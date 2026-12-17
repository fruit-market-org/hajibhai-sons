import type { ReactElement } from "react";

export type FruitKind =
  | "pineapple"
  | "muskmelon"
  | "watermelon"
  | "mango"
  | "banana"
  | "apple"
  | "orange"
  | "pomegranate"
  | "grapes"
  | "papaya"
  | "dragonfruit"
  | "kiwi"
  | "avocado"
  | "strawberry";

const Pineapple = () => (
  <>
    <path d="M100 20 C92 40 80 50 66 52 C82 58 90 62 96 74 L104 74 C110 62 118 58 134 52 C120 50 108 40 100 20Z" fill="#3F8A4E" />
    <path d="M100 30 C96 46 90 56 82 64 C92 64 98 68 100 76 C102 68 108 64 118 64 C110 56 104 46 100 30Z" fill="#5BAE5F" />
    <path d="M76 44 C84 56 92 64 98 76 L90 76 C84 66 78 56 76 44Z" fill="#2F6F3E" />
    <path d="M124 44 C116 56 108 64 102 76 L110 76 C116 66 122 56 124 44Z" fill="#2F6F3E" />
    <ellipse cx="100" cy="128" rx="42" ry="56" fill="#E9A93A" />
    <ellipse cx="100" cy="128" rx="42" ry="56" fill="url(#pnGrad)" />
    <g stroke="#B9741E" strokeWidth="2.5" opacity="0.75">
      <path d="M64 96 L132 172" />
      <path d="M62 120 L118 182" />
      <path d="M74 80 L140 152" />
      <path d="M92 74 L142 128" />
      <path d="M136 96 L68 172" />
      <path d="M138 120 L82 182" />
      <path d="M126 80 L60 152" />
      <path d="M108 74 L58 128" />
    </g>
    <defs>
      <radialGradient id="pnGrad" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#FFD77A" stopOpacity="0.9" />
        <stop offset="1" stopColor="#D88C24" stopOpacity="0.4" />
      </radialGradient>
    </defs>
  </>
);

const Muskmelon = () => (
  <>
    <circle cx="100" cy="108" r="66" fill="#E2C27A" />
    <circle cx="100" cy="108" r="66" fill="url(#mmGrad)" />
    <g stroke="#C9A55A" strokeWidth="2" fill="none" opacity="0.9">
      <path d="M100 42 C80 70 80 146 100 174" />
      <path d="M100 42 C120 70 120 146 100 174" />
      <path d="M100 42 C58 70 58 146 100 174" />
      <path d="M100 42 C142 70 142 146 100 174" />
    </g>
    <g stroke="#F4E2B0" strokeWidth="1.2" fill="none" opacity="0.7">
      <path d="M50 90 Q70 84 90 96 T140 92" />
      <path d="M44 116 Q70 108 96 120 T156 114" />
      <path d="M52 140 Q78 134 100 144 T150 138" />
    </g>
    <path d="M100 42 C104 34 110 30 118 30" stroke="#6B8F3E" strokeWidth="5" strokeLinecap="round" fill="none" />
    <defs>
      <radialGradient id="mmGrad" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#FFF0C4" stopOpacity="0.85" />
        <stop offset="1" stopColor="#B88E3E" stopOpacity="0.35" />
      </radialGradient>
    </defs>
  </>
);

const Watermelon = () => (
  <>
    <path d="M24 92 A76 76 0 0 0 176 92 Z" fill="#2F7A3F" />
    <path d="M32 92 A68 68 0 0 0 168 92 Z" fill="#CFE8B6" />
    <path d="M38 92 A62 62 0 0 0 162 92 Z" fill="#E8434F" />
    <path d="M38 92 A62 62 0 0 0 162 92 Z" fill="url(#wmGrad)" />
    <g fill="#2B1B1B">
      <ellipse cx="70" cy="112" rx="3" ry="5" transform="rotate(-20 70 112)" />
      <ellipse cx="96" cy="122" rx="3" ry="5" />
      <ellipse cx="124" cy="114" rx="3" ry="5" transform="rotate(20 124 114)" />
      <ellipse cx="84" cy="138" rx="3" ry="5" transform="rotate(-10 84 138)" />
      <ellipse cx="112" cy="138" rx="3" ry="5" transform="rotate(10 112 138)" />
      <ellipse cx="140" cy="102" rx="3" ry="5" transform="rotate(30 140 102)" />
      <ellipse cx="58" cy="100" rx="3" ry="5" transform="rotate(-30 58 100)" />
    </g>
    <defs>
      <linearGradient id="wmGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FF7A84" stopOpacity="0.6" />
        <stop offset="1" stopColor="#C42A38" stopOpacity="0.3" />
      </linearGradient>
    </defs>
  </>
);

const Mango = () => (
  <>
    <path d="M100 44 C150 40 172 92 156 132 C142 168 92 182 62 160 C34 140 40 92 62 70 C74 56 86 46 100 44Z" fill="#F6B53A" />
    <path d="M100 44 C150 40 172 92 156 132 C142 168 92 182 62 160 C34 140 40 92 62 70 C74 56 86 46 100 44Z" fill="url(#mgGrad)" />
    <path d="M100 46 C102 36 106 30 112 26" stroke="#6B4A2B" strokeWidth="5" strokeLinecap="round" fill="none" />
    <path d="M110 30 C126 16 152 18 160 28 C146 40 124 40 110 30Z" fill="#4E9B52" />
    <path d="M112 30 C128 28 144 28 158 28" stroke="#2F6F3E" strokeWidth="1.5" fill="none" />
    <defs>
      <radialGradient id="mgGrad" cx="0.7" cy="0.3" r="0.9">
        <stop offset="0" stopColor="#FFE07A" stopOpacity="0.8" />
        <stop offset="0.6" stopColor="#F59E2B" stopOpacity="0.2" />
        <stop offset="1" stopColor="#E35D2B" stopOpacity="0.55" />
      </radialGradient>
    </defs>
  </>
);

const Banana = () => (
  <>
    <path d="M40 60 C40 130 90 172 160 150 C168 148 170 140 162 138 C108 146 66 116 58 60 Z" fill="#F7D046" />
    <path d="M52 64 C56 126 100 162 158 152 C108 152 70 122 62 64Z" fill="#E7B52E" />
    <path d="M58 62 C70 112 108 140 162 138" stroke="#FFF0A0" strokeWidth="3" fill="none" opacity="0.7" />
    <path d="M40 60 L44 44 L58 48 L58 60Z" fill="#6B8F3E" />
    <path d="M162 138 L170 146 L164 152 L158 150Z" fill="#4A3A22" />
  </>
);

const Apple = () => (
  <>
    <path d="M100 62 C82 50 44 52 40 96 C36 140 68 178 92 172 C98 170 102 170 108 172 C132 178 164 140 160 96 C156 52 118 50 100 62Z" fill="#D7363F" />
    <path d="M100 62 C82 50 44 52 40 96 C36 140 68 178 92 172 C98 170 102 170 108 172 C132 178 164 140 160 96 C156 52 118 50 100 62Z" fill="url(#apGrad)" />
    <path d="M100 64 C100 50 104 38 110 30" stroke="#6B4A2B" strokeWidth="5" strokeLinecap="round" fill="none" />
    <path d="M106 42 C116 26 140 24 148 32 C138 46 118 48 106 42Z" fill="#5BAE5F" />
    <ellipse cx="68" cy="90" rx="8" ry="16" fill="#fff" opacity="0.35" transform="rotate(20 68 90)" />
    <defs>
      <radialGradient id="apGrad" cx="0.3" cy="0.3" r="0.9">
        <stop offset="0" stopColor="#FF7A7A" stopOpacity="0.6" />
        <stop offset="1" stopColor="#8E1A24" stopOpacity="0.5" />
      </radialGradient>
    </defs>
  </>
);

const Orange = () => (
  <>
    <circle cx="100" cy="110" r="64" fill="#F7962B" />
    <circle cx="100" cy="110" r="64" fill="url(#orGrad)" />
    <g fill="#E07A12" opacity="0.5">
      <circle cx="78" cy="96" r="1.8" />
      <circle cx="120" cy="88" r="1.8" />
      <circle cx="132" cy="124" r="1.8" />
      <circle cx="92" cy="140" r="1.8" />
      <circle cx="112" cy="112" r="1.8" />
      <circle cx="70" cy="124" r="1.8" />
    </g>
    <circle cx="100" cy="48" r="5" fill="#6B8F3E" />
    <path d="M102 48 C112 30 138 28 148 38 C134 52 112 54 102 48Z" fill="#4E9B52" />
    <ellipse cx="76" cy="88" rx="10" ry="16" fill="#fff" opacity="0.3" transform="rotate(30 76 88)" />
    <defs>
      <radialGradient id="orGrad" cx="0.3" cy="0.3" r="0.9">
        <stop offset="0" stopColor="#FFC870" stopOpacity="0.7" />
        <stop offset="1" stopColor="#D25E0C" stopOpacity="0.45" />
      </radialGradient>
    </defs>
  </>
);

const Pomegranate = () => (
  <>
    <circle cx="100" cy="114" r="62" fill="#B8243A" />
    <circle cx="100" cy="114" r="62" fill="url(#pgGrad)" />
    <path d="M84 56 L88 38 L96 50 L100 34 L104 50 L112 38 L116 56 Z" fill="#9A1C30" />
    <ellipse cx="74" cy="94" rx="10" ry="18" fill="#fff" opacity="0.25" transform="rotate(30 74 94)" />
    <defs>
      <radialGradient id="pgGrad" cx="0.3" cy="0.3" r="0.9">
        <stop offset="0" stopColor="#F2596E" stopOpacity="0.7" />
        <stop offset="1" stopColor="#6E0F1E" stopOpacity="0.55" />
      </radialGradient>
    </defs>
  </>
);

const Grapes = () => {
  const berries: [number, number][] = [
    [72, 72], [100, 70], [128, 72],
    [86, 96], [114, 96], [60, 98], [140, 98],
    [72, 122], [100, 122], [128, 122],
    [86, 146], [114, 146],
    [100, 170],
  ];
  return (
    <>
      <path d="M100 58 C100 42 106 30 116 22" stroke="#6B4A2B" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M108 34 C122 18 152 20 160 32 C146 46 120 46 108 34Z" fill="#5BAE5F" />
      {berries.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="15" fill="#7A3E9D" />
          <circle cx={x} cy={y} r="15" fill="url(#grGrad)" />
          <circle cx={x - 5} cy={y - 5} r="3.5" fill="#fff" opacity="0.4" />
        </g>
      ))}
      <defs>
        <radialGradient id="grGrad" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#B47AD6" stopOpacity="0.6" />
          <stop offset="1" stopColor="#3E1A5A" stopOpacity="0.5" />
        </radialGradient>
      </defs>
    </>
  );
};

const Papaya = () => (
  <>
    <path d="M100 30 C140 30 160 80 156 120 C152 160 128 178 100 178 C72 178 48 160 44 120 C40 80 60 30 100 30Z" fill="#7DB04B" />
    <path d="M100 40 C134 40 150 84 146 120 C142 154 122 168 100 168 C78 168 58 154 54 120 C50 84 66 40 100 40Z" fill="#F58A3C" />
    <path d="M100 40 C134 40 150 84 146 120 C142 154 122 168 100 168 C78 168 58 154 54 120 C50 84 66 40 100 40Z" fill="url(#ppGrad)" />
    <path d="M100 76 C116 76 124 100 122 124 C120 144 110 152 100 152 C90 152 80 144 78 124 C76 100 84 76 100 76Z" fill="#E86A2A" />
    <g fill="#2B1B1B">
      <circle cx="94" cy="96" r="4" />
      <circle cx="106" cy="100" r="4" />
      <circle cx="92" cy="112" r="4" />
      <circle cx="108" cy="116" r="4" />
      <circle cx="96" cy="128" r="4" />
      <circle cx="106" cy="134" r="4" />
      <circle cx="100" cy="88" r="3.5" />
      <circle cx="100" cy="142" r="3.5" />
    </g>
    <defs>
      <radialGradient id="ppGrad" cx="0.4" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#FFC08A" stopOpacity="0.6" />
        <stop offset="1" stopColor="#D85E1E" stopOpacity="0.3" />
      </radialGradient>
    </defs>
  </>
);

const DragonFruit = () => (
  <>
    <path d="M70 66 C56 50 52 36 54 26 C66 36 76 46 82 60Z" fill="#7BBF4A" />
    <path d="M130 66 C144 50 148 36 146 26 C134 36 124 46 118 60Z" fill="#7BBF4A" />
    <ellipse cx="100" cy="116" rx="58" ry="64" fill="#E23D8A" />
    <ellipse cx="100" cy="116" rx="58" ry="64" fill="url(#dfGrad)" />
    <path d="M60 100 C48 86 42 72 44 62 C56 70 64 82 70 94Z" fill="#7BBF4A" />
    <path d="M140 100 C152 86 158 72 156 62 C144 70 136 82 130 94Z" fill="#7BBF4A" />
    <path d="M62 150 C46 150 36 144 32 136 C46 134 58 136 68 142Z" fill="#7BBF4A" />
    <path d="M138 150 C154 150 164 144 168 136 C154 134 142 136 132 142Z" fill="#7BBF4A" />
    <path d="M100 52 C96 38 98 26 104 18 C110 30 108 42 104 52Z" fill="#7BBF4A" />
    <path d="M86 128 C80 118 80 106 84 98 C92 106 94 118 92 128Z" fill="#9BD465" opacity="0.9" />
    <path d="M114 128 C120 118 120 106 116 98 C108 106 106 118 108 128Z" fill="#9BD465" opacity="0.9" />
    <path d="M100 160 C90 156 84 148 82 140 C92 140 100 146 104 154Z" fill="#9BD465" opacity="0.9" />
    <defs>
      <radialGradient id="dfGrad" cx="0.35" cy="0.3" r="0.9">
        <stop offset="0" stopColor="#FF8AC0" stopOpacity="0.6" />
        <stop offset="1" stopColor="#9A1658" stopOpacity="0.5" />
      </radialGradient>
    </defs>
  </>
);

const Kiwi = () => {
  const seeds = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return [100 + Math.cos(a) * 26, 104 + Math.sin(a) * 26, (a * 180) / Math.PI] as const;
  });
  return (
    <>
      <circle cx="100" cy="104" r="68" fill="#8A6A3E" />
      <circle cx="100" cy="104" r="62" fill="#7CBF3A" />
      <circle cx="100" cy="104" r="62" fill="url(#kwGrad)" />
      <g stroke="#C8E89A" strokeWidth="1.5" opacity="0.7">
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={100 + Math.cos(a) * 20}
              y1={104 + Math.sin(a) * 20}
              x2={100 + Math.cos(a) * 54}
              y2={104 + Math.sin(a) * 54}
            />
          );
        })}
      </g>
      <ellipse cx="100" cy="104" rx="18" ry="14" fill="#F3F8D8" />
      {seeds.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="3.2" ry="1.8" fill="#1E1A14" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <defs>
        <radialGradient id="kwGrad" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0" stopColor="#C6E68A" stopOpacity="0.7" />
          <stop offset="1" stopColor="#4E8F1E" stopOpacity="0.4" />
        </radialGradient>
      </defs>
    </>
  );
};

const Avocado = () => (
  <>
    <path d="M100 24 C126 24 138 60 150 96 C166 144 140 180 100 180 C60 180 34 144 50 96 C62 60 74 24 100 24Z" fill="#3E6B2A" />
    <path d="M100 34 C120 34 130 64 140 98 C154 140 132 170 100 170 C68 170 46 140 60 98 C70 64 80 34 100 34Z" fill="#D7E88A" />
    <path d="M100 34 C120 34 130 64 140 98 C154 140 132 170 100 170 C68 170 46 140 60 98 C70 64 80 34 100 34Z" fill="url(#avGrad)" />
    <circle cx="100" cy="128" r="28" fill="#8A5530" />
    <circle cx="100" cy="128" r="28" fill="url(#avSeed)" />
    <defs>
      <radialGradient id="avGrad" cx="0.5" cy="0.6" r="0.6">
        <stop offset="0" stopColor="#F4F8C8" stopOpacity="0.8" />
        <stop offset="1" stopColor="#9CC24E" stopOpacity="0.6" />
      </radialGradient>
      <radialGradient id="avSeed" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#C98B5A" stopOpacity="0.8" />
        <stop offset="1" stopColor="#5A3418" stopOpacity="0.5" />
      </radialGradient>
    </defs>
  </>
);

const Strawberry = () => {
  const seeds: [number, number][] = [
    [80, 90], [100, 86], [120, 90], [70, 110], [90, 108], [110, 108], [130, 110],
    [80, 128], [100, 126], [120, 128], [90, 146], [110, 146], [100, 164],
  ];
  return (
    <>
      <path d="M100 182 C70 170 44 130 48 98 C52 72 76 64 100 66 C124 64 148 72 152 98 C156 130 130 170 100 182Z" fill="#E2323F" />
      <path d="M100 182 C70 170 44 130 48 98 C52 72 76 64 100 66 C124 64 148 72 152 98 C156 130 130 170 100 182Z" fill="url(#sbGrad)" />
      {seeds.map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="2.4" ry="3.6" fill="#FBE38A" />
      ))}
      <path d="M100 70 L72 56 L88 72 L60 74 L90 80 L100 92 L110 80 L140 74 L112 72 L128 56Z" fill="#3F8A4E" />
      <path d="M100 70 C100 56 104 44 110 36" stroke="#3F8A4E" strokeWidth="5" strokeLinecap="round" fill="none" />
      <defs>
        <radialGradient id="sbGrad" cx="0.35" cy="0.35" r="0.85">
          <stop offset="0" stopColor="#FF7A80" stopOpacity="0.6" />
          <stop offset="1" stopColor="#9A1420" stopOpacity="0.5" />
        </radialGradient>
      </defs>
    </>
  );
};

const ART: Record<FruitKind, () => ReactElement> = {
  pineapple: Pineapple,
  muskmelon: Muskmelon,
  watermelon: Watermelon,
  mango: Mango,
  banana: Banana,
  apple: Apple,
  orange: Orange,
  pomegranate: Pomegranate,
  grapes: Grapes,
  papaya: Papaya,
  dragonfruit: DragonFruit,
  kiwi: Kiwi,
  avocado: Avocado,
  strawberry: Strawberry,
};

type Props = {
  kind: FruitKind;
  className?: string;
  title?: string;
};

export default function FruitArt({ kind, className, title }: Props) {
  const Art = ART[kind];
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={title ?? kind}
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="100" cy="188" rx="56" ry="6" fill="#000" opacity="0.06" />
      <Art />
    </svg>
  );
}
