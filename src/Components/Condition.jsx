import React from "react";
import Dropdown from "./Dropdown";

const Condition = ({ condition, onChange, onRemove }) => {
  return (
    <div className="flex items-center gap-2">
      <Dropdown
        field={condition.field}
        operator={condition.operator}
        value={condition.value}
        onChange={(updated) => onChange({ ...condition, ...updated})}
      />
      <button
        onClick={onRemove}
        className="bg-red-500 text-white px-2 py-1 rounded"
      >
        ✕
      </button>
    </div>
  );
}

export default Condition;
