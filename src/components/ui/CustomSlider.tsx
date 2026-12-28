import * as SliderPrimitive from "@radix-ui/react-slider";
import type { ComponentPropsWithoutRef } from "react";

export default function CustomSlider(
  props: ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
) {
  return (
    <SliderPrimitive.Root className="custom-slider" {...props}>
      <SliderPrimitive.Track className="custom-slider-track">
        <SliderPrimitive.Range className="custom-slider-range" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className="custom-slider-thumb" />
    </SliderPrimitive.Root>
  );
}
