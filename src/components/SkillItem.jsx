/**
 * Colored square indicator + uppercase label used in Hero Skills and Project cards.
 */
const SkillItem = ({ color, colorClass, name, className = "" }) => (
  <div className="flex items-center gap-2">
    <div
      className={`w-2 h-2 rounded-xs shrink-0 ${colorClass ?? ""}`}
      style={color ? { backgroundColor: color } : undefined}
    />
    <span
      className={`text-[10px] font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 ${className}`}
    >
      {name}
    </span>
  </div>
);

export default SkillItem;
