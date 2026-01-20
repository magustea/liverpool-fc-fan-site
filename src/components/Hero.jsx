import { useState } from 'react';
import Shop from "./carousel/Shop";
import Fixtures from "./carousel/Fixtures";

function Hero(){

    const [activeCarousel, setActiveCarousel] = useState('FIXTURES');

    return (
        <>
            <div>

                <div className="">

                    {/* ANFIELD BANNER */}
                    <div className="bg-[url('./assets/anfield.jpg')] bg-cover bg-no-repeat bg-blur bg-center h-50 w-full flex items-center justify-center"></div>
                    
                    {/* SECTION 1 */}
                    <div className='flex flex-row'>

                        {/* SIDE MENU */}
                        <div className='bg-[#cc3333] h-80 w-2/10 flex flex-col'>
                            <div className='text-center space-y-2 p-4 text-white'>
                                <button onClick={() => setActiveCarousel('FIXTURES')}
                                className='block cursor-pointer w-full h-6'>
                                    <h1>FIXTURES</h1>
                                </button>
                                <button onClick={() => setActiveCarousel('SHOP')}
                                className='block cursor-pointer w-full h-6'>
                                    <h1>SHOP</h1>
                                </button>
                            </div>
                        </div>

                        
                        <div className='w-8/10 overflow-x-auto flex items-center p-2 gap-4'>
                            {activeCarousel === 'FIXTURES' && <Fixtures />}
                            {activeCarousel === 'SHOP' && <Shop />}
                        </div>
                        
                        

                    </div>
                    
                </div>

            </div>
        </>
    )
}

export default Hero;