export default function Navbar({ onClick }: { onClick: () => void }) {
  return (
    <nav className="h-20">
      <div className="w-full h-full max-w-[1070px] mx-auto px-6 flex items-center justify-between">
        <figure className="w-50">
          <img src="../../logo.png" alt="logo" className="w-full h-full" />
        </figure>
        <ul className="flex gap-6 text-[#032b41] font-medium">
          <li className="cursor-pointer hover:text-[#2bd97c]" onClick={onClick}>
            Login
          </li>
          <li className="cursor-not-allowed">About</li>
          <li className="cursor-not-allowed">Contact</li>
          <li className="cursor-not-allowed">Help</li>
        </ul>
      </div>
    </nav>
  );
}
