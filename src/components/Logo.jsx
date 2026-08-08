export default function Logo({ size = 40, className = "" }) {
  return (
    <img
      src="/logo.jpg"
      width={size}
      height={size}
      alt="TA Handyman logo"
      className={`logo-mark ${className}`.trim()}
    />
  );
}
