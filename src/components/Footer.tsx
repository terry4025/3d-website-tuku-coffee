export default function Footer() {
    return (
        <footer className="w-full bg-black text-white py-12 md:py-24 px-8 border-t border-white/20 relative z-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">

                <div className="flex flex-col gap-8">
                    <div className="font-bold text-6xl md:text-[8rem] tracking-tighter uppercase leading-none">
                        TUKU
                    </div>
                    <p className="text-white/60 max-w-sm uppercase tracking-wide text-sm">
                        Experience the finest Indonesian coffee. artisan roasted for a perfect cup every time.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-12 md:gap-24 uppercase tracking-widest text-sm font-medium">
                    <div className="flex flex-col gap-4">
                        <h4 className="text-white/40 mb-2">Navigation</h4>
                        <a href="#" className="hover:text-gray-400 transition-colors">Home</a>
                        <a href="#" className="hover:text-gray-400 transition-colors">Our Story</a>
                        <a href="#" className="hover:text-gray-400 transition-colors">Shop</a>
                        <a href="#" className="hover:text-gray-400 transition-colors">Contact</a>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="text-white/40 mb-2">Social</h4>
                        <a href="#" className="hover:text-gray-400 transition-colors">Instagram</a>
                        <a href="#" className="hover:text-gray-400 transition-colors">Twitter</a>
                        <a href="#" className="hover:text-gray-400 transition-colors">Facebook</a>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="text-white/40 mb-2">Legal</h4>
                        <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
                    </div>
                </div>

            </div>

            <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 uppercase tracking-widest">
                <p>© {new Date().getFullYear()} Tuku Coffee. All rights reserved.</p>
                <p className="mt-4 md:mt-0">Designed & Developed for Scrollytelling.</p>
            </div>
        </footer>
    );
}
