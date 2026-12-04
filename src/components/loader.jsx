function Loader({ message = "Loading luxury collection..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 min-h-[300px]">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-2 border-[#E7DED2] border-t-[#C8A97E] animate-spin"></div>
        <div className="absolute inset-2 rounded-full border-2 border-transparent border-b-[#171717] animate-spin-reverse"></div>
      </div>
      <p className="mt-4 text-sm font-medium tracking-wider uppercase text-[#77716A]">
        {message}
      </p>
    </div>
  );
}

export default Loader;
