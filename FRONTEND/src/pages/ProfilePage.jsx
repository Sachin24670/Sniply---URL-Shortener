import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link2, LayoutGrid, Copy, CheckCircle2, BarChart2, Edit2, Trash2, ChevronLeft, ChevronRight, Check, X } from 'lucide-react';
import { toast } from 'sonner';

const SERVER_URL = (import.meta.env.VITE_SERVER_URL || 'http://localhost:5000').replace(/\/+$/, '');
const ITEMS_PER_PAGE = 6;

const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export const ProfilePage = () => {
  const [urls, setUrls] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editUrl, setEditUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const response = await axios.get(`${SERVER_URL}/api/create/user`, { withCredentials: true });
        setUrls(response.data);
      } catch (error) {
        console.error("Failed to fetch URLs", error);
        toast.error("Failed to load your shortened URLs");
      } finally {
        setIsLoading(false);
      }
    };
    fetchUrls();
  }, []);

  const totalPages = Math.max(1, Math.ceil(urls.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedUrls = urls.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const handleCopy = (shortUrl, id) => {
    const fullUrl = `${SERVER_URL}/${shortUrl}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedId(id);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2500);
  };

  const startEditing = (item) => {
    setEditingId(item._id);
    setEditUrl(item.full_url);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditUrl('');
  };

  const handleSaveEdit = async (id) => {
    if (!isValidHttpUrl(editUrl)) {
      toast.error('Please enter a valid http or https URL');
      return;
    }

    setIsSaving(true);
    try {
      const response = await axios.patch(
        `${SERVER_URL}/api/create/${id}`,
        { url: editUrl.trim() },
        { withCredentials: true },
      );
      setUrls((prev) => prev.map((item) => (item._id === id ? response.data : item)));
      toast.success('URL updated successfully');
      cancelEditing();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update URL');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await axios.delete(`${SERVER_URL}/api/create/${id}`, { withCredentials: true });
      setUrls((prev) => {
        const next = prev.filter((item) => item._id !== id);
        const nextTotalPages = Math.max(1, Math.ceil(next.length / ITEMS_PER_PAGE));
        if (currentPage > nextTotalPages) {
          setCurrentPage(nextTotalPages);
        }
        return next;
      });
      if (editingId === id) {
        cancelEditing();
      }
      toast.success('URL deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete URL');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen font-sans bg-[#fafbfc] relative pb-20">
      {/* Background Soft Blobs */}
      <div style={{
        position: 'fixed', top: '5%', left: '-5%', width: '30vw', height: '30vw',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(167,139,250,0.15) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none', zIndex: 0
      }} />
      <div style={{
        position: 'fixed', top: '20%', right: '-5%', width: '40vw', height: '40vw',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(253,186,116,0.1) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none', zIndex: 0
      }} />

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-16">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <LayoutGrid className="w-8 h-8" style={{ color: '#5b21b6' }} strokeWidth={2.5} />
          <h1 className="text-[34px] font-extrabold tracking-tight" style={{ color: '#1e1b4b' }}>
            Your Links
          </h1>
        </div>

        {/* Dashboard Card */}
        <div className="bg-white rounded-[24px] shadow-[0_15px_50px_-15px_rgba(0,0,0,0.06)] overflow-hidden border border-slate-100 p-2 md:p-8">
          {isLoading ? (
            <div className="p-16 flex flex-col items-center justify-center text-slate-400">
              <div className="w-8 h-8 border-4 border-indigo-100 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
              <p className="font-medium">Loading your links...</p>
            </div>
          ) : urls.length === 0 ? (
            <div className="p-16 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-5">
                <Link2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">No links yet</h3>
              <p className="text-slate-500 mb-6 max-w-sm">You haven't shortened any URLs yet.</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Original URL</th>
                      <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Short Link</th>
                      <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Clicks</th>
                      <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/60">
                    {paginatedUrls.map((item) => (
                      <tr key={item._id} className="group hover:bg-slate-50/50 transition-colors">
                        {/* Original URL */}
                        <td className="px-6 py-5 max-w-[300px]">
                          {editingId === item._id ? (
                            <input
                              type="url"
                              value={editUrl}
                              onChange={(e) => setEditUrl(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveEdit(item._id);
                                if (e.key === 'Escape') cancelEditing();
                              }}
                              className="w-full px-3 py-1.5 text-sm rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-200 text-slate-700"
                              autoFocus
                            />
                          ) : (
                            <div className="flex items-center gap-3">
                              <Link2 className="w-4 h-4 text-slate-400 flex-shrink-0" />
                              <a href={item.full_url} target="_blank" rel="noreferrer" 
                                 className="text-slate-600 truncate font-medium text-[15px] hover:text-[#5b21b6] transition-colors" title={item.full_url}>
                                {item.full_url}
                              </a>
                            </div>
                          )}
                        </td>
                        
                        {/* Short Link */}
                        <td className="px-6 py-5">
                          <a
                            href={`${SERVER_URL}/${item.short_url}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center px-4 py-1.5 rounded-full text-white font-bold text-[14px] shadow-[0_4px_10px_rgba(139,92,246,0.3)] hover:opacity-90 transition-opacity"
                            style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)' }}
                          >
                            {item.short_url}
                          </a>
                        </td>
                        
                        {/* Clicks */}
                        <td className="px-6 py-5">
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f8fafc] text-slate-600 font-semibold text-[14px] border border-slate-100">
                            <BarChart2 className="w-3.5 h-3.5 text-[#a855f7]" />
                            {item.clicks}
                          </div>
                        </td>
                        
                        {/* Actions */}
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-4">
                            {editingId === item._id ? (
                              <>
                                <button
                                  onClick={() => handleSaveEdit(item._id)}
                                  disabled={isSaving}
                                  className="flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-semibold text-sm transition-colors disabled:opacity-50"
                                >
                                  <Check className="w-4 h-4" />
                                  <span className="hidden sm:inline">Save</span>
                                </button>
                                <button
                                  onClick={cancelEditing}
                                  disabled={isSaving}
                                  className="flex items-center gap-1 text-slate-500 hover:text-slate-700 font-semibold text-sm transition-colors"
                                >
                                  <X className="w-4 h-4" />
                                  <span className="hidden sm:inline">Cancel</span>
                                </button>
                              </>
                            ) : (
                              <button
                                onClick={() => startEditing(item)}
                                className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 font-semibold text-sm transition-colors group-hover:text-slate-600"
                              >
                                <Edit2 className="w-4 h-4" />
                                <span className="hidden sm:inline">Edit</span>
                              </button>
                            )}
                            
                            <button
                              onClick={() => handleCopy(item.short_url, item._id)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-sm transition-all ${
                                copiedId === item._id 
                                  ? 'bg-[#dcfce7] text-[#15803d]' 
                                  : 'text-slate-500 hover:text-[#c026d3] hover:bg-[#fae8ff] hover:shadow-[0_0_15px_rgba(217,70,239,0.3)]'
                              }`}
                            >
                              {copiedId === item._id ? (
                                <><CheckCircle2 className="w-4 h-4" /><span className="hidden sm:inline">Copied</span></>
                              ) : (
                                <><Copy className="w-4 h-4" /><span className="hidden sm:inline">Copy</span></>
                              )}
                            </button>

                            <button
                              onClick={() => handleDelete(item._id)}
                              disabled={deletingId === item._id}
                              className="flex items-center gap-1.5 text-slate-500 hover:text-red-500 font-semibold text-sm transition-colors disabled:opacity-50"
                            >
                              <Trash2 className="w-4 h-4" />
                              <span className="hidden sm:inline">Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t border-slate-100">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={safePage === 1}
                    className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-colors ${
                        safePage === page
                          ? 'bg-[#efe9fe] text-[#6d28d9]'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={safePage === totalPages}
                    className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};
