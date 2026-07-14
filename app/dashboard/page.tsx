import { lusitana } from '@/app/ui/fonts';

export default function Page() {
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl font-bold`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-gray-50 p-4 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Progress Check</p>
          <p className={`${lusitana.className} text-2xl font-semibold text-gray-900`}>Ready</p>
        </div>
      </div>
    </main>
  );
}
