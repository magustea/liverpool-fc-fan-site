import Navbar from '/src/components/Navbar'
import MainSection from './components/MainSection'

function App() {
	return (
		<>
			<div className='lg:w-5/10 mx-auto'>

				<div className='fixed w-5/10'>
					<Navbar />
				</div>

				<div className='pt-24'>
					<MainSection />
				</div>


			</div>
		</>	
	)
}

export default App