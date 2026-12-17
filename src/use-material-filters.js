import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";

// Manages filter states and derives unique course codes, sorted weeks, and filtered materials.
// Extracted from App to satisfy ESLint's max-statements limit without suppressing the rule.
export default function useMaterialFilters(materials) {
  const [onlyListenable, { toggle: toggleListenable }] = useDisclosure();
  const [onlyRequired, { toggle: toggleRequired }] = useDisclosure();
  const [onlyUnfinished, { toggle: toggleUnfinished }] = useDisclosure();
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [selectedWeeks, setSelectedWeeks] = useState([]);

  const courseCodes = [
    ...new Set(materials?.map((material) => material.course_code)),
  ];
  const courseWeeks = [
    ...new Set(materials?.map((material) => material.course_week)),
  ].toSorted((firstWeek, secondWeek) => firstWeek - secondWeek);
  const filteredMaterials = materials?.filter((material) =>
    doesMatchFilters(material, {
      onlyListenable,
      onlyRequired,
      onlyUnfinished,
      selectedCourses,
      selectedWeeks,
    }),
  );

  return {
    courseCodes,
    courseWeeks,
    filteredMaterials,
    onlyListenable,
    onlyRequired,
    onlyUnfinished,
    selectedCourses,
    selectedWeeks,
    setSelectedCourses,
    setSelectedWeeks,
    toggleListenable,
    toggleRequired,
    toggleUnfinished,
  };
}

// Returns true when a material satisfies all active filter controls.
// Evaluates each filter via small helpers and Array.prototype.every to stay within ESLint's statement and expression-complexity limits.
function doesMatchFilters(material, filters) {
  return [
    doesMatchSelection(filters.selectedCourses, material.course_code),
    doesMatchSelection(filters.selectedWeeks, String(material.course_week)),
    doesMatchToggle(
      filters.onlyListenable,
      Boolean(material.material_audio_link),
    ),
    doesMatchToggle(filters.onlyRequired, !material.is_optional),
    doesMatchToggle(
      filters.onlyUnfinished,
      material.done_minutes < material.duration_minutes,
    ),
  ].every(Boolean);
}

// Passes all items when no chips/courses are chosen, otherwise requires membership in selectedValues.
function doesMatchSelection(selectedValues, value) {
  return selectedValues.length === 0 || selectedValues.includes(value);
}

// Passes unconditionally when a toggle filter is off, otherwise requires isSatisfied to be true.
function doesMatchToggle(isEnabled, isSatisfied) {
  return !isEnabled || isSatisfied;
}
