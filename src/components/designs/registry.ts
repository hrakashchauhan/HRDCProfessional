import type { ComponentType } from "react";
import { D01 } from "./d01-broadsheet";
import { D02 } from "./d02-midnight-product";
import { D03 } from "./d03-bento-studio";
import { D04 } from "./d04-warm-humanist";
import { D05 } from "./d05-neo-brutalist";
import { D06 } from "./d06-institutional-trust";
import { D07 } from "./d07-aurora-glass";
import { D08 } from "./d08-indian-heritage";
import { D09 } from "./d09-swiss-minimal";
import { D10 } from "./d10-kinetic-type";
import { D11 } from "./d11-newsroom";
import { D12 } from "./d12-soft-clay";
import { D13 } from "./d13-monochrome-signal";
import { D14 } from "./d14-maximalist-collage";
import { D15 } from "./d15-spatial-dimensional";

/** slug → design component (server-only; do not import from a client component). */
export const components: Record<string, ComponentType> = {
  "01-broadsheet": D01,
  "02-midnight-product": D02,
  "03-bento-studio": D03,
  "04-warm-humanist": D04,
  "05-neo-brutalist": D05,
  "06-institutional-trust": D06,
  "07-aurora-glass": D07,
  "08-indian-heritage": D08,
  "09-swiss-minimal": D09,
  "10-kinetic-type": D10,
  "11-newsroom": D11,
  "12-soft-clay": D12,
  "13-monochrome-signal": D13,
  "14-maximalist-collage": D14,
  "15-spatial-dimensional": D15,
};
