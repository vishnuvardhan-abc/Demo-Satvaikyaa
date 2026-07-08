import { useEffect, useState } from 'react';
import { api } from '../../lib/api';

interface Product {
  id:string;
  name:string;
  category:string;
  categoryId:string;
  price:number;
  stockQuantity:number;
}

interface Category{
  id:string;
  name:string;
}

export default function AdminProducts(){
  const [products,setProducts]=useState<Product[]>([]);
  const [categories,setCategories]=useState<Category[]>([]);
  const [form,setForm]=useState<any>({name:'',categoryId:'',price:0,stockQuantity:0});
  const [editing,setEditing]=useState<string|null>(null);

  async function load(){
    setProducts(await api.get('/api/products'));
    setCategories(await api.get('/api/categories'));
  }

  useEffect(()=>{load();},[]);

  async function save(){
    if(editing){
      await api.put('/api/products/'+editing,form);
    }else{
      await api.post('/api/products',form);
    }
    setForm({name:'',categoryId:'',price:0,stockQuantity:0});
    setEditing(null);
    load();
  }

  async function remove(id:string){
    if(!confirm('Delete product?')) return;
    await api.delete('/api/products/'+id);
    load();
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="grid grid-cols-4 gap-3 mb-6">
        <input className="border p-2" placeholder="Name" value={form.name}
          onChange={e=>setForm({...form,name:e.target.value})}/>
        <select className="border p-2" value={form.categoryId}
          onChange={e=>setForm({...form,categoryId:e.target.value})}>
          <option value="">Category</option>
          {categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input className="border p-2" type="number" placeholder="Price" value={form.price}
          onChange={e=>setForm({...form,price:Number(e.target.value)})}/>
        <input className="border p-2" type="number" placeholder="Stock" value={form.stockQuantity}
          onChange={e=>setForm({...form,stockQuantity:Number(e.target.value)})}/>
      </div>

      <button onClick={save} className="bg-black text-white px-5 py-2 rounded mb-6">
        {editing?'Update Product':'Add Product'}
      </button>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map(p=>(
            <tr key={p.id} className="border-t">
              <td className="p-2">{p.name}</td>
              <td>{p.category}</td>
              <td>₹{p.price}</td>
              <td>{p.stockQuantity}</td>
              <td>
                <button className="mr-2 text-blue-600" onClick={()=>{
                  setEditing(p.id);
                  setForm({name:p.name,categoryId:p.categoryId,price:p.price,stockQuantity:p.stockQuantity});
                }}>Edit</button>
                <button className="text-red-600" onClick={()=>remove(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
