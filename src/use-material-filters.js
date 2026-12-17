import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";

export default function useMaterialFilters(materials) {
  const [onlyListenable, { toggle: toggleListenable }] = useDisclosure();
  const [onlyRequired, { toggle: toggleRequired }] = useDisclosure();
  const [onlyUnfinished, { toggle: toggleUnfinished }] = useDisclosure();
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [selectedWeeks, setSelectedWeeks] = useState([]);

  const courseCodes = [
    ...new Set(materials?.map((material) => material.courseCode)),
  ];
  const courseWeeks = [
    ...new Set(materials?.map((material) => material.courseWeek)),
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

function doesMatchFilters(material, filters) {
  return [
    doesMatchSelection(filters.selectedCourses, material.courseCode),
    doesMatchSelection(filters.selectedWeeks, String(material.courseWeek)),
    doesMatchToggle(
      filters.onlyListenable,
      Boolean(material.materialAudioLink),
    ),
    doesMatchToggle(filters.onlyRequired, !material.isOptional),
    doesMatchToggle(
      filters.onlyUnfinished,
      material.doneMinutes < material.durationMinutes,
    ),
  ].every(Boolean);
}

function doesMatchSelection(selectedValues, value) {
  return selectedValues.length === 0 || selectedValues.includes(value);
}

function doesMatchToggle(isEnabled, isSatisfied) {
  return !isEnabled || isSatisfied;
}
