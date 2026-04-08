import { useState, useEffect } from 'react';
import { PlusCircle, Edit3, Trash2, ZapOff, Zap, X, Check, Image as ImageIcon } from 'lucide-react';
import { getFoodEmoji } from '../utils';

const categoryColors = {
  Snacks: { bg: 'rgba(255,165,2,0.1)', color: '#e67e22' },
  Drinks: { bg: 'rgba(116,185,255,0.1)', color: '#0984e3' },
  Meals:  { bg: 'rgba(46,213,115,0.1)', color: '#1abc76' },
};

const AdminMenuManager = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', price: '', category: 'Snacks' });
  const [formImage, setFormImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchFoods(); }, []);

  const fetchFoods = async () => {
    try {
      const res = await fetch('http://localhost:5001/api/food');
      const data = await res.json();
      setFoods(data);
    } catch {}
    finally { setLoading(false); }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const fd = new FormData();
    fd.append('name', formData.name);
    fd.append('price', formData.price);
    fd.append('category', formData.category);
    fd.append('available', 'true');
    if (formImage) fd.append('image', formImage);
    try {
      await fetch('http://localhost:5001/api/food', { method: 'POST', body: fd });
      setFormData({ name: '', price: '', category: 'Snacks' });
      setFormImage(null);
      setShowForm(false);
      fetchFoods();
    } catch { alert('Error adding item'); }
    finally { setSubmitting(false); }
  };

  const handleEdit = (food) => {
    setEditingId(food._id);
    setEditData({ name: food.name, price: food.price, category: food.category });
  };

  const handleSaveEdit = async (id) => {
    const fd = new FormData();
    fd.append('name', editData.name);
    fd.append('price', editData.price);
    fd.append('category', editData.category);
    fd.append('available', String(foods.find(f => f._id === id)?.available ?? true));
    try {
      await fetch(`http://localhost:5001/api/food/${id}`, { method: 'PUT', body: fd });
      setEditingId(null);
      fetchFoods();
    } catch { alert('Error saving changes'); }
  };

  const handleToggleStock = async (food) => {
    const fd = new FormData();
    fd.append('name', food.name);
    fd.append('price', food.price);
    fd.append('category', food.category);
    fd.append('available', String(!food.available));
    try {
      await fetch(`http://localhost:5001/api/food/${food._id}`, { method: 'PUT', body: fd });
      fetchFoods();
    } catch {}
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this food item permanently?')) return;
    try {
      await fetch(`http://localhost:5001/api/food/${id}`, { method: 'DELETE' });
      fetchFoods();
    } catch {}
  };

  return (
    <div>
      {/* Header + Add Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>Menu Items ({foods.length})</h3>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? <><X size={15} /> Cancel</> : <><PlusCircle size={15} /> Add Item</>}
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="card animate-fade-in" style={{ marginBottom: '1.25rem', border: '2px solid var(--clr-secondary)' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--clr-secondary)' }}>➕ Add New Menu Item</h3>
          <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Food Name</label>
              <input type="text" className="input-field" placeholder="e.g. Masala Dosa" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Price (₹)</label>
              <input type="number" className="input-field" placeholder="0" min="1" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="input-field" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                <option value="Snacks">🥟 Snacks</option>
                <option value="Drinks">☕ Drinks</option>
                <option value="Meals">🍱 Meals</option>
              </select>
            </div>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Food Image (optional)</label>
              <label style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.7rem 1rem',
                border: '1.5px dashed var(--clr-border)',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                background: 'var(--clr-bg-light)',
                color: 'var(--clr-text-muted)',
                fontSize: '0.88rem'
              }}>
                <ImageIcon size={18} />
                {formImage ? formImage.name : 'Click to upload image (JPG, PNG)'}
                <input type="file" style={{ display: 'none' }} accept="image/*" onChange={e => setFormImage(e.target.files[0])} />
              </label>
            </div>
            <button type="submit" className="btn btn-secondary btn-full" style={{ gridColumn: 'span 2' }} disabled={submitting}>
              {submitting ? 'Adding...' : <><PlusCircle size={18} /> Add to Menu</>}
            </button>
          </form>
        </div>
      )}

      {/* Food List */}
      {loading ? (
        <div className="text-center" style={{ padding: '2rem', color: 'var(--clr-text-muted)' }}>Loading menu...</div>
      ) : foods.length === 0 ? (
        <div className="card text-center" style={{ padding: '3rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🍽️</div>
          <p>No menu items yet. Click "Add Item" to get started!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {foods.map(food => {
            const isEditing = editingId === food._id;
            const cat = categoryColors[food.category] || categoryColors.Snacks;
            const emoji = getFoodEmoji(food.name, food.image);

            return (
              <div key={food._id} style={{
                background: 'var(--clr-bg-card)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.85rem 1rem',
                border: `1px solid ${isEditing ? 'var(--clr-primary)' : 'var(--clr-border)'}`,
                opacity: food.available ? 1 : 0.65,
                transition: 'all 0.2s ease',
                boxShadow: isEditing ? '0 0 0 3px rgba(255,71,87,0.1)' : 'none'
              }}>
                {isEditing ? (
                  <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <input
                      className="input-field" style={{ flex: 2, minWidth: '120px', padding: '0.5rem 0.75rem', fontSize: '0.88rem' }}
                      value={editData.name}
                      onChange={e => setEditData({ ...editData, name: e.target.value })}
                      placeholder="Name"
                    />
                    <input
                      className="input-field" style={{ width: '90px', padding: '0.5rem', fontSize: '0.88rem' }}
                      type="number" value={editData.price}
                      onChange={e => setEditData({ ...editData, price: e.target.value })}
                    />
                    <select
                      className="input-field" style={{ width: '110px', padding: '0.5rem', fontSize: '0.88rem' }}
                      value={editData.category}
                      onChange={e => setEditData({ ...editData, category: e.target.value })}
                    >
                      <option value="Snacks">Snacks</option>
                      <option value="Drinks">Drinks</option>
                      <option value="Meals">Meals</option>
                    </select>
                    <button className="btn btn-secondary btn-icon btn-sm" onClick={() => handleSaveEdit(food._id)} title="Save">
                      <Check size={15} />
                    </button>
                    <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setEditingId(null)} title="Cancel">
                      <X size={15} />
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    {/* Emoji */}
                    <div style={{
                      width: '40px', height: '40px', borderRadius: 'var(--radius-sm)',
                      background: cat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.4rem', flexShrink: 0
                    }}>
                      {emoji}
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.93rem', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {food.name}
                        <span style={{
                          fontSize: '0.72rem', padding: '0.1rem 0.5rem',
                          background: cat.bg, color: cat.color,
                          borderRadius: 'var(--radius-full)', fontWeight: 700
                        }}>{food.category}</span>
                        {!food.available && (
                          <span style={{ fontSize: '0.72rem', padding: '0.1rem 0.5rem', background: 'rgba(255,71,87,0.1)', color: 'var(--clr-primary)', borderRadius: 'var(--radius-full)', fontWeight: 700 }}>
                            OUT OF STOCK
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--clr-primary)', marginTop: '0.1rem' }}>₹{food.price}</div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        className="btn btn-icon btn-sm btn-ghost"
                        title={food.available ? 'Mark Out of Stock' : 'Mark Available'}
                        onClick={() => handleToggleStock(food)}
                        style={{ color: food.available ? 'var(--clr-text-muted)' : 'var(--clr-secondary)' }}
                      >
                        {food.available ? <ZapOff size={15} /> : <Zap size={15} />}
                      </button>
                      <button className="btn btn-icon btn-sm btn-ghost" title="Edit" onClick={() => handleEdit(food)}>
                        <Edit3 size={15} style={{ color: 'var(--clr-primary)' }} />
                      </button>
                      <button className="btn btn-icon btn-sm btn-danger" title="Delete" onClick={() => handleDelete(food._id)}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminMenuManager;
