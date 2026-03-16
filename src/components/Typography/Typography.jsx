import "./Typography.css";

export function Typography({
  tipas = "pagrindinis",
  elementas = "p",
  children,
}) {
  const Zyme = elementas;
  return <Zyme className={`typography typography--${tipas}`}>{children}</Zyme>;
}
