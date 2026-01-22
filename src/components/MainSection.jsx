import { useState } from 'react';
import Shop from "./carousel/Shop";
import Fixtures from "./carousel/Fixtures";
import News from './carousel/News';
import Team from './carousel/Team';

function MainSection(){

    const [activeCarousel, setActiveCarousel] = useState('FIXTURES');

    return (
        <>
            <div>

                <div className="">

                    {/* ANFIELD BANNER */}
                    <div className="bg-[url('./assets/main/banner.jpg')] bg-cover bg-no-repeat bg-blur bg-center h-40 w-full flex items-center justify-end">
                        <div className='text-3xl justify-start mr-140 text-white font-bold'>20 League Titles</div>
                        <div className='bg-[#cc3333] py-2 px-5 block text-white mr-5 cursor-pointer'>See More</div>
                    </div>
                    
                    {/* SECTION 1 */}
                    <div className='flex flex-row'>

                        {/* SIDE MENU */}
                        <div className='bg-[#cc3333] h-80 w-2/10 flex flex-col'>
                            <div className='text-center space-y-2 pt-2 text-white'>
                                <button onClick={() => setActiveCarousel('FIXTURES')}
                                className={`block cursor-pointer w-full h-10 transition-colors ${activeCarousel === 'FIXTURES' ? 'bg-[#801F1F]' : 'text-white'}`}>
                                    <h1>FIXTURES</h1>
                                </button>
                                <button onClick={() => setActiveCarousel('SHOP')}
                                className={`block cursor-pointer w-full h-10 transition-colors ${activeCarousel === 'SHOP' ? 'bg-[#801F1F]' : 'text-white'}`}>
                                    <h1>SHOP</h1>
                                </button>
                                <button onClick={() => setActiveCarousel('TEAM')}
                                className={`block cursor-pointer w-full h-10 transition-colors ${activeCarousel === 'TEAM' ? 'bg-[#801F1F]' : 'text-white'}`}>
                                    <h1>TEAM</h1>
                                </button>
                            </div>
                        </div>

                        {/* SIDE SECTION*/}
                        <div className='w-8/10 overflow-x-auto flex items-center p-2 gap-4'>
                            {activeCarousel === 'FIXTURES' && <Fixtures />}
                            {activeCarousel === 'SHOP' && <Shop />}
                            {activeCarousel === 'TEAM' && <Team />}
                        </div>
                        
                    </div>


                    {/* SPONSOR BAR */}
                    <div className='flex'>
                        <div className='h-40 w-8/10 bg-neutral-200 cursor-pointer'>
                            <div className="h-full w-full bg-[url('./assets/sponsor/paypal.png')] bg-contain bg-center bg-no-repeat "></div>
                        </div>
                        <div className='h-40 w-2/10 bg-[#cc3333] flex flex-row items-center justify-center'>
                            <div className="h-7/10 w-7/10 bg-[url('./assets/sponsor/sc.svg')] bg-contain bg-no-repeat bg-center "></div>                            
                        </div>
                    </div>

                    <div>
                        <div className='h-12 w-full bg-[#cc3333] flex flex-row items-center justify-center'>
                            <h1 className='text-white font-bold'>LAST NEWS</h1>
                        </div>
                        <div className='w-full h-75 overflow-x-auto flex items-center '>
                            <News/>
                        </div>
                    </div>

                    <div>
                        <div className="h-80 w-full bg-[url('./assets/main/wall.png')] bg-center bg-cover flex flex-row items-center justify-center">
                            <div className='text-4xl text-white font-bold mb-40'>You'll Never Walk Alone</div>
                        </div>
                    </div>

                    <div className='h-20 w-full bg-[#801F1F] flex flex-row justify-center items-end pb-5'>
                        <h1 className='text-white'>Developed by <a target='_blank' href='https://github.com/magustea'>magustea</a></h1>
                    </div>
                    

                    
                </div>

            </div>
        </>
    )
}

export default MainSection;