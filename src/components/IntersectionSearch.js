import { useEffect } from "react";
import SetIntersectionDropdown from "./SetIntersectionDropdown";
export default function IntesectionSearch({setSearch, setSetSearch}) {
  return (
    <div>
        <SetIntersectionDropdown
            setSearch={setSearch}
            setSetSearch={setSetSearch}></SetIntersectionDropdown>
        <div>Intersection search</div>
    </div>
  );
};