export function AgentInstructionsButton() {
  return (
    <button type="button" className="normal-text inline-flex max-w-full cursor-crosshair items-stretch overflow-hidden rounded-lg border border-line bg-white font-semibold transition-colors hover:bg-accent-soft active:bg-accent/15">
      <span className="grid place-items-center px-[8.04px]">⧉</span>
      <span className="border-l border-line px-[10.72px] py-0.75 text-left">Copy Agent Instructions</span>
    </button>
  );
}
