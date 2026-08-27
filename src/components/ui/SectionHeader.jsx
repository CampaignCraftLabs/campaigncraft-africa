import "./SectionHeader.css";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  titleId,
  align = "start",
  theme = "light",
  className = "",
}) {
  const classes = [
    "section-header",
    `section-header--${align}`,
    `section-header--${theme}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={classes}>
      {eyebrow ? <p className="eyebrow section-header__eyebrow">{eyebrow}</p> : null}
      <h2 id={titleId} className="section-header__title">
        {title}
      </h2>
      {description ? <p className="section-header__description">{description}</p> : null}
    </header>
  );
}
