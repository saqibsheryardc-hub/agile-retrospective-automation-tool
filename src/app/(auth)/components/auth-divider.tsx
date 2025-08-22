export function AuthDivider({ text }) {
  return (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-gray-200"></div>
      </div>
      <div className="relative flex justify-center">
        <span className="text-[#71717A] bg-white text-[14px] font-normal px-3">
          {text}
        </span>
      </div>
    </div>
  );
}
