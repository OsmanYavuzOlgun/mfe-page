import React from "react";
import "./dropdown.scss";

export default function ServicesDropdown({ data }) {
  return (
    <div className="dropdown-menu services-dropdown">
      {data.map((group, idx) => (
        <div key={idx} className="services-group">
          <div className="services-title">{group.category}</div>

          <ul className="services-list">
            {group.items.map((item, i2) => (
              <li key={i2} className="services-item">
                <img src={item.icon} className="icon-img" alt={item.label} />
                <span className="label">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
