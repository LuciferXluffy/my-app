import React, { useState } from "react";
import Group from "./Group";

const QueryBuilder = ()  => {
  const [rootGroup, setRootGroup] = useState({
    type: "group",
    logic: "AND",
    conditions: [],
  });

  return (
    <div>
      <h1 className="text-4xl text-center mb-4">Query Gnerator</h1>
      <Group group={rootGroup} onChange={setRootGroup} />

      <div className="mt-6">
        <h2 className="mb-2">Generated Query JSON:</h2>
        <pre>
          {JSON.stringify(rootGroup, null, 2)}
        </pre>
      </div>
    </div>
  );
}

export default QueryBuilder;
