export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-white">
      <div className="text-center">
        <div className="relative w-16 h-16 mx-auto mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-gray-200" />
          <div className="absolute inset-0 rounded-full border-4 border-deep-saffron border-t-transparent animate-spin" />
        </div>
        <p className="text-gray-500 font-inter text-sm">Loading...</p>
      </div>
    </div>
  );
}
