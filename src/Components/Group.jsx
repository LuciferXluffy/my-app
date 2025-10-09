import React from "react";
import Condition from "./Condition";

const Group = ({ group, onChange, onRemove }) => {

  
  const handleItemChange = (index, updatedItem) => {
    const updated = [...group.conditions];
    updated[index] = updatedItem;
    onChange({ ...group, conditions: updated });
  };

  const addCondition = () => {
    onChange({
      ...group,
      conditions: [
        ...group.conditions,
        { type: "condition", field: "", operator: "", value: "" },
      ],
    });
  };

  const addSubGroup = () => {
    onChange({
      ...group,
      conditions: [
        ...group.conditions,
        { type: "group", logic: "AND", conditions: [] },
      ],
    });
  };

  const removeItem = (index) => {
    const updated = group.conditions.filter((_, i) => i !== index);
    onChange({ ...group, conditions: updated });
  };

  return (
    <div className="border p-4 rounded">
      <div className="flex justify-between mb-3">
        <div>
          <label className="mr-2 text-2xl">Logic:</label>
          <select
            className="border rounded p-1"
            value={group.logic}
            onChange={(e) => onChange({ ...group, logic: e.target.value })}
          >
            <option value="AND">AND</option>
            <option value="OR">OR</option>
          </select>
        </div>
        {onRemove && (
          <button
            onClick={onRemove}
            className="bg-red-500 text-white px-2 py-1 rounded"
          >
            Remove Group
          </button>
        )}
      </div>

      <div className="ml-4">
        {group.conditions.map((item, index) =>
          item.type === "condition" ? (
            <Condition
              key={index}
              condition={item}
              onChange={(c) => handleItemChange(index, c)}
              onRemove={() => removeItem(index)}
            />
          ) : (
            <Group
              key={index}
              group={item}
              onChange={(g) => handleItemChange(index, g)}
              onRemove={() => removeItem(index)}
            />
          )
        )}
      </div>

      <div className="flex gap-2 mt-2">
        <button
          onClick={addCondition}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Add Condition
        </button>
        <button
          onClick={addSubGroup}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Add Subgroup
        </button>
      </div>
    </div>
  );
}

export default Group;