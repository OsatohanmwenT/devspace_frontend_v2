import type { IconName } from "../data/icon-paths";
import type { Option } from "../types";

// What a stage teaches, as the tokens of its id, matched in order: the first
// rule with a token in the id gives the icon.
const RULES: [IconName, string[]][] = [
  ["react", ["react"]],
  ["vue", ["vue"]],
  ["angular", ["angular"]],
  ["js", ["js", "javascript"]],
  ["python", ["python"]],
  ["java", ["java"]],
  ["csharp", ["csharp"]],
  ["web", ["html", "css", "frontend"]],
  ["backend", ["api", "apis", "rest", "http", "auth", "networking", "security"]],
  ["data", ["sql", "database", "databases", "data", "math", "stats", "statistics", "analytics", "analysis", "excel"]],
  ["ai", ["ml", "model", "eval"]],
  ["cloud", ["cloud", "deployment", "scaling"]],
  ["design", ["design", "prototyping", "wireframing", "colour"]],
  ["marketing", ["audience", "social", "content", "publishing"]],
];

// Icons for a stage that matches no rule, or whose icon an earlier stage
// already took, so no two stops on a route look alike: seed, build, solve, aim, finish.
const SPARE: IconName[] = ["sprout", "code", "puzzle", "target", "ribbon"];

// One icon per stage, in route order, each different from the last. A stage's
// own icon wins, then what it teaches, then the first spare one not yet used.
export function getStageIcons(stages: Option[]): IconName[] {
  const used = new Set<IconName>();

  return stages.map((stage) => {
    const tokens = String(stage.value).split("_");
    const taught = RULES.find(([, keywords]) => keywords.some((keyword) => tokens.includes(keyword)))?.[0];
    const wanted = stage.icon ?? taught;
    const icon = wanted && !used.has(wanted) ? wanted : (SPARE.find((spare) => !used.has(spare)) ?? wanted ?? SPARE[0]);
    used.add(icon);
    return icon;
  });
}
