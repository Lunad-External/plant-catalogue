import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <p className="text-xs font-medium uppercase tracking-wider text-[#b5563a]">
        404
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-[#2a422c]">
        Plant not found
      </h1>
      <p className="mt-2 text-sm text-[#4a4a44]">
        That plant URL does not exist in our current stocklist.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-md bg-[#2a422c] px-4 py-2 text-xs font-medium text-[#faf9f4] hover:bg-[#3f6b45]"
      >
        Return to catalogue
      </Link>
    </div>
  );
}
