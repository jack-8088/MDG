import type { SVGProps } from "react";
import { Calendar, Stethoscope, Pill, HeartPulse, Microscope, MapPin, Phone, Mail, Paperclip } from "lucide-react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      {...props}
    >
      <path fill="none" d="M0 0h256v256H0z" />
       <path 
        fill="currentColor" 
        d="M128 24a104 104 0 1 0 104 104A104.1 104.1 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88 88.1 88.1 0 0 1-88 88Z" opacity=".2"/>
      <path 
        fill="currentColor"
        d="M128,16A112,112,0,1,0,240,128,112.1,112.1,0,0,0,128,16Zm0,208a96,96,0,1,1,96-96A96.1,96.1,0,0,1,128,224Zm48-136.8a8,8,0,0,0-8.8,1.2,52,52,0,0,0-78.4,78.4,8,8,0,0,0,13.6,8.8,36,36,0,0,1,54.4-54.4A8,8,0,0,0,176,87.2Z"
      />
    </svg>
  ),
  calendar: Calendar,
  stethoscope: Stethoscope,
  pill: Pill,
  heartPulse: HeartPulse,
  microscope: Microscope,
  mapPin: MapPin,
  phone: Phone,
  mail: Mail,
  paperclip: Paperclip,
};

    