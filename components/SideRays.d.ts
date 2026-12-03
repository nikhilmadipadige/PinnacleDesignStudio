declare module '@/components/SideRays' {
  import type { CSSProperties, ComponentType } from 'react';

  type SideRaysProps = {
    rayColor1?: string;
    rayColor2?: string;
    blend?: number;
    origin?: string;
    speed?: number;
    intensity?: number;
    spread?: number;
    density?: number;
    sharpness?: number;
    tilt?: number;
    falloff?: number;
    glow?: number;
    saturation?: number;
    dust?: number;
    followMouse?: boolean;
    mouseInfluence?: number;
    intro?: boolean;
    lightMode?: boolean;
    opacity?: number;
    maxDevicePixelRatio?: number;
    className?: string;
    style?: CSSProperties;
  };

  const SideRays: ComponentType<SideRaysProps>;
  export default SideRays;
}
