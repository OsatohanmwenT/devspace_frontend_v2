import type { Option, OptionValue, StageGroup } from "../types";
import { StageTimeline } from "./stage-timeline";

type RouteOptionsProps = {
  groups: StageGroup[];
  value: OptionValue | OptionValue[] | undefined;
  placement: Option | null;
  onSelect: (value: OptionValue) => void;
  onChangeCareer: () => void;
};

export function RouteOptions({ groups, value, placement, onSelect, onChangeCareer }: RouteOptionsProps) {
  return (
    <div className="grid w-full max-w-[520px] justify-items-center gap-5">
      <h1 className="text-center font-display text-[clamp(26px,3.4vw,34px)] font-medium">Where would you like to begin?</h1>
      <StageTimeline
        stages={groups.flatMap((group) => group.stages)}
        label="Choose a starting point"
        selected={Array.isArray(value) ? undefined : value}
        recommended={placement?.value}
        onSelect={onSelect}
      />
      <button type="button" className="focus-ring text-muted min-h-11 text-sm hover:underline" onClick={onChangeCareer}>Change career</button>
    </div>
  );
}
