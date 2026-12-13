/** A small selection mark (the selected look of a row). */
export function SelectBox(props: { on: boolean }) {
  return <span class={`selbox${props.on ? " on" : ""}`} aria-hidden="true" />;
}
