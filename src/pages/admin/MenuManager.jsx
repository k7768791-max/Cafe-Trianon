import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUp, ArrowUpDown, ImagePlus, LayoutGrid, Loader2, Pencil, Plus, Search, Sparkles, Star, Table2, Trash2 } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import Modal from '../../components/Modal';
import SmartImage from '../../components/SmartImage';
import { useMenu } from '../../context/MenuContext';
import { CATEGORIES, categoryLabel, SEED_MENU } from '../../data/menuData';
import { useLang } from '../../i18n';
import api from '../../services/api';
import { formatBHD, roundBHD } from '../../utils/currency';
import { AdminHeader } from './AdminLayout';

const EMPTY = { name: '', description: '', price: '', category: 'breakfast', imageUrl: '', available: true, featured: false };

const COLUMNS = [
  { key: 'name', label: 'Item' },
  { key: 'category', label: 'Category' },
  { key: 'price', label: 'Price' },
  { key: 'available', label: 'Available' },
  { key: 'createdAt', label: 'Added' },
];

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? 'bg-sage-400' : 'bg-cocoa-800/20'}`}
    >
      <motion.span layout transition={{ type: 'spring', stiffness: 600, damping: 30 }} className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow ${checked ? 'end-1' : 'start-1'}`} />
    </button>
  );
}

function ItemForm({ initial, onCancel, onSaved }) {
  const [form, setForm] = useState(initial ? { ...EMPTY, ...initial, price: Number(initial.price).toFixed(3) } : EMPTY);
  const { t } = useLang();
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const upload = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast.error(t('Please choose an image file.'));
    setUploading(true);
    try {
      const dataUrl = await api.uploadMenuImage(file);
      setForm((f) => ({ ...f, imageUrl: dataUrl }));
      toast.success(t('Image ready ({kb} KB, saved with the item)', { kb: Math.round((dataUrl.length * 0.75) / 1024) }));
    } catch (err) {
      toast.error(t(err.message || 'Upload failed'));
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const price = roundBHD(parseFloat(form.price));
    if (form.name.trim().length < 2) return toast.error(t('Name is required.'));
    if (!(price > 0)) return toast.error(t('Enter a price greater than 0.'));
    const data = {
      name: form.name.trim(),
      description: form.description.trim(),
      price,
      category: form.category,
      imageUrl: form.imageUrl.trim(),
      available: form.available,
      featured: form.featured,
    };
    setBusy(true);
    try {
      if (initial) await api.updateMenuItem(initial.id, data);
      else await api.addMenuItem(data);
      toast.success(initial ? t('Item updated') : t('Item added to the menu'));
      onSaved();
    } catch (err) {
      toast.error(t(err.message || 'Could not save'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-5 md:grid-cols-[220px_1fr]">
      <div>
        <span className="label">{t('Photo')}</span>
        <div
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            upload(e.dataTransfer.files?.[0]);
          }}
          className="group relative flex aspect-square cursor-pointer items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-gold-300 bg-white/50 transition hover:border-gold-500"
        >
          {form.imageUrl ? (
            <SmartImage src={form.imageUrl} alt={t('Preview')} className="absolute inset-0" />
          ) : (
            <div className="text-center text-cocoa-700/60">
              <ImagePlus className="mx-auto" />
              <p className="mt-2 text-xs">{t('Click or drop an image')}</p>
            </div>
          )}
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/70"><Loader2 className="animate-spin text-gold-600" /></div>
          )}
          {form.imageUrl && !uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-cocoa-900/40 text-sm text-white opacity-0 transition group-hover:opacity-100">{t('Change photo')}</div>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => upload(e.target.files?.[0])} />
        <input
          className="input mt-3 text-xs"
          placeholder={t('…or /images/menu/… path or image URL')}
          value={form.imageUrl.startsWith('data:') ? '' : form.imageUrl}
          onChange={set('imageUrl')}
        />
        <p className="mt-2 text-[11px] leading-snug text-cocoa-700/60">
          {form.imageUrl.startsWith('data:')
            ? t('Uploaded photo is compressed and stored as text on the item. No Firebase Storage needed.')
            : t('Uploads are compressed and stored as text in Firestore. You can also put a file in public/images/menu and type its path.')}
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="label" htmlFor="m-name">{t('Name')}</label>
          <input id="m-name" className="input" value={form.name} onChange={set('name')} placeholder={t('e.g. Croissant aux Amandes')} />
        </div>
        <div>
          <label className="label" htmlFor="m-desc">{t('Description')}</label>
          <textarea id="m-desc" rows={3} className="input resize-none" value={form.description} onChange={set('description')} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="m-price">{t('Price (BHD)')}</label>
            <input id="m-price" type="number" step="0.050" min="0" className="input" value={form.price} onChange={set('price')} placeholder="2.500" />
          </div>
          <div>
            <label className="label" htmlFor="m-cat">{t('Category')}</label>
            <select id="m-cat" className="input" value={form.category} onChange={set('category')}>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.icon} {t(c.label)}</option>)}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-3 text-sm"><Toggle checked={form.available} onChange={(v) => setForm((f) => ({ ...f, available: v }))} label={t('Available')} /> {t('Available today')}</label>
          <label className="flex items-center gap-3 text-sm"><Toggle checked={form.featured} onChange={(v) => setForm((f) => ({ ...f, featured: v }))} label={t('Signature')} /> {t('Signature item (shown on home)')}</label>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onCancel} className="btn-ghost">{t('Cancel')}</button>
          <button type="submit" disabled={busy || uploading} className="btn-gold">
            {busy && <Loader2 size={16} className="animate-spin" />} {initial ? t('Save changes') : t('Add item')}
          </button>
        </div>
      </div>
    </form>
  );
}

export default function MenuManager() {
  const { items, loading } = useMenu();
  const { t, tItem, formatDate, isRTL } = useLang();
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState({ key: 'createdAt', dir: 'desc' });
  const [view, setView] = useState('table');
  const [editing, setEditing] = useState(null); // null | 'new' | item
  const [deleting, setDeleting] = useState(null);
  const [seeding, setSeeding] = useState(false);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const dir = sort.dir === 'asc' ? 1 : -1;
    return items
      .filter((i) => cat === 'all' || i.category === cat)
      .filter((i) => !q || `${i.name} ${i.description}`.toLowerCase().includes(q))
      .sort((a, b) => {
        const va = a[sort.key];
        const vb = b[sort.key];
        if (typeof va === 'string') return va.localeCompare(vb) * dir;
        return ((va === true ? 1 : va || 0) - (vb === true ? 1 : vb || 0)) * dir;
      });
  }, [items, cat, query, sort]);

  const toggleSort = (key) => setSort((s) => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }));

  const quickUpdate = async (item, patch, msg) => {
    try {
      await api.updateMenuItem(item.id, patch);
      toast.success(msg);
    } catch (err) {
      toast.error(t(err.message));
    }
  };

  const confirmDelete = async () => {
    try {
      await api.deleteMenuItem(deleting.id);
      toast.success(t('{name} deleted', { name: tItem(deleting).name }));
    } catch (err) {
      toast.error(t(err.message));
    }
    setDeleting(null);
  };

  const seed = async () => {
    setSeeding(true);
    try {
      const { added, updated } = await api.syncDemoMenu();
      toast.success(added || updated ? t('Demo menu synced: {added} added, {updated} photos updated ✨', { added, updated }) : t('Menu already has every demo item'));
    } catch (err) {
      toast.error(t(err.message));
    } finally {
      setSeeding(false);
    }
  };

  const SortIcon = ({ k }) => (sort.key !== k ? <ArrowUpDown size={12} className="opacity-40" /> : sort.dir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />);

  return (
    <div>
      <AdminHeader title={t('Menu')} subtitle={t('{n} items across {c} categories', { n: items.length, c: CATEGORIES.length })}>
        <button onClick={seed} disabled={seeding} className="btn-ghost" title={t('Adds any missing demo items and refreshes old demo photos. Your own items and edits are kept.')}>
          {seeding ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />} {items.length ? t('Sync demo menu') : t('Seed demo menu')}
        </button>
        <button onClick={() => setEditing('new')} className="btn-gold"><Plus size={16} /> {t('Add item')}</button>
      </AdminHeader>

      <div className="glass mb-6 flex flex-wrap items-center gap-3 rounded-[2rem] p-3">
        <div className="flex w-full gap-1 overflow-x-auto [scrollbar-width:none] 2xl:w-auto">
          {[{ id: 'all', label: 'All', icon: '✨' }, ...CATEGORIES].map((c) => (
            <button key={c.id} onClick={() => setCat(c.id)} className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium ${cat === c.id ? 'text-white' : 'hover:bg-white/60'}`}>
              {cat === c.id && <motion.span layoutId="admin-cat" className="absolute inset-0 rounded-full bg-cocoa-800" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="relative">{c.icon} {t(c.label)}</span>
            </button>
          ))}
        </div>
        <div className="relative min-w-[200px] flex-1">
          <Search size={16} className="absolute start-4 top-1/2 -translate-y-1/2 text-cocoa-700/50" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} className="input rounded-full py-2 ps-10" placeholder={t('Search items…')} />
        </div>
        <select
          value={`${sort.key}:${sort.dir}`}
          onChange={(e) => {
            const [key, dir] = e.target.value.split(':');
            setSort({ key, dir });
          }}
          className="input w-auto rounded-full py-2"
          aria-label={t('Sort by')}
        >
          <option value="createdAt:desc">{t('Newest first')}</option>
          <option value="createdAt:asc">{t('Oldest first')}</option>
          <option value="name:asc">{t('Name A → Z')}</option>
          <option value="name:desc">{t('Name Z → A')}</option>
          <option value="price:asc">{t('Price low → high')}</option>
          <option value="price:desc">{t('Price high → low')}</option>
          <option value="category:asc">{t('Category')}</option>
        </select>
        <div className="flex rounded-full bg-white/60 p-1">
          {[['table', Table2, 'Table view'], ['grid', LayoutGrid, 'Grid view']].map(([v, Icon, viewLabel]) => (
            <button key={v} onClick={() => setView(v)} className={`rounded-full p-2 ${view === v ? 'bg-cocoa-800 text-white' : ''}`} aria-label={t(viewLabel)}><Icon size={16} /></button>
          ))}
        </div>
      </div>

      {loading ? null : items.length === 0 ? (
        <div className="glass rounded-[2rem] p-12 text-center">
          <p className="text-5xl">🥐</p>
          <p className="mt-4 font-display text-2xl">{t('Your menu is empty')}</p>
          <p className="mt-1 text-cocoa-700/70">{t('Load the Café Trianon demo menu ({n} items with photos) or add your first item.', { n: SEED_MENU.length })}</p>
          <div className="mt-6 flex justify-center gap-3">
            <button onClick={seed} disabled={seeding} className="btn-gold">{seeding ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />} {t('Seed demo menu')}</button>
            <button onClick={() => setEditing('new')} className="btn-ghost"><Plus size={16} /> {t('Add item')}</button>
          </div>
        </div>
      ) : view === 'table' ? (
        <div className="glass overflow-x-auto rounded-[2rem] p-2">
          <table className="w-full min-w-[760px] text-start text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-cocoa-700/60">
                {COLUMNS.map((c) => (
                  <th key={c.key} className="px-4 py-3">
                    <button onClick={() => toggleSort(c.key)} className="flex items-center gap-1 uppercase hover:text-cocoa-900">{t(c.label)} <SortIcon k={c.key} /></button>
                  </th>
                ))}
                <th className="px-4 py-3 text-end">{t('Actions')}</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {list.map((item) => (
                  <motion.tr
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: isRTL ? 30 : -30 }}
                    transition={{ duration: 0.25 }}
                    className="border-t border-cocoa-800/5 hover:bg-white/50"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <SmartImage src={item.imageUrl} alt={tItem(item).name} className="h-12 w-12 shrink-0 rounded-xl" />
                        <div className="min-w-0">
                          <p className="flex items-center gap-1 font-medium">
                            {tItem(item).name} {item.featured && <Star size={12} className="fill-gold-500 text-gold-500" />}
                          </p>
                          <p className="max-w-xs truncate text-xs text-cocoa-700/60">{tItem(item).description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4"><span className="chip bg-blush-100">{t(categoryLabel(item.category))}</span></td>
                    <td className="px-4 font-semibold">{formatBHD(item.price)}</td>
                    <td className="px-4">
                      <Toggle checked={item.available !== false} label={t('Available')} onChange={(v) => quickUpdate(item, { available: v }, v ? t('{name} is back on the menu', { name: tItem(item).name }) : t('{name} marked sold out', { name: tItem(item).name }))} />
                    </td>
                    <td className="px-4 text-xs text-cocoa-700/60">{formatDate(item.createdAt, { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
                    <td className="px-4 text-end">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => quickUpdate(item, { featured: !item.featured }, item.featured ? t('Removed from signatures') : t('Marked as signature'))} className="rounded-full p-2 hover:bg-gold-300/30" title={t('Toggle signature')} aria-label={t('Toggle signature')}>
                          <Star size={16} className={item.featured ? 'fill-gold-500 text-gold-500' : ''} />
                        </button>
                        <button onClick={() => setEditing(item)} className="rounded-full p-2 hover:bg-sage-200" title={t('Edit')} aria-label={t('Edit')}><Pencil size={16} /></button>
                        <button onClick={() => setDeleting(item)} className="rounded-full p-2 text-blush-600 hover:bg-blush-100" title={t('Delete')} aria-label={t('Delete')}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {list.length === 0 && <p className="p-8 text-center text-cocoa-700/60">{t('No items match your filters.')}</p>}
        </div>
      ) : (
        <motion.div layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence>
            {list.map((item) => (
              <motion.div key={item.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="glass overflow-hidden rounded-[2rem]">
                <div className="relative">
                  <SmartImage src={item.imageUrl} alt={tItem(item).name} className={`aspect-[4/3] ${item.available === false ? 'grayscale' : ''}`} />
                  <span className="glass-strong absolute start-3 top-3 rounded-full px-3 py-1 text-sm font-semibold">{formatBHD(item.price)}</span>
                </div>
                <div className="p-4">
                  <p className="font-display text-lg leading-tight">{tItem(item).name}</p>
                  <p className="text-xs text-cocoa-700/60">{t(categoryLabel(item.category))}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <Toggle checked={item.available !== false} label={t('Available')} onChange={(v) => quickUpdate(item, { available: v }, v ? t('Available') : t('Marked sold out'))} />
                    <div className="flex gap-1">
                      <button onClick={() => setEditing(item)} className="rounded-full p-2 hover:bg-sage-200" aria-label={t('Edit')}><Pencil size={16} /></button>
                      <button onClick={() => setDeleting(item)} className="rounded-full p-2 text-blush-600 hover:bg-blush-100" aria-label={t('Delete')}><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing === 'new' ? t('Add menu item') : t('Edit menu item')} maxWidth="max-w-3xl">
        {editing && <ItemForm key={editing === 'new' ? 'new' : editing.id} initial={editing === 'new' ? null : editing} onCancel={() => setEditing(null)} onSaved={() => setEditing(null)} />}
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title={t('Delete item?')} maxWidth="max-w-md">
        {deleting && (
          <div>
            <div className="flex items-center gap-4">
              <SmartImage src={deleting.imageUrl} alt={tItem(deleting).name} className="h-16 w-16 rounded-2xl" />
              <p className="font-serif text-lg">
                <b>{tItem(deleting).name}</b> {t('will be permanently removed from the menu.')}
              </p>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setDeleting(null)} className="btn-ghost">{t('Keep it')}</button>
              <button onClick={confirmDelete} className="btn bg-blush-600 text-white hover:bg-blush-500"><Trash2 size={16} /> {t('Delete')}</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
