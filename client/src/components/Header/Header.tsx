import { useState } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Collapse from "@mui/material/Collapse";
import Link from "@mui/material/Link";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import UiButton from "../ui/UiButton";
import { MenuIcon, XIcon } from "../icons/icons";
import { useAuth } from "../../context/AuthContext";
import { cx, uploadUrl } from "../../lib/assets";
import styles from "./Header.module.css";

const NAV_ITEMS = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT US" },
  { href: "/offerings", label: "OFFERINGS" },
  { href: "/our-customers", label: "OUR CUSTOMERS" },
  { href: "/contact", label: "CONTACT" },
];

export default function Header() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <AppBar component="header" position="fixed" className={styles.header}>
      <Box className={styles.container}>
        <Toolbar disableGutters className={styles.bar}>
          <Box className={styles.brandWrap}>
            <Link component={RouterLink} to="/" className={styles.brandLink}>
              <Box className={styles.logoWrap}>
                <Box component="img" src={uploadUrl("WhatsApp Image 2025-02-01 at 7.11.25 PM.png")} className={styles.logo} />
              </Box>
            </Link>
          </Box>

          <Box className={styles.mobileToggleWrap}>
            <ButtonBase onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={styles.mobileToggle}>
              {isMobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
            </ButtonBase>
          </Box>

          <Box component="nav" className={styles.nav}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                component={RouterLink}
                to={item.href}
                className={cx(styles.navLink, isActive(item.href) && styles.active)}
              >
                {item.label}
                {isActive(item.href) && <Box component="span" className={styles.activeBar} />}
              </Link>
            ))}

            {user ? (
              <Box className={styles.authArea}>
                <Box className={styles.userInfo}>
                  <Box className={styles.avatar}>
                    <Typography component="span" className={styles.avatarLetter}>
                      {user.name.charAt(0).toUpperCase()}
                    </Typography>
                  </Box>
                  <Typography component="span" className={styles.welcome}>
                    Welcome, {user.name}
                  </Typography>
                </Box>
                <UiButton onClick={logout} variant="outline" size="sm" className={styles.logoutBtn}>
                  Logout
                </UiButton>
              </Box>
            ) : (
              <Box className={styles.authArea}>
                <Link component={RouterLink} to="/login">
                  <UiButton size="sm" className={styles.loginBtn}>
                    Login
                  </UiButton>
                </Link>
              </Box>
            )}
          </Box>
        </Toolbar>

        <Collapse in={isMobileMenuOpen} timeout={0} unmountOnExit>
          <Box className={styles.mobileMenu}>
            <Box component="nav" className={styles.mobileNav}>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  component={RouterLink}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cx(styles.mobileLink, isActive(item.href) && styles.active)}
                >
                  {item.label}
                </Link>
              ))}

              {user ? (
                <Box className={styles.mobileAuth}>
                  <Box className={styles.mobileUser}>
                    <Box className={styles.mobileAvatar}>
                      <Typography component="span" className={styles.mobileAvatarLetter}>
                        {user.name.charAt(0).toUpperCase()}
                      </Typography>
                    </Box>
                    <Typography component="span" className={styles.mobileWelcome}>
                      Welcome, {user.name}
                    </Typography>
                  </Box>
                  <UiButton
                    onClick={() => {
                      logout();
                      setIsMobileMenuOpen(false);
                    }}
                    variant="outline"
                    size="sm"
                    className={styles.mobileLogoutBtn}
                  >
                    Logout
                  </UiButton>
                </Box>
              ) : (
                <Box className={styles.mobileAuth}>
                  <Link component={RouterLink} to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                    <UiButton size="sm" className={styles.mobileLoginBtn}>
                      Login
                    </UiButton>
                  </Link>
                </Box>
              )}
            </Box>
          </Box>
        </Collapse>
      </Box>
    </AppBar>
  );
}
