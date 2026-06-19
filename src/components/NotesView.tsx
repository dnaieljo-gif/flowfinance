import React, { useState } from 'react';
import { StickyNote, Search, Pin, PinOff, Plus, Trash2, Calendar, Star, StarOff, Tag, X, FileText, Edit2 } from 'lucide-react';
import { FinanceNote } from '../types';

interface NotesViewProps {
  notes: FinanceNote[];
  onAddNote: (note: Omit<FinanceNote, 'id' | 'timestamp'>) => void;
  onEditNote?: (note: FinanceNote) => void;
  onRemoveNote: (id: string) => void;
  onTogglePin: (id: string) => void;
}

export default function NotesView({ notes, onAddNote, onEditNote, onRemoveNote, onTogglePin }: NotesViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  // Note form inputs
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [isPinned, setIsPinned] = useState(false);

  const handleStartEdit = (note: FinanceNote) => {
    setEditingNoteId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.tags[0] === 'General' ? '' : note.tags[0]);
    setDueDate(note.dueDate || '');
    setIsPinned(note.isPinned);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const parsedTags = category ? [category] : ['General'];

    if (editingNoteId && onEditNote) {
      const existingNote = notes.find(n => n.id === editingNoteId);
      if (existingNote) {
        onEditNote({
          ...existingNote,
          title,
          content,
          tags: parsedTags,
          isPinned,
          dueDate: dueDate || undefined
        });
      }
    } else {
      onAddNote({
        title,
        content,
        tags: parsedTags,
        isPinned,
        dueDate: dueDate || undefined
      });
    }

    // Reset Form
    setTitle('');
    setContent('');
    setCategory('');
    setDueDate('');
    setIsPinned(false);
    setEditingNoteId(null);
    setIsFormOpen(false);
  };

  // Extract all unique tags for chip filtering
  const allUniqueTags = Array.from(
    new Set(notes.flatMap(n => n.tags))
  );

  // Filter notes
  const filteredNotes = notes.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          n.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag === 'All' || n.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  // Split into pinned and unpinned to display pinned notes with ultimate visual primacy
  const pinnedNotes = filteredNotes.filter(n => n.isPinned);
  const unpinnedNotes = filteredNotes.filter(n => !n.isPinned);

  return (
    <div className="space-y-8 animate-fade-in text-left">
      {/* Header and Add button */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white">Notes & Strategies</h1>
          <p className="text-xs text-slate-400 mt-1 mr-4">Keep track of your financial plans, goal strategies, and personal notes.</p>
        </div>
        <button
          onClick={() => {
            setEditingNoteId(null);
            setTitle('');
            setContent('');
            setCategory('');
            setDueDate('');
            setIsPinned(false);
            setIsFormOpen(true);
          }}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-xs font-sans font-medium text-white rounded-lg transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 text-white" />
          <span>Add Note</span>
        </button>
      </div>

      {/* Search and Tag Chips */}
      <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl space-y-4">
        <div className="relative text-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-850 rounded-xl pl-11 pr-4 py-3 text-slate-200 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-700 text-xs"
          />
        </div>

        {/* Dynamic Tag selection chips */}
        <div className="flex flex-wrap gap-2 text-[10px] font-sans select-none">
          <button
            onClick={() => setSelectedTag('All')}
            className={`px-3 py-1 rounded-full border text-[11px] font-medium transition-colors cursor-pointer ${
              selectedTag === 'All' 
                ? 'bg-blue-600/15 text-blue-400 border-blue-500/20' 
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
            }`}
          >
            All Categories
          </button>
          {allUniqueTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1 rounded-full border text-[11px] font-medium transition-colors cursor-pointer ${
                selectedTag === tag 
                  ? 'bg-blue-600/15 text-blue-400 border-blue-500/20' 
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid displaying pinned notes first, then unpinned */}
      <div className="space-y-6 text-xs">
        {pinnedNotes.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-wider text-amber-500 font-semibold flex items-center space-x-2">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>Pinned Notes ({pinnedNotes.length})</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pinnedNotes.map((note) => (
                <div key={note.id} className="rounded-xl border border-zinc-700 bg-zinc-900/60 p-5 space-y-4 flex flex-col justify-between group">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-sm text-slate-100">{note.title}</h4>
                      <button 
                        onClick={() => onTogglePin(note.id)}
                        className="text-amber-550 hover:text-zinc-450 cursor-pointer transition-colors"
                        title="Unpin Note"
                      >
                        <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                      </button>
                    </div>
                    {/* Render raw content HTML carefully */}
                    <div className="text-zinc-300 text-xs leading-relaxed space-y-1.5 break-words font-sans pt-1" dangerouslySetInnerHTML={{ __html: note.content }} />
                  </div>

                  <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-[10px] font-sans text-zinc-500">
                    <div className="flex flex-col space-y-1.5 align-baseline">
                      <div className="flex flex-wrap gap-1">
                        {note.tags.map((t, idx) => (
                          <span key={idx} className="bg-zinc-950 border border-zinc-800 px-1.5 py-0.5 rounded text-zinc-450">#{t}</span>
                        ))}
                      </div>
                      {note.dueDate && (
                        <div className="flex items-center space-x-1 text-zinc-400">
                          <Calendar className="w-3 h-3 text-zinc-400" />
                          <span>Due: {note.dueDate}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleStartEdit(note)}
                        className="text-zinc-500 hover:text-blue-400 p-1 cursor-pointer transition-colors"
                        title="Edit Note"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => onRemoveNote(note.id)}
                        className="text-zinc-500 hover:text-red-400 p-1 cursor-pointer transition-colors"
                        title="Erase Note"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Unpinned standard logs */}
        <div className="space-y-3">
          {pinnedNotes.length > 0 && unpinnedNotes.length > 0 && (
            <h3 className="font-sans text-xs uppercase tracking-wider text-zinc-400 font-semibold">Other Notes ({unpinnedNotes.length})</h3>
          )}
          
          {filteredNotes.length === 0 ? (
            <div className="p-12 text-center text-zinc-500 font-sans border border-zinc-850 rounded-2xl bg-zinc-900/20">
              No notes found matching the selected filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {unpinnedNotes.map((note) => (
                <div key={note.id} className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5 space-y-4 hover:border-zinc-700 transition-all flex flex-col justify-between group">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-sm text-slate-105">{note.title}</h4>
                      <button 
                        onClick={() => onTogglePin(note.id)}
                        className="text-zinc-550 hover:text-amber-500 cursor-pointer transition-colors"
                        title="Pin note"
                      >
                        <StarOff className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-zinc-400 text-xs leading-relaxed space-y-1.5 break-words font-sans pt-1" dangerouslySetInnerHTML={{ __html: note.content }} />
                  </div>

                  <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-[10px] font-sans text-zinc-500">
                    <div className="flex flex-col space-y-1.5 align-baseline">
                      <div className="flex flex-wrap gap-1">
                        {note.tags.map((t, idx) => (
                          <span key={idx} className="bg-zinc-950 border border-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">#{t}</span>
                        ))}
                      </div>
                      {note.dueDate && (
                        <div className="flex items-center space-x-1 text-zinc-400">
                          <Calendar className="w-3 h-3 text-zinc-405" />
                          <span>Due: {note.dueDate}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleStartEdit(note)}
                        className="text-zinc-500 hover:text-blue-400 p-1 cursor-pointer transition-colors"
                        title="Edit Note"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => onRemoveNote(note.id)}
                        className="text-zinc-550 hover:text-red-400 p-1 cursor-pointer transition-colors"
                        title="Erase Note"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Modal Form for journaling reflections */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-zinc-900 border border-zinc-850 rounded-xl w-full max-w-lg p-6 relative overflow-hidden text-xs">
            <div className="flex justify-between items-center pb-4 border-b border-zinc-800 mb-4">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-zinc-400" />
                <h3 className="text-base font-bold text-white font-sans">Add New Note</h3>
              </div>
              <button 
                type="button"
                onClick={() => setIsFormOpen(false)} 
                className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-zinc-400 font-sans mb-1.5 text-[11px] font-medium">Title</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Short-term Savings Allocation" 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-200 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-sans mb-1.5 text-[11px] font-medium">Content</label>
                <textarea 
                  value={content} 
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your savings plans, investment strategies, or financial ideas here..." 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-200 h-36 font-sans text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 font-sans mb-1.5 text-[11px] font-medium">Category (optional)</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="">No Category</option>
                    <option value="Food">Food</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Transport">Transport</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Education">Education</option>
                    <option value="Bills">Bills</option>
                    <option value="Investments">Investments</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 font-sans mb-1.5 text-[11px] font-medium">Due Date (optional)</label>
                  <input 
                    type="date" 
                    value={dueDate} 
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-xl">
                <span className="text-zinc-300 font-medium text-[11px]">Pin Note?</span>
                <input 
                  type="checkbox" 
                  checked={isPinned}
                  onChange={(e) => setIsPinned(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-zinc-800 focus:ring-opacity-0 cursor-pointer"
                />
              </div>

              <div className="flex space-x-3 mt-4">
                <button 
                  type="button"
                  onClick={() => {
                    setIsFormOpen(false);
                    setEditingNoteId(null);
                  }}
                  className="flex-1 py-2.5 border border-zinc-800 hover:bg-zinc-800/50 text-zinc-350 font-sans font-medium rounded-xl transition-all cursor-pointer text-center text-xs"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-[2] py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-sans font-semibold rounded-xl hover:scale-[1.01] transition-transform shadow-md cursor-pointer text-center text-xs"
                >
                  {editingNoteId ? 'Save Changes' : 'Save Note'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
