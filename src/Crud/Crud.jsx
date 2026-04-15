import React, { useState } from 'react'
import image from "../assets/ccb4cfa09b1eddecfc35aad30a53c084b51325cd.png"
import { Edit, Trash2 } from 'lucide-react'
import image2 from "../assets/Frame 295.png"
import image3 from "../assets/Frame 296.png"
import image4 from "../assets/69efe1510c692763ae2e411fe1c9608723d4b0b1.png"
import image5 from "../assets/440f4f831ed9ca0d112a86f5316f755a88ec0ef3.png"
import image6 from "../assets/9e7e66bdd1575db81464f4c9c52602aaf6fb761b.png"
import image7 from "../assets/aa28d52e51d5d8b52d95ddd1aa36c2c452718ed9.png"
import image8 from "../assets/9eaea3d90402437eed0e23da7df18f2cbb0c9760.png"
import image9 from "../assets/850d2c7a92fbd581ffced83fbdba20c534bc7993.png"
import image10 from "../assets/b2776c044f455653713a590883ef545452ff7ba9.png"
import image11 from "../assets/f4a11ed8331e6cc4db167b927c10a90af74f93ca.png"
import image12 from "../assets/e78f1ed2495b403c3ef27d9a207b97ea2fa7eb09.png"

export default function Crud() {
    let [Card, setCard] = useState([
        {
            id: "1",
            avatar: image,
            name: "High-Back Bench",
            price: "9,99"
        },
        {
            id: "2",
            avatar: image2,
            name: "Albany Table",
            price: "79,99"
        },
        {
            id: "3",
            avatar: image3,
            name: "Accent Chair",
            price: "25,99"
        },
        {
            id: "4",
            avatar: image4,
            name: "Wooden Table",
            price: "45,99"
        },
        {
            id: "5",
            avatar: image5,
            name: "Dining Table",
            price: "6,99"
        },
        {
            id: "6",
            avatar: image6,
            name: "Sofa Set",
            price: "69,99"
        },
        {
            id: "7",
            avatar: image7,
            name: "Modern Bookshelf",
            price: "8,99"
        },
        {
            id: "8",
            avatar: image8,
            name: "Emperor Bed",
            price: "21,99"
        },
        {
            id: "9",
            avatar: image9,
            name: "Utopia Sofa",
            price: "39,95"
        },
        {
            id: "10",
            avatar: image10,
            name: "Entertainment Center",
            price: "29,98"
        },
        {
            id: "11",
            avatar: image11,
            name: "Albany Sectional",
            price: "10,99"
        },
        {
            id: "12",
            avatar: image12,
            name: "Leather Sofa",
            price: "9,99"
        }
    ])

    const [open, SetOpen] = useState(false);
    const [editId, setEditId] = useState(null);

    let [img, setimg] = useState("");
    let [name, setname] = useState("");
    let [price, setprice] = useState("")

    let deletCard = (id) => {
        setCard(Card.filter((el) => el.id != id))
    }

    let handleEdit = (user) => {
        setEditId(user.id);
        setimg(user.avatar);
        setname(user.name);
        setprice(user.price);
        SetOpen(true);
    }

    let SaveCard = () => {
        if (!name || !price) return alert("Пур кунед!");
        
        if (editId) {
           
            setCard(Card.map((el) => el.id == editId ? { ...el, avatar: img, name: name, price: price } : el))
        } else {
         
            let card = {
                id: Date.now(),
                avatar: img || image,
                name: name,
                price: price
            }
            setCard([...Card, card]);
        }
        closeModal();
    }

    let closeModal = () => {
        setimg("");
        setname("");
        setprice("");
        setEditId(null);
        SetOpen(false);
    }

    return (
        <div className="p-8">
            <button onClick={() => SetOpen(true)} className='px-6 py-2 bg-emerald-500 cursor-pointer text-white rounded-lg hover:bg-emerald-600 transition-all'>
                + Add new Card
            </button>

          
            <dialog open={open} className="w-80 rounded-[25px] border border-gray-300 p-6 shadow-2xl fixed inset-0 z-50 bg-white m-auto">
                <div className='flex flex-col gap-y-5'>
                    <h2 className="text-center font-bold text-xl">{editId ? "Edit Item" : "New Item"}</h2>
                    <input value={img} onChange={(e) => setimg(e.target.value)} className='p-2 border border-gray-400 rounded-md outline-emerald-500' type="text" placeholder='Image URL' />
                    <input value={name} onChange={(e) => setname(e.target.value)} className='p-2 border border-gray-400 rounded-md outline-emerald-500' type="text" placeholder='Name' />
                    <input value={price} onChange={(e) => setprice(e.target.value)} className='p-2 border border-gray-400 rounded-md outline-emerald-500' type="text" placeholder='Price' />
                    
                    <div className='flex items-center justify-center gap-4 mt-2'>
                        <button onClick={SaveCard} className='flex-1 h-10 rounded-md cursor-pointer text-white bg-green-700 hover:bg-green-800'>
                            {editId ? "Update" : "Save"}
                        </button>
                        <button className='flex-1 h-10 rounded-md cursor-pointer text-white bg-red-700 hover:bg-red-800' onClick={closeModal}>
                            Cancel
                        </button>
                    </div>
                </div>
            </dialog>

       
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8  mt-10'>
       {Card.map((user) => (
    <div 
        key={user.id} 
        className='w-full border border-gray-200 p-4 rounded-2xl shadow-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 bg-white'
    >
        <img src={user.avatar} alt={user.name} className="w-full h-48 object-cover rounded-xl" />
        <h1 className='text-lg font-semibold text-gray-500 mt-4 text-center'>{user.name}</h1>
        <h1 className='text-xl font-bold text-gray-900 mt-2 text-center'>${user.price}</h1>
        
        <div className='flex items-center justify-center gap-6 mt-4 pt-4 border-t border-gray-100'>
            <Trash2 
                onClick={() => deletCard(user.id)} 
                className='cursor-pointer text-red-500 hover:scale-110 transition-transform' 
                size={24} 
            />
            <Edit 
                onClick={() => handleEdit(user)} 
                className='cursor-pointer text-blue-500 hover:scale-110 transition-transform' 
                size={24} 
            />
        </div>
    </div>
))}
            </div>
        </div>
    )
}