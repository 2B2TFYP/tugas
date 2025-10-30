function Gambar(props) {
  return (
    <>
      <div className="text-center">
        <div className="bg-dark rounded-4 border-light shadow-1g p-2">
          <img 
            src={props.img}
            alt={props.name}
            className="bg-dark rounded-4 border-light shadow-1g p-2"
          />
          <h5 className="text-capitalize mt-2">{props.name}</h5>
        </div>
      </div>
    </>
  )
}

import Merah from './assets/img/Merah.jpeg';
import Hijau from './assets/img/Hijau.jpeg';
import Biru from './assets/img/Biru.jpeg';
import Hitam from './assets/img/Hitam.jpeg';
import Putih from './assets/img/Putih.jpeg';
import Oren from './assets/img/Oren.jpeg';
import Biru2 from './assets/img/Biru2.jpeg';

function App() {
  // Array berisi data gambar
  const gambarData = [
    { img: Merah, name: 'Halilintar' },
    { img: Hijau, name: 'Kayu' },
    { img: Biru, name: 'Es' },
    { img: Hitam, name: 'Tanah' },
    { img: Putih, name: 'Cahaya' },
    { img: Oren, name: 'Api' },
    { img: Biru2, name: 'Angin' },
  ];

  return (
    <div className="bg-dark text-white min-vh-100 text-center d-flex flex-colum justify-content-center">
      <h2>BoBoiBoy kuase 6</h2>

      <div className='d-flex justify-content-center gap-4 mb-5 flex-wrap'>
        {/* Looping menggunakan map() */}
        {gambarData.map((item, index) => (
          <Gambar 
            key={index} // Key yang unik untuk setiap elemen
            img={item.img} 
            name={item.name} 
          />
        ))}
      </div>
    </div>
  )
}

export default App;