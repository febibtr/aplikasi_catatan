import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getArchivedNotes, unarchiveNote, deleteNote } from '../utils/network-data';
import NoteList from '../components/NoteList';
import LocaleContext from '../contexts/LocaleContext';

function ArchivesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { locale } = useContext(LocaleContext);

  const keyword = searchParams.get('keyword') || '';

  async function fetchNotes() {
    setIsLoading(true);
    const { data } = await getArchivedNotes();
    setNotes(data);
    setIsLoading(false);
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  async function onUnarchiveHandler(id) {
    await unarchiveNote(id);
    fetchNotes();
  }

  async function onDeleteHandler(id) {
    const confirmDelete = window.confirm(locale === 'id' ? 'Hapus catatan ini?' : 'Delete this note?');
    if (confirmDelete) {
      await deleteNote(id);
      fetchNotes();
    }
  }

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <section className="archives-page">
      <h2>{locale === 'id' ? 'Catatan Terarsip' : 'Archived Notes'}</h2>
      <section className="search-bar">
        <input
          type="text"
          placeholder={locale === 'id' ? "Cari berdasarkan judul..." : "Search by title..."}
          value={keyword}
          onChange={(e) => setSearchParams({ keyword: e.target.value })}
        />
      </section>
      {isLoading ? (
        <p className="notes-list-empty">{locale === 'id' ? 'Memuat catatan...' : 'Loading notes...'}</p>
      ) : (
        <NoteList 
          notes={filteredNotes} 
          onDelete={onDeleteHandler} 
          onArchive={onUnarchiveHandler} 
        />
      )}
    </section>
  );
}

export default ArchivesPage;