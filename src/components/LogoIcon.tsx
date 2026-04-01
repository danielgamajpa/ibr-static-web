import logoIcon from "@/assets/logo-icon.png";

const LogoIcon = ({ className = "", size }: { className?: string; size?: number }) => (
  <img
    src={logoIcon}
    alt="IBR"
    className={className}
    style={size ? { height: size, width: "auto" } : undefined}
    draggable={false}
  />
);

export default LogoIcon;
