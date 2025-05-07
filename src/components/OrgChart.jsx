
import React, { useState } from "react";
import "./OrgChart.css";
import imageFemale from "../images/female.jpg"
import imageMale from "../images/male.jpg"


const TreeNode = ({ node, onSelect }) => {
  const isHOD = node.children != null;
  const [expanded, setExpanded] = useState(true);

  const handleClick = () => {
    onSelect(node);
    if (isHOD) setExpanded(!expanded);
  };

  return (
      <div className="tree-node">
        <div
          className={`node-content ${(isHOD) ? "clickable" : ""}`}
          onClick={handleClick}
        >
          <div className="node-avatar">
            <img src={node.photo === "../images/male.jpg" ? imageMale : imageFemale} alt="avatar" />
          </div>
          <div className="node-info">
            <h3>{node.name}</h3>
            {node.position && <p className="position">{node.position}</p>}
            {node.email && <p className="email">{node.email}</p>}
          </div>

          {(isHOD || node.children != null) && (
            <span className="toggle">{expanded ? "▲" : "▼"}</span>
          )}
        </div>

        {expanded && node.children && (
          <div className="children">
            {node.children.map((child, idx) => (
              <TreeNode key={idx} node={child} onSelect={onSelect} />
            ))}
          </div>
        )}
      </div>
  );
};

const OrgChart = ({ data }) => {
  const [selectedNode, setSelectedNode] = useState(null);

  return (
    <div className="scroll-container">
      <div className="org-wrapper">
        <TreeNode node={data} onSelect={setSelectedNode} />
      </div>
      </div>
  );
};


export default OrgChart;
