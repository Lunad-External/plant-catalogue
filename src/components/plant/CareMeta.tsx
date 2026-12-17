/**
 * Renders: Structured nursery care specification grid for a plant detail page.
 * Receives: light, water, size, difficulty, petFriendly, environment.
 * Calls: Nothing.
 * State: Stateless.
 */

import { EnvironmentType, PlantDifficulty } from "@/types/plant";

interface CareMetaProps {
  light: string;
  water: string;
  size: string;
  difficulty: PlantDifficulty;
  petFriendly: boolean;
  environment: EnvironmentType;
}

const DIFFICULTY_LABEL: Record<PlantDifficulty, string> = {
  easy: "Easy",
  moderate: "Moderate",
  experienced: "Experienced",
};

export function CareMeta({
  light,
  water,
  size,
  difficulty,
  petFriendly,
  environment,
}: CareMetaProps) {
  const rows = [
    { label: "Placement", value: environment === "indoor" ? "Indoor" : "Outdoor" },
    { label: "Light", value: light },
    { label: "Water", value: water },
    { label: "Pot & Height", value: size },
    { label: "Care Level", value: DIFFICULTY_LABEL[difficulty] },
    { label: "Pet Safe", value: petFriendly ? "Yes" : "No" },
  ];

  return (
    <dl className="grid grid-cols-1 divide-y divide-[#e6e4dd] border-y border-[#e6e4dd] sm:grid-cols-2 sm:divide-y-0 sm:gap-px sm:bg-[#e6e4dd]">
      {rows.map((row) => (
        <div key={row.label} className="bg-[#faf9f4] py-3 sm:p-3.5">
          <dt className="text-[11px] font-medium uppercase tracking-wider text-[#4a4a44] -mr-[0.05em]">
            {row.label}
          </dt>
          <dd className="mt-1 text-sm font-medium text-[#2a422c]">
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
