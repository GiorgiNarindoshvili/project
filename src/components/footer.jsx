


export default function Footer (){
    return (
        <footer className="bg-[#0d0221] text-gray-300 px-10 py-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">


                {/* //1sweti */}
                <div>
                    <h3 className="text-white font-semibold mb-4">კონტაქტი</h3>
                    <p className="text-sm">ბიზნეს მეილი: info@essent.ge</p>
                    <p className="text-sm">ზოგადი მეილი: essentstorecontact@gmail.com</p>
                    <p className="text-sm mt-2">
                    ან დაგვიკავშირდით ნებისმიერ <br />
                    სოც. ქსელში: აქ ყველა ლინკია!
                    </p>
                </div>


            {/* //2sveti */}
            <div>
            <h3 className="text-white font-semibold mb-4">პროდუქტები</h3>
                <div className="flex flex-col gap-2 text-sm">
                    <a href="#" className="hover:text-white">კლავიატურები</a>
                    <a href="#" className="hover:text-white">მაუსები</a>
                    <a href="#" className="hover:text-white">ყურსასმენები</a>
                    <a href="#" className="hover:text-white">მაუსპადები</a>
                    <a href="#" className="hover:text-white">კაბელები</a>
                </div>
            </div>


            {/* //3sveti */}
            <div>
                <h3 className="text-white font-semibold mb-4">ინფორმაცია</h3>
                <div className="flex flex-col gap-2 text-sm">
                    <a href="#" className="hover:text-white">ჩვენს შესახებ</a>
                    <a href="#" className="hover:text-white">კონფიდენციალურობა</a>
                    <a href="#" className="hover:text-white">გადახდა და მიწოდება</a>
                    <a href="#" className="hover:text-white">FAQ</a>
                </div>
            </div>


            {/* //4sveti */}

            <div>
            <h3 className="text-white font-semibold mb-4">სხვა</h3>
                <div className="flex flex-col gap-2 text-sm">
                    <a href="#" className="hover:text-white">მიწოდების პირობები</a>
                    <a href="#" className="hover:text-white">კონტაქტი</a>
                </div>
            </div>

            
            </div>
        </footer>
    )
}