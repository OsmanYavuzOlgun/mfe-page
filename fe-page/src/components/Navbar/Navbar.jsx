import React, { useState } from "react";
import "./navbar.scss";
import ServicesDropdown from "./ServicesDropdown";
import ProfileDropdown from "./ProfileDropdown";
import { servicesData } from "../../data/servicesData";
import Logo from "../../assets/logo-white.svg";

export default function Navbar() {
  const [open, setOpen] = useState(null);

  const user = {
    name: "Yavuz Olgun",
    avatar:
      "https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3407.jpg?w=360",
  };

  const handleOpen = (type) => {
    setOpen(type);
  };

  const handleClose = () => {
    setOpen(null);
  };

  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="nav-left">
          <div className="logo">
            <img src={Logo} alt="Matias Logo" className="logo-icon" />
          </div>
        </div>
        <nav className="nav-links" onMouseLeave={handleClose}>
          <a className="active" href="#">
            HOME
          </a>
          <a href="#">ABOUT</a>

          <div
            className="dropdown-trigger"
            onMouseEnter={() => handleOpen("services")}
          >
            <a href="#">SERVICES</a>
            {open === "services" && <ServicesDropdown data={servicesData} />}
          </div>
        </nav>
        <div className="nav-right">
          <div
            className="profile-trigger"
            onMouseEnter={() => handleOpen("profile")}
          >
            <img
              src={user.avatar}
              onMouseLeave={handleClose}
              className="avatar-mini"
            />
            {open === "profile" && <ProfileDropdown user={user} />}
          </div>
        </div>
      </div>
    </header>
  );
}
