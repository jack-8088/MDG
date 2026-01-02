import type { SVGProps } from "react";
import { Calendar } from "lucide-react";
import Image from "next/image";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <Image src="/logo.png" alt="M.D.G Multi-Speciality Logo" width={32} height={32} {...props} />
  ),
  calendar: Calendar,
};
