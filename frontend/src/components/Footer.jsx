function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e8e3d9] bg-[#fffdf8]">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-semibold tracking-tight text-[#3f352b]">DearDiary</p>
          <p className="mt-1 text-[#75695d]">
            Every day holds a story worth remembering.
          </p>
        </div>
        <p className="text-xs text-[#8b8176]">
          &copy; {currentYear} DearDiary. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
