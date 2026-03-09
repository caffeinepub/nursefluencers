export function NursembleBanner() {
  return (
    <div
      data-ocid="nursemble.banner"
      className="bg-teal text-white text-center py-2 px-4 text-sm font-medium"
    >
      <span className="opacity-90">Part of the Nursemble ecosystem — </span>
      <button
        type="button"
        className="underline underline-offset-2 font-semibold hover:opacity-80 transition-opacity"
      >
        Sign in with Nursemble
      </button>
    </div>
  );
}
