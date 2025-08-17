import React, { useState } from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faBox,
  faCubes,
  faShieldAlt,
  faSearch,
  faFileAlt,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

const Sidebar = () => {
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (name) => {
    setOpenMenus((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const menuItems = [
    {
      label: "Insights",
      icon: faChartLine,
      path: "insights",
      subItems: ["Dashboard"],
    },
    {
      label: "Assets",
      icon: faBox,
      path: "assets",
      subItems: ["User"],
    },
    {
      label: "Objects",
      icon: faCubes,
      path: "objects",
      subItems: ["Object Types"],
    },
    {
      label: "Policies",
      icon: faShieldAlt,
      path: "policies",
      subItems: ["View Policiy"],
    },
    {
      label: "Scanner",
      icon: faSearch,
      path: "scanner",
      subItems: ["Scan Now", ],
    },
    {
      label: "Logs",
      icon: faFileAlt,
      path: "logs",
      subItems: ["Activity Logs", "Error Logs"],
    },
  ];

  return (
    <div className="sidebar">
      {menuItems.map((item) => (
        <div key={item.label}>
          <div className="sidebar-item" onClick={() => toggleMenu(item.label)}>
            <div className="icon-label">
              <FontAwesomeIcon icon={item.icon} className="icon" />
              <span>{item.label}</span>
            </div>
            <FontAwesomeIcon
              icon={faChevronDown}
              className={`chevron ${openMenus[item.label] ? "rotate" : ""}`}
            />
          </div>

          {openMenus[item.label] && (
            <ul className="submenu">
              {item.subItems.map((sub, i) => (
                <li key={i} className="submenu-item">
                  <Link to={`/${item.path}/${sub.toLowerCase().replace(/\s+/g, "-")}`}>
                    {sub}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
