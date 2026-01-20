import Navbar from '/src/components/Navbar'
import Hero from './components/Hero'

function App() {
	return (
		<>
			<div className='lg:w-5/10 mx-auto'>

				<div>
					<Navbar />
				</div>
				<div>
					<Hero />
				</div>


			</div>
		</>	
	)
}

export default App