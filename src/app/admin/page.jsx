"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, Lock, Plus, Edit2, Trash2, LogOut, 
  Upload, Save, Video, GripVertical, PackageOpen, Star
} from "lucide-react";
import { 
  collection, addDoc, getDocs, doc, setDoc, deleteDoc, getDoc 
} from "firebase/firestore";
import { 
  signInWithEmailAndPassword, signOut, onAuthStateChanged 
} from "firebase/auth";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { db, auth, storage, DELIVERY_PAGE_SETTINGS_ID } from "@/lib/firebase";
import { listingImageUrls } from "@/lib/data";
import { LISTING_CATEGORIES, listingCategory } from "@/lib/listingCategory";
import { getYoutubeEmbedUrl, getYoutubeVideoId } from "@/lib/youtube";

function coerceImageList(raw) {
  if (raw == null) return [];
  if (Array.isArray(raw)) return raw.map(s => (s == null ? '' : String(s).trim())).filter(s => s.length > 0);
  if (typeof raw === 'string') return [raw.trim()];
  return [];
}

const AdminLogin = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (!auth) throw new Error("Firebase Auth is not connected.");
      await signInWithEmailAndPassword(auth, email, password);
      onLoginSuccess?.();
    } catch (err) {
      setError(err.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen surface-dark flex flex-col items-center justify-center px-4 animate-in fade-in duration-300 pb-12">
      <Link href="/" className="mb-8 inline-flex items-center gap-2 text-subtle hover:text-accent text-sm font-bold transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to website
      </Link>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 surface-dark border border-edge rounded flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-2xl font-extrabold text-ink">Admin Access</h1>
          <p className="text-subtle text-sm mt-1">Southern Container Solutions</p>
        </div>

        <form onSubmit={handleLogin} className="surface-dark border border-edge rounded p-8 space-y-5">
          <div>
            <label className="block text-xs font-bold text-subtle uppercase tracking-wider mb-2">Email</label>
            <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full surface-dark border border-edge rounded p-4 text-ink outline-none focus:border-accent transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-bold text-subtle uppercase tracking-wider mb-2">Password</label>
            <div className="relative">
              <input required type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} className="w-full surface-dark border border-edge rounded p-4 text-ink outline-none focus:border-accent transition-colors pr-12" />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-subtle hover:text-ink transition-colors text-xs font-bold">
                {showPass ? 'HIDE' : 'SHOW'}
              </button>
            </div>
          </div>
          {error && <div className="bg-red-950/50 border border-red-800 text-red-400 text-sm font-medium px-4 py-3 rounded">{error}</div>}
          <button disabled={loading || !auth} className="btn-primary w-full disabled:opacity-60 py-4 transition-colors">
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

const nowMs = () => Date.now();

const AdminDeliveryVideo = ({ initialUrl = '', onSaved }) => {
  const [youtubeUrl, setYoutubeUrl] = useState(initialUrl);
  const [syncedInitialUrl, setSyncedInitialUrl] = useState(initialUrl);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState('');

  if (initialUrl !== syncedInitialUrl) {
    setSyncedInitialUrl(initialUrl);
    setYoutubeUrl(initialUrl);
  }

  const embedPreview = getYoutubeEmbedUrl(youtubeUrl);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!db) {
      setSaveError('Firebase is not connected.');
      return;
    }
    setSaving(true);
    setSaved(false);
    setSaveError('');
    try {
      const trimmed = youtubeUrl.trim();
      const youtubeVideoId = getYoutubeVideoId(trimmed);
      await setDoc(
        doc(db, 'scs_inventory', DELIVERY_PAGE_SETTINGS_ID),
        {
          _type: 'page_settings',
          page: 'delivery',
          youtubeUrl: youtubeVideoId ? trimmed : '',
          youtubeVideoId: youtubeVideoId || '',
          updatedAt: Date.now(),
        },
        { merge: true }
      );
      setYoutubeUrl(youtubeVideoId ? trimmed : '');
      setSaved(true);
      onSaved?.();
    } catch (err) {
      console.error('Delivery video save error:', err);
      setSaveError(err.message || 'Could not save. Check that you are signed in and try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-4">
      <div>
        <label className="block text-xs font-bold text-subtle uppercase tracking-wider mb-2">YouTube video URL</label>
        <p className="text-xs text-subtle mb-3">Paste a YouTube link to show a delivery walkthrough on the Delivery page. Leave blank to hide the video section.</p>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="https://www.youtube.com/watch?v=..."
            className="flex-1 surface-dark border border-edge rounded p-3 text-ink outline-none focus:border-accent transition-colors"
            value={youtubeUrl}
            onChange={(e) => {
              setYoutubeUrl(e.target.value);
              setSaved(false);
              setSaveError('');
            }}
          />
          {youtubeUrl && (
            <button
              type="button"
              onClick={() => {
                setYoutubeUrl('');
                setSaved(false);
              }}
              className="bg-charcoal hover:bg-charcoal text-ink font-bold px-4 rounded transition-colors shrink-0"
            >
              Clear
            </button>
          )}
        </div>
      </div>
      {youtubeUrl && !embedPreview && (
        <p className="text-xs text-accent font-medium">Could not parse that URL. Use a standard YouTube watch or youtu.be link.</p>
      )}
      {embedPreview && (
        <div className="aspect-video max-w-lg rounded overflow-hidden border border-edge surface-dark">
          <iframe
            src={embedPreview}
            title="Delivery page video preview"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      )}
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving || Boolean(youtubeUrl.trim() && !embedPreview)}
          className="btn-primary flex items-center gap-2 disabled:opacity-60 px-5 py-2.5 text-sm transition-colors"
        >
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Delivery Video'}
        </button>
        {saved && <span className="text-xs font-bold text-green-400">Saved to delivery page</span>}
        {saveError && <span className="text-xs font-bold text-red-400">{saveError}</span>}
      </div>
    </form>
  );
};

const AdminItemForm = ({ item, onSave, onCancel }) => {
  const isNew = !item?.id;
  const fileInputRef = useRef(null);

  const initialImages = () => {
    const fromImages = coerceImageList(item?.images);
    if (fromImages.length) return fromImages;
    return coerceImageList(item?.image);
  };

  const [form, setForm] = useState({
    title: item?.title || '',
    price: item?.price || '',
    description: item?.description || '',
    features: Array.isArray(item?.features) ? item.features.join('\n') : '',
    availability: item?.availability || 'In Stock - Ready to Ship',
    category: listingCategory(item),
    images: initialImages(),
    order: item?.order ?? 99,
    youtubeUrl: item?.youtubeUrl || item?.videoUrl || '',
    featured: Boolean(item?.featured),
  });

  const [uploadProgress, setUploadProgress] = useState(null);
  const [saving, setSaving] = useState(false);
  const [dragIndex, setDragIndex] = useState(null);

  const moveImage = (from, to) => {
    if (from === to || from < 0 || to < 0 || from >= form.images.length || to >= form.images.length) return;
    setForm((f) => {
      const images = [...f.images];
      const [moved] = images.splice(from, 1);
      images.splice(to, 0, moved);
      return { ...f, images };
    });
  };

  const moveImageByOffset = (index, offset) => moveImage(index, index + offset);

  const uploadToStorage = (file) => new Promise((resolve, reject) => {
    const safeName = file.name.replace(/[^\w.-]/g, '_');
    const storageRef = ref(storage, `scs_inventory/${Date.now()}_${safeName}`);
    const uploadTask = uploadBytesResumable(storageRef, file);
    uploadTask.on('state_changed', 
      (snapshot) => setUploadProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)),
      reject,
      async () => resolve(await getDownloadURL(uploadTask.snapshot.ref))
    );
  });

  const handlePhotosUpload = async (e) => {
    const files = [...(e.target.files || [])].filter((f) => f.type.startsWith('image/'));
    e.target.value = '';
    if (!files.length || !storage) return;
    for (const file of files) {
      try {
        const url = await uploadToStorage(file);
        setForm(f => ({ ...f, images: [...f.images, url] }));
      } catch (err) {
        console.error("Upload failed", err);
      }
    }
    setUploadProgress(null);
  };

  const removeImageAt = (index) => setForm(f => ({ ...f, images: f.images.filter((_, i) => i !== index) }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const priceNum = parseInt(form.price, 10) || 0;
    const imgs = form.images.filter(Boolean);
    const youtubeUrl = form.youtubeUrl.trim();
    const youtubeVideoId = getYoutubeVideoId(youtubeUrl);
    
    const itemData = {
      ...(item || {}),
      title: form.title.trim(),
      price: priceNum,
      priceStr: '$' + priceNum.toLocaleString(),
      description: form.description.trim(),
      features: form.features.split('\n').map(x => x.trim()).filter(Boolean),
      availability: form.availability.trim(),
      category: form.category,
      images: imgs,
      image: imgs[0] || '',
      order: parseInt(form.order, 10) || 0,
      youtubeUrl: youtubeVideoId ? youtubeUrl : '',
      youtubeVideoId: youtubeVideoId || '',
      featured: Boolean(form.featured),
      updatedAt: Date.now(),
    };

    try {
      if (isNew) {
        const docRef = await addDoc(collection(db, 'scs_inventory'), itemData);
        await setDoc(docRef, { ...itemData, id: docRef.id }, { merge: true });
      } else {
        await setDoc(doc(db, 'scs_inventory', item.id), { ...itemData, id: item.id }, { merge: true });
      }
      onSave();
    } catch (err) {
      console.error('Save error:', err);
    } finally {
      setSaving(false);
    }
  };

  const inputCls = "w-full surface-dark border border-edge rounded p-3 text-ink outline-none focus:border-accent transition-colors text-sm";
  const labelCls = "block text-xs font-bold text-subtle uppercase tracking-wider mb-2";
  const youtubeEmbedPreview = getYoutubeEmbedUrl(form.youtubeUrl);

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className={labelCls}>Title</label>
          <input required type="text" className={inputCls} value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} />
        </div>
        <div>
          <label className={labelCls}>Price (numbers only)</label>
          <input required type="number" className={inputCls} value={form.price} onChange={e => setForm(f => ({...f, price: e.target.value}))} />
        </div>
        <div>
          <label className={labelCls}>Display Order</label>
          <input type="number" className={inputCls} value={form.order} onChange={e => setForm(f => ({...f, order: e.target.value}))} />
          <p className="text-xs text-subtle mt-1">Lower numbers appear first on the shop page. You can also drag listings on the admin dashboard.</p>
        </div>
        <div className="flex items-end">
          <label className="flex items-center gap-3 cursor-pointer surface-dark border border-edge rounded p-3 w-full">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
              className="w-4 h-4 rounded border-edge text-accent focus:ring-accent"
            />
            <span className="text-sm font-bold text-ink">Feature on homepage</span>
          </label>
        </div>
        <div>
          <label htmlFor="listing-category" className={labelCls}>Category</label>
          <select
            id="listing-category"
            className={inputCls}
            value={form.category}
            onChange={e => setForm(f => ({...f, category: e.target.value}))}
          >
            {LISTING_CATEGORIES.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          <p className="text-xs text-subtle mt-1">Shown as the label on the shop page card.</p>
        </div>
        <div className="md:col-span-2">
          <label className={labelCls}>Availability Status</label>
          <input type="text" className={inputCls} value={form.availability} onChange={e => setForm(f => ({...f, availability: e.target.value}))} />
        </div>
        <div className="md:col-span-2">
          <label className={labelCls}>Description</label>
          <textarea required rows="3" className={inputCls} value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))} />
        </div>
        <div className="md:col-span-2">
          <label className={labelCls}>Features (one per line)</label>
          <textarea rows="6" className={inputCls + " font-mono"} value={form.features} onChange={e => setForm(f => ({...f, features: e.target.value}))} />
        </div>

        <div className="md:col-span-2 surface-dark border border-edge rounded p-5 space-y-6">
          <div>
            <label className={labelCls}>Listing photos</label>
            <p className="text-xs text-subtle mt-1">Drag photos to reorder. The first photo is the shop catalog cover.</p>
          </div>
          {form.images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              {form.images.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  draggable
                  onDragStart={() => setDragIndex(idx)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragIndex !== null && dragIndex !== idx) moveImage(dragIndex, idx);
                    setDragIndex(null);
                  }}
                  onDragEnd={() => setDragIndex(null)}
                  className={`relative group rounded overflow-hidden border aspect-square surface-dark cursor-grab active:cursor-grabbing transition-all ${
                    dragIndex === idx ? 'border-accent opacity-60 scale-95' : 'border-edge'
                  } ${dragIndex !== null && dragIndex !== idx ? 'hover:border-accent/50' : ''}`}
                >
                  <img src={src} alt={`Listing photo ${idx + 1}`} className="w-full h-full object-cover pointer-events-none" draggable={false} />
                  {idx === 0 && (
                    <span className="absolute top-2 left-2 text-[10px] font-extrabold uppercase tracking-wider bg-rust text-ink px-2 py-0.5 rounded">
                      Cover
                    </span>
                  )}
                  <div className="absolute top-2 right-2 bg-charcoal/80 rounded p-1 text-subtle">
                    <GripVertical className="w-4 h-4" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-charcoal/70 p-2 flex items-center justify-between gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <div className="flex gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveImageByOffset(idx, -1)}
                        className="text-[10px] font-bold bg-charcoal hover:bg-charcoal disabled:opacity-40 text-ink px-2 py-1 rounded"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        disabled={idx === form.images.length - 1}
                        onClick={() => moveImageByOffset(idx, 1)}
                        className="text-[10px] font-bold bg-charcoal hover:bg-charcoal disabled:opacity-40 text-ink px-2 py-1 rounded"
                      >
                        →
                      </button>
                    </div>
                    <button type="button" onClick={() => removeImageAt(idx)} className="text-[10px] font-bold bg-red-600 hover:bg-red-500 text-ink px-2 py-1 rounded">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-3">
            <button type="button" onClick={() => fileInputRef.current?.click()} className="btn-secondary flex items-center gap-2 text-sm px-4 py-3">
              <Upload className="w-4 h-4" /> {uploadProgress !== null ? `Uploading ${uploadProgress}%` : 'Add photos'}
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={handlePhotosUpload} />
          </div>
        </div>

        <div className="md:col-span-2 surface-dark border border-edge rounded p-5 space-y-4">
          <div>
            <label className={labelCls}>YouTube video (optional)</label>
            <p className="text-xs text-subtle mt-1">Paste a YouTube link to embed a walkthrough on the product page.</p>
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Video className="w-4 h-4 text-subtle absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                className={inputCls + " pl-10"}
                value={form.youtubeUrl}
                onChange={(e) => setForm((f) => ({ ...f, youtubeUrl: e.target.value }))}
              />
            </div>
            {form.youtubeUrl && (
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, youtubeUrl: '' }))}
                className="btn-secondary shrink-0 text-sm px-4 py-3"
              >
                Clear
              </button>
            )}
          </div>
          {form.youtubeUrl && !youtubeEmbedPreview && (
            <p className="text-xs text-accent font-medium">Could not parse that URL. Use a standard YouTube watch or youtu.be link.</p>
          )}
          {youtubeEmbedPreview && (
            <div className="aspect-video rounded overflow-hidden border border-edge surface-dark">
              <iframe
                src={youtubeEmbedPreview}
                title="YouTube preview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 disabled:opacity-60 px-6 py-3 transition-colors">
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary px-6 py-3 transition-colors">Cancel</button>
      </div>
    </form>
  );
};

export default function AdminPage() {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [authChecked, setAuthChecked] = useState(!auth);
  const [inventory, setInventory] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [showNewForm, setShowNewForm] = useState(false);
  const [listDragIndex, setListDragIndex] = useState(null);
  const [orderSaving, setOrderSaving] = useState(false);
  const [deliveryYoutubeUrl, setDeliveryYoutubeUrl] = useState('');

  const fetchInventory = async () => {
    if (!db) return;
    const snapshot = await getDocs(collection(db, 'scs_inventory'));
    const items = snapshot.docs
      .map(d => ({ id: d.id, ...d.data() }))
      .filter((item) => !item.id.startsWith('_'))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    setInventory(items);
  };

  const fetchDeliverySettings = async () => {
    if (!db) return;
    try {
      const snap = await getDoc(doc(db, 'scs_inventory', DELIVERY_PAGE_SETTINGS_ID));
      if (snap.exists()) {
        setDeliveryYoutubeUrl(snap.data().youtubeUrl || '');
        return;
      }
      const legacySnap = await getDoc(doc(db, 'scs_settings', 'delivery'));
      if (legacySnap.exists()) {
        setDeliveryYoutubeUrl(legacySnap.data().youtubeUrl || '');
      } else {
        setDeliveryYoutubeUrl('');
      }
    } catch (err) {
      console.error('Delivery settings fetch error:', err);
    }
  };

  const persistInventoryOrder = async (items) => {
    setOrderSaving(true);
    try {
      await Promise.all(
        items.map((item, index) =>
          setDoc(doc(db, 'scs_inventory', item.id), { order: index, id: item.id }, { merge: true })
        )
      );
      setInventory(items.map((item, index) => ({ ...item, order: index })));
    } catch (err) {
      console.error('Order save error:', err);
    } finally {
      setOrderSaving(false);
    }
  };

  const moveListing = (from, to) => {
    if (from === to || from < 0 || to < 0 || from >= inventory.length || to >= inventory.length) return;
    const next = [...inventory];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    return next;
  };

  const handleListingDrop = async (toIndex) => {
    if (listDragIndex === null || listDragIndex === toIndex) {
      setListDragIndex(null);
      return;
    }
    const reordered = moveListing(listDragIndex, toIndex);
    setListDragIndex(null);
    if (reordered) await persistInventoryOrder(reordered);
  };

  const toggleFeatured = async (item) => {
    const nextFeatured = !item.featured;
    try {
      await setDoc(
        doc(db, 'scs_inventory', item.id),
        { featured: nextFeatured, id: item.id, updatedAt: nowMs() },
        { merge: true }
      );
      setInventory((prev) =>
        prev.map((row) => (row.id === item.id ? { ...row, featured: nextFeatured } : row))
      );
    } catch (err) {
      console.error('Featured toggle error:', err);
    }
  };

  useEffect(() => {
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, (user) => {
      setIsAdmin(!!user && !user.isAnonymous);
      setAuthChecked(true);
      if (user && !user.isAnonymous) {
        fetchInventory();
        fetchDeliverySettings();
      }
    });
    return unsub;
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this listing permanently?')) return;
    await deleteDoc(doc(db, 'scs_inventory', id));
    fetchInventory();
  };

  if (!authChecked) return <div className="min-h-screen surface-dark"></div>;
  if (!isAdmin) return <AdminLogin onLoginSuccess={() => setIsAdmin(true)} />;

  return (
    <div className="min-h-screen surface-dark text-ink animate-in fade-in duration-300">
      <div className="surface-dark border-b border-edge px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-rust rounded flex items-center justify-center"><PackageOpen className="w-5 h-5 text-ink" /></div>
          <div><div className="font-extrabold text-sm">Admin Dashboard</div><div className="text-subtle text-xs">Southern Container Solutions</div></div>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1.5 text-accent hover:text-accent text-xs font-bold border border-accent/40 rounded px-3 py-1.5">View website</Link>
          <button onClick={() => { signOut(auth); router.push('/'); }} className="flex items-center gap-1.5 bg-charcoal hover:bg-red-900 px-3 py-1.5 rounded text-xs font-bold transition-colors"><LogOut className="w-3.5 h-3.5" /> Sign Out</button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        {showNewForm ? (
          <div className="surface-dark border border-edge rounded p-8 mb-8">
            <h2 className="text-xl font-extrabold text-ink mb-6 border-b border-edge pb-4">Add New Listing</h2>
            <AdminItemForm item={null} onSave={() => { setShowNewForm(false); fetchInventory(); }} onCancel={() => setShowNewForm(false)} />
          </div>
        ) : editingItem ? (
          <div className="surface-dark border border-accent/30 rounded p-8 mb-8">
            <h2 className="text-xl font-extrabold text-ink mb-6 border-b border-edge pb-4">Editing: {editingItem.title}</h2>
            <AdminItemForm item={editingItem} onSave={() => { setEditingItem(null); fetchInventory(); }} onCancel={() => setEditingItem(null)} />
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h1 className="text-2xl font-extrabold">Inventory Listings</h1>
                <p className="text-subtle text-sm mt-1">Drag to reorder the shop page. Star up to two listings for the homepage featured section.</p>
              </div>
              <button onClick={() => setShowNewForm(true)} className="btn-primary flex items-center gap-2 px-5 py-2.5 text-sm shrink-0"><Plus className="w-4 h-4" /> Add Listing</button>
            </div>
            {orderSaving && (
              <div className="mb-4 text-xs font-bold text-accent">Saving shop order...</div>
            )}
            <div className="space-y-3">
              {inventory.map((item, idx) => (
                <div
                  key={item.id}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleListingDrop(idx);
                  }}
                  className={`surface-dark border rounded flex overflow-hidden p-4 transition-all ${
                    listDragIndex === idx ? 'border-accent opacity-60 scale-[0.99]' : 'border-edge'
                  } ${listDragIndex !== null && listDragIndex !== idx ? 'hover:border-accent/40' : ''}`}
                >
                  <div
                    draggable
                    onDragStart={() => setListDragIndex(idx)}
                    onDragEnd={() => setListDragIndex(null)}
                    className="flex items-center pr-3 text-subtle cursor-grab active:cursor-grabbing"
                  >
                    <GripVertical className="w-5 h-5" />
                  </div>
                  <div className="w-32 h-24 bg-charcoal rounded shrink-0 overflow-hidden">
                    {listingImageUrls(item)[0] && (
                      <img
                        src={listingImageUrls(item)[0]}
                        alt={item.title ? `${item.title} listing photo` : "Inventory listing photo"}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 ml-4 flex justify-between gap-4 min-w-0">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-extrabold text-lg truncate">{item.title}</h3>
                        {item.featured && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-accent/20 text-accent border border-accent/30 px-2 py-0.5 rounded">
                            <Star className="w-3 h-3 fill-current" /> Homepage
                          </span>
                        )}
                      </div>
                      <div className="text-accent font-extrabold">{item.priceStr}</div>
                      <div className="text-xs text-subtle mt-1">{item.availability}</div>
                      <div className="text-xs text-subtle mt-1">Shop position: {idx + 1}</div>
                    </div>
                    <div className="flex flex-col gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleFeatured(item)}
                        className={`flex items-center justify-center gap-1 text-xs font-bold px-3 py-1.5 rounded transition-colors ${
                          item.featured
                            ? 'bg-rust text-ink hover:bg-rust-hover'
                            : 'bg-charcoal hover:bg-charcoal text-subtle'
                        }`}
                        title="Toggle homepage featured"
                      >
                        <Star className={`w-3.5 h-3.5 ${item.featured ? 'fill-current' : ''}`} />
                        {item.featured ? 'Featured' : 'Feature'}
                      </button>
                      <button onClick={() => setEditingItem(item)} className="bg-charcoal hover:bg-rust text-xs font-bold px-3 py-1.5 rounded transition-colors">Edit</button>
                      <button onClick={() => handleDelete(item.id)} className="bg-charcoal hover:bg-red-700 text-xs font-bold px-3 py-1.5 rounded transition-colors">Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 surface-dark border border-edge rounded p-8">
              <div className="flex items-center gap-3 mb-6 border-b border-edge pb-4">
                <Video className="w-6 h-6 text-accent" />
                <div>
                  <h2 className="text-xl font-extrabold text-ink">Delivery Page Video</h2>
                  <p className="text-subtle text-sm mt-0.5">Embed a YouTube walkthrough on the public Delivery page.</p>
                </div>
              </div>
              <AdminDeliveryVideo
                initialUrl={deliveryYoutubeUrl}
                onSaved={() => fetchDeliverySettings()}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
