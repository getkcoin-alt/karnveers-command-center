import { useEffect, useState } from "react";

export type PerfProfile = {
  /** True once the client has measured the device (false during SSR). */
  ready: boolean;
  /** User asked for reduced motion. */
  reducedMotion: boolean;
  /** Low-power device: few cores, little memory, save-data, coarse pointer or small screen. */
  lowPower: boolean;
  /** Safe to run the full canvas particle network. */
  richEffects: boolean;
};

const SSR_PROFILE: PerfProfile = {
  ready: false,
  reducedMotion: false,
  lowPower: true,
  richEffects: false,
};

function measure(): PerfProfile {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = !window.matchMedia("(pointer: fine)").matches;
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  const saveData = Boolean(nav.connection?.saveData);
  const smallScreen = window.innerWidth < 768;

  const lowPower = reducedMotion || saveData || cores <= 4 || memory <= 4 || (coarse && smallScreen);

  return {
    ready: true,
    reducedMotion,
    lowPower,
    richEffects: !lowPower && !reducedMotion,
  };
}

/** Detects device capability so animations can degrade gracefully. */
export function usePerfProfile(): PerfProfile {
  const [profile, setProfile] = useState<PerfProfile>(SSR_PROFILE);

  useEffect(() => {
    setProfile(measure());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setProfile(measure());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return profile;
}
