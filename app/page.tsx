// 'use client';
// import { useEffect, useState } from 'react';
// import { fetchStore } from './contentful';
// import Image from 'next/image';

// const Page = () => {
//   const [store, setStore] = useState([]);

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const data = await fetchStore();
//         setStore(data);
//         console.log('Fetched data:', data);
//       } catch (error) {
//         console.error('Error fetching data:', error);
//       }
//     }
//     fetchData();
//   }, []);

//   return (
//     <div className="bg-gray-50 min-h-screen flex flex-col">
//       <nav className="bg-blue-600 text-white p-4">
//         <div className="container mx-auto flex justify-between items-center">
//           <h1 className="text-3xl font-bold">StoreName</h1>
//           <ul className="flex space-x-4">
//             <li><a href="#" className="hover:underline">Home</a></li>
//             <li><a href="#" className="hover:underline">Products</a></li>
//             <li><a href="#" className="hover:underline">About</a></li>
//             <li><a href="#" className="hover:underline">Contact</a></li>
//           </ul>
//         </div>
//       </nav>

//       <main className="container mx-auto p-4 flex-grow">
//         <h1 className="text-5xl font-extrabold mb-6 text-center text-blue-600">Our Store</h1>
//         <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {store.map((item: any) => (
//             <li key={item.sys.id} className="bg-white shadow-lg rounded-lg overflow-hidden transform transition duration-500 hover:scale-105">
//               <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">{item.fields.name}</h2>

//               {item.fields.image && item.fields.image.fields && item.fields.image.fields.file && (
//                 <img
//                   src={item.fields.image.fields.file.url}
//                   alt={item.fields.name}
//                   className="w-full h-64 object-cover"
//                 />
//               )}
//               <div className="p-4">
//                 <p className="text-lg text-gray-700 mb-4 text-center">{item.fields.price}</p>
//                 <div className="flex justify-center space-x-4">
//                   <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-6 rounded-full">Add to Cart</button>
//                   <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-6 rounded-full">See Details</button>
//                 </div>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </main>

//       <footer className="bg-blue-600 text-white p-4">
//         <div className="container mx-auto text-center">
//           <p>&copy; {new Date().getFullYear()} StoreName. All rights reserved.</p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Page;














































'use client';
import { useEffect, useState } from 'react';
import { fetchStore } from './contentful';

const Page = () => {
  const [store, setStore] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await fetchStore();
        setStore(data);
        console.log('Fetched data:', data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="bg-[#fdfdfd] min-h-screen flex flex-col font-serif text-[#2c3e50]">
      {/* Navbar */}
      <nav className="bg-[#2c3e50] text-[#fdfdfd] shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-wide">RoyalStore</h1>
          <ul className="flex space-x-6 text-sm font-medium">
            <li><a href="#" className="hover:text-[#bfa76f] transition">Home</a></li>
            <li><a href="#" className="hover:text-[#bfa76f] transition">Products</a></li>
            <li><a href="#" className="hover:text-[#bfa76f] transition">About</a></li>
            <li><a href="#" className="hover:text-[#bfa76f] transition">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Main */}
      <main className="flex-grow max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-5xl font-extrabold text-center text-[#2c3e50] mb-12">Our Royal Collection</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {store.map((item: any) => (
            <li
              key={item.sys.id}
              className="bg-white border border-gray-100 rounded-2xl shadow-lg hover:shadow-[0_8px_30px_rgba(191,167,111,0.35)] transition duration-300"
            >
              {item.fields.image?.fields?.file?.url && (
                <img
                  src={item.fields.image.fields.file.url}
                  alt={item.fields.name}
                  className="w-full h-64 object-cover rounded-t-2xl"
                />
              )}
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold mb-2">{item.fields.name}</h3>
                <p className="text-lg text-gray-600 mb-4">{item.fields.price}</p>
                <div className="flex justify-center gap-4">
                  <button className="bg-[#bfa76f] hover:bg-[#a98e57] text-white px-6 py-2 rounded-full transition font-medium">
                    Add to Cart
                  </button>
                  <button className="border border-[#bfa76f] text-[#bfa76f] hover:bg-[#bfa76f] hover:text-white px-6 py-2 rounded-full transition font-medium">
                    See Details
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </main>

      {/* Footer */}
      <footer className="bg-[#2c3e50] text-[#fdfdfd] py-4 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} RoyalStore. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Page;













// 'use client';
// import { useEffect, useState } from 'react';
// import { fetchStore } from './contentful';
// import Image from 'next/image';

// const Page = () => {
//   const [store, setStore] = useState([]);

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const data = await fetchStore();
//         setStore(data);
//         console.log('Fetched data:', data);
//       } catch (error) {
//         console.error('Error fetching data:', error);
//       }
//     }
//     fetchData();
//   }, []);

//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-4xl font-bold mb-4 text-center">Store</h1>
//       <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         {store.map((item: any) => (
//           <li key={item.sys.id} className="bg-white shadow-md rounded-lg p-4">
//             <h2 className="text-2xl font-semibold mb-2">{item.fields.name}</h2>
            
//             {item.fields.image && item.fields.image.fields && item.fields.image.fields.file && (
//               <img
//                 src={item.fields.image.fields.file.url}
//                 // width={item.fields.image.fields.file.details.image.width}
//                 // height={item.fields.image.fields.file.details.image.height}
//                 alt={item.fields.name}
//                 className="w-full h-auto rounded"
//               />
//             )}
//             <p className="text-lg text-gray-700 mb-2">{item.fields.price} <button className="mt-4 ml-10 bg-blue-500 text-white py-2 px-4 rounded">Add to Cart</button>
//               <button className="mt-4 ml-10 bg-blue-500 text-white py-2 px-4 rounded">see details</button></p>
            
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Page