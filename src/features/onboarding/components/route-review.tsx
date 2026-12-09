"use client";

import type { Option, OptionValue, StageGroup } from "../types";
import { RouteAssessment } from "./route-assessment";
import { RouteOptions } from "./route-options";

type RouteReviewProps = {
  groups: StageGroup[];
  onAccept: (value: string) => void;
  onChangeCareer: () => void;
  value: OptionValue | OptionValue[] | undefined;
  // The experience-based recommendation, independent of what was picked here.
  placement: Option | null;
  branch: string | null;
  onSelect: (value: OptionValue) => void;
  isTesting: boolean;
  onTestingChange: (isTesting: boolean) => void;
};

export function RouteReview({
  groups,
  onAccept,
  onChangeCareer,
  value,
  placement,
  branch,
  onSelect,
  isTesting,
  onTestingChange,
}: RouteReviewProps) {

  const recommendedGroup = groups.find(
    (group) => placement && group.stages.some((stage) => stage.value === placement.value),
  );
  const testGroup = recommendedGroup ?? groups[0];

  if (isTesting && testGroup) {
    return (
      <RouteAssessment
        key={testGroup.id}
        group={testGroup}
        groups={groups}
        branch={branch}
        onUse={(startValue) => onAccept(String(startValue))}
        onExit={() => onTestingChange(false)}
      />
    );
  }

  return (
    <RouteOptions
      groups={groups}
      onChangeCareer={onChangeCareer}
      value={value}
      placement={placement}
      onSelect={onSelect}
    />
  );
}
