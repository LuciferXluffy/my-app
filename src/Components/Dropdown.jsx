import React from "react";

const fieldOptions = {
  status: ["open", "InProgress", "Closed"],
  priority: ["Low", "Medium", "High"],
  AssignedTo: ["UserA", "userB", "userC"],
  Category: ["Bug", "Feature", "Task"],
};

const operatorOptions = ["Equals", "NotEquals", "Contains", "DoesNotContain"];

const Dropdown = ({ field, operator, value, onChange }) => {
  return (
    <div className="flex gap-2">
      {/* Field Dropdown */}
      <select
        className="border rounded p-1"
        value={field}
        onChange={(e) => onChange({ field: e.target.value, operator: "", value: "" })}
      >
        <option value="">SELECT FIELD</option>
        {Object.keys(fieldOptions).map((f) => (
          <option key={f} value={f}>
            {f}
          </option>
        ))}
      </select>

      {/* Operator Dropdown */}
      <select
        className="border rounded p-1"
        value={operator}
        onChange={(e) => onChange({ field, operator: e.target.value, value })}
      >
        <option value="">Select Operator</option>
        {operatorOptions.map((op) => (
          <option key={op} value={op}>
            {op}
          </option>
        ))}
      </select>

      {/* Value Dropdown */}
      <select
        className="border rounded p-1"
        value={value}
        disabled={!field}
        onChange={(e) => onChange({ field, operator, value: e.target.value })}
      >
        <option value="">SELECT VALUE</option>
        {field &&
          fieldOptions[field].map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
      </select>
    </div>
  );
}

export default Dropdown;
