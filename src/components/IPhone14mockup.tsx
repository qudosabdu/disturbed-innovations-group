import * as React from "react";

const Iphone14Mockup = (props: { src?: string; alt?: string; width?: number | string; height?: number | string; className?: string }) => {
  const { src, alt, width: w, height: h, className } = props || {};
  const width = w ?? 245;
  const height = h ?? 500;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      style={{ width: typeof width === 'number' ? `${width}px` : width, height: typeof height === 'number' ? `${height}px` : height }}
      className={className}
      fill="none"
      viewBox="0 0 1102.9 2273"
      preserveAspectRatio="xMidYMid meet"
    >
    <g transform="translate(-2449.05 -364)">
      <g clipPath="url(#clip0_1_691)">
      <g filter="url(#filter0_dddd_1_691)">
        <g filter="url(#filter1_ii_1_691)">
          <rect
            width="1102.9"
            height="2273"
            x="2449.05"
            y="364"
            fill="#2C2C2C"
            rx="172"
          ></rect>
        </g>
        <mask
          id="mask0_1_691"
          width="999"
          height="2173"
          x="2501"
          y="408"
          maskUnits="userSpaceOnUse"
          style={{ maskType: "alpha" }}
        >
          <path
            fill="#fff"
            d="M2501 523.692C2501 459.797 2552.51 408 2616.05 408h768.9c63.54 0 115.05 51.797 115.05 115.692V2465.31c0 63.89-51.51 115.69-115.05 115.69h-768.9c-63.54 0-115.05-51.8-115.05-115.69z"
          ></path>
        </mask>
        <g mask="url(#mask0_1_691)">
          <path fill="#868686" d="M2501 408h999v2173h-999z"></path>
          {src && (
            <foreignObject x="2501" y="408" width="999" height="2173">
              <div xmlns="http://www.w3.org/1999/xhtml" style={{ width: '100%', height: '100%' }}>
                <img
                  src={src}
                  alt={alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </foreignObject>
          )}
        </g>
        <g filter="url(#filter2_ii_1_691)">
          <path
            fill="#2C2C2C"
            d="M2438 1129.87c0-2.21 1.79-4 4-4h7.05v151.46H2442c-2.21 0-4-1.79-4-4z"
          ></path>
        </g>
        <g filter="url(#filter3_ii_1_691)">
          <path
            fill="#2C2C2C"
            d="M2438 930.998a4 4 0 0 1 4-4h4.05v154.332H2442c-2.21 0-4-1.79-4-4z"
          ></path>
        </g>
        <g filter="url(#filter4_ii_1_691)">
          <path
            fill="#2C2C2C"
            d="M2438 779.841a4 4 0 0 1 4-4h4v79.409h-4a4 4 0 0 1-4-4z"
          ></path>
        </g>
        <g filter="url(#filter5_ii_1_691)">
          <path
            fill="#2C2C2C"
            d="M3549.87 980.536h4a4 4 0 0 1 4 4V1213.5c0 2.21-1.79 4-4 4h-4z"
          ></path>
        </g>
        <rect
          width="285"
          height="75.404"
          x="2845"
          y="467"
          fill="#2C2C2C"
          rx="35.785"
        ></rect>
      </g>
    </g>
  </g>
    <defs>
      <filter
        id="filter0_dddd_1_691"
        width="1625"
        height="2843"
        x="2188"
        y="208"
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dy="74"></feOffset>
        <feGaussianBlur stdDeviation="37"></feGaussianBlur>
        <feComposite in2="hardAlpha" operator="out"></feComposite>
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"></feColorMatrix>
        <feBlend
          in2="BackgroundImageFix"
          result="effect1_dropShadow_1_691"
        ></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dy="164"></feOffset>
        <feGaussianBlur stdDeviation="125"></feGaussianBlur>
        <feComposite in2="hardAlpha" operator="out"></feComposite>
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"></feColorMatrix>
        <feBlend
          in2="effect1_dropShadow_1_691"
          result="effect2_dropShadow_1_691"
        ></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dy="-76"></feOffset>
        <feGaussianBlur stdDeviation="40"></feGaussianBlur>
        <feComposite in2="hardAlpha" operator="out"></feComposite>
        <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.1 0"></feColorMatrix>
        <feBlend
          in2="effect2_dropShadow_1_691"
          result="effect3_dropShadow_1_691"
        ></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dy="-26"></feOffset>
        <feGaussianBlur stdDeviation="57"></feGaussianBlur>
        <feComposite in2="hardAlpha" operator="out"></feComposite>
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"></feColorMatrix>
        <feBlend
          in2="effect3_dropShadow_1_691"
          result="effect4_dropShadow_1_691"
        ></feBlend>
        <feBlend
          in="SourceGraphic"
          in2="effect4_dropShadow_1_691"
          result="shape"
        ></feBlend>
      </filter>
      <filter
        id="filter1_ii_1_691"
        width="1111.9"
        height="2278"
        x="2440.05"
        y="359"
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
        <feBlend
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        ></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius="15"
          result="effect1_innerShadow_1_691"
        ></feMorphology>
        <feOffset dx="-10"></feOffset>
        <feGaussianBlur stdDeviation="12"></feGaussianBlur>
        <feComposite
          in2="hardAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
        ></feComposite>
        <feColorMatrix values="0 0 0 0 0.129412 0 0 0 0 0.129412 0 0 0 0 0.129412 0 0 0 1 0"></feColorMatrix>
        <feBlend in2="shape" result="effect1_innerShadow_1_691"></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dy="-5"></feOffset>
        <feGaussianBlur stdDeviation="10"></feGaussianBlur>
        <feComposite
          in2="hardAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
        ></feComposite>
        <feColorMatrix values="0 0 0 0 0.129167 0 0 0 0 0.129167 0 0 0 0 0.129167 0 0 0 1 0"></feColorMatrix>
        <feBlend
          in2="effect1_innerShadow_1_691"
          result="effect2_innerShadow_1_691"
        ></feBlend>
      </filter>
      <filter
        id="filter2_ii_1_691"
        width="13.049"
        height="151.459"
        x="2437"
        y="1125.87"
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
        <feBlend
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        ></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dx="-1"></feOffset>
        <feGaussianBlur stdDeviation="2.5"></feGaussianBlur>
        <feComposite
          in2="hardAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
        ></feComposite>
        <feColorMatrix values="0 0 0 0 0.0862745 0 0 0 0 0.0862745 0 0 0 0 0.0862745 0 0 0 1 0"></feColorMatrix>
        <feBlend in2="shape" result="effect1_innerShadow_1_691"></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dx="1"></feOffset>
        <feGaussianBlur stdDeviation="1"></feGaussianBlur>
        <feComposite
          in2="hardAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
        ></feComposite>
        <feColorMatrix values="0 0 0 0 0.192157 0 0 0 0 0.192157 0 0 0 0 0.192157 0 0 0 1 0"></feColorMatrix>
        <feBlend
          in2="effect1_innerShadow_1_691"
          result="effect2_innerShadow_1_691"
        ></feBlend>
      </filter>
      <filter
        id="filter3_ii_1_691"
        width="10.051"
        height="154.33"
        x="2437"
        y="926.998"
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
        <feBlend
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        ></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dx="-1"></feOffset>
        <feGaussianBlur stdDeviation="2.5"></feGaussianBlur>
        <feComposite
          in2="hardAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
        ></feComposite>
        <feColorMatrix values="0 0 0 0 0.0862745 0 0 0 0 0.0862745 0 0 0 0 0.0862745 0 0 0 1 0"></feColorMatrix>
        <feBlend in2="shape" result="effect1_innerShadow_1_691"></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dx="1"></feOffset>
        <feGaussianBlur stdDeviation="1"></feGaussianBlur>
        <feComposite
          in2="hardAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
        ></feComposite>
        <feColorMatrix values="0 0 0 0 0.192157 0 0 0 0 0.192157 0 0 0 0 0.192157 0 0 0 1 0"></feColorMatrix>
        <feBlend
          in2="effect1_innerShadow_1_691"
          result="effect2_innerShadow_1_691"
        ></feBlend>
      </filter>
      <filter
        id="filter4_ii_1_691"
        width="10"
        height="79.409"
        x="2437"
        y="775.841"
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
        <feBlend
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        ></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dx="-1"></feOffset>
        <feGaussianBlur stdDeviation="2.5"></feGaussianBlur>
        <feComposite
          in2="hardAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
        ></feComposite>
        <feColorMatrix values="0 0 0 0 0.0862745 0 0 0 0 0.0862745 0 0 0 0 0.0862745 0 0 0 1 0"></feColorMatrix>
        <feBlend in2="shape" result="effect1_innerShadow_1_691"></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dx="1"></feOffset>
        <feGaussianBlur stdDeviation="1"></feGaussianBlur>
        <feComposite
          in2="hardAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
        ></feComposite>
        <feColorMatrix values="0 0 0 0 0.192157 0 0 0 0 0.192157 0 0 0 0 0.192157 0 0 0 1 0"></feColorMatrix>
        <feBlend
          in2="effect1_innerShadow_1_691"
          result="effect2_innerShadow_1_691"
        ></feBlend>
      </filter>
      <filter
        id="filter5_ii_1_691"
        width="10"
        height="236.966"
        x="3548.87"
        y="980.536"
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
        <feBlend
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        ></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dx="1"></feOffset>
        <feGaussianBlur stdDeviation="2.5"></feGaussianBlur>
        <feComposite
          in2="hardAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
        ></feComposite>
        <feColorMatrix values="0 0 0 0 0.0875 0 0 0 0 0.0875 0 0 0 0 0.0875 0 0 0 1 0"></feColorMatrix>
        <feBlend in2="shape" result="effect1_innerShadow_1_691"></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dx="-1"></feOffset>
        <feGaussianBlur stdDeviation="1"></feGaussianBlur>
        <feComposite
          in2="hardAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
        ></feComposite>
        <feColorMatrix values="0 0 0 0 0.191667 0 0 0 0 0.191667 0 0 0 0 0.191667 0 0 0 1 0"></feColorMatrix>
        <feBlend
          in2="effect1_innerShadow_1_691"
          result="effect2_innerShadow_1_691"
        ></feBlend>
      </filter>
      <clipPath id="clip0_1_691">
        <rect x="2449.05" y="364" width="1102.9" height="2273" fill="#fff" rx="172"></rect>
      </clipPath>
    </defs>
  </svg>
  );
};

export default Iphone14Mockup;
