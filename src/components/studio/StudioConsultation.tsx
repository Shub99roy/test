"use client";

import { StartProject } from "@/components/enquiry/ProjectBrief";
import { LiquidGlassButton } from "@/components/ui/LiquidGlassButton";

export function StudioConsultation() {
  return <StartProject renderButton={props => <LiquidGlassButton {...props} variant="frosted" />}>Discuss your project</StartProject>;
}
