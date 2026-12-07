// Shared button-styled anchor for every call to action on the site.
// `item` is one of the entries in `cta` in data/content.js.
export default function CtaButton({ item, variant = "secondary", className = "" }) {
  const classes = ["btn", `btn-${variant}`, className].filter(Boolean).join(" ");
  const content = (
    <>
      {item.label}
      {item.arw ? <span className="arw">{item.arw}</span> : null}
    </>
  );

  // The CV is not a link: CvModal opens when this button is clicked.
  if (item.cv) {
    return (
      <button type="button" className={classes} data-cv>
        {content}
      </button>
    );
  }

  const attrs = item.external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a className={classes} href={item.href} data-arw={item.arw} {...attrs}>
      {content}
    </a>
  );
}
