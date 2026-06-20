export default function Footer() {
  return (
    <footer className="bg-[hsl(228,45%,5%)] border-t border-white/10 py-6 text-center">
      <p className="text-white/40 text-sm">
        &copy; {new Date().getFullYear()} LaneTech. All Rights Reserved.
      </p>
    </footer>
  );
}
