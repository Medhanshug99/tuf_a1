import { CalendarWidget } from '../components/calendar/CalendarWidget';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 md:p-12 font-sans">
      <div className="max-w-5xl w-full">
         <div className="mb-10 text-center md:text-left">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
               Interactive Wall Calendar
            </h1>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl">
               Select a range to plan trips, schedule time off, and jot down notes.
               Click twice to select a range. Use the arrows to navigate months.
            </p>
         </div>
         
         <CalendarWidget />
      </div>
    </main>
  );
}
