import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getActiveNotes, archiveNote, deleteNote } from '../utils/network-data'; // Impor API-nya
import NoteList from '../components/NoteList';
import LocaleContext from '../contexts/LocaleContext';

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { locale } = useContext(LocaleContext);

  const keyword = searchParams.get('keyword') || '';

  async function fetchNotes() {
    setIsLoading(true);
    const { data } = await getActiveNotes();
    setNotes(data);
    setIsLoading(false);
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  // FUNGSI UNTUK ARSIP
  async function onArchiveHandler(id) {
    await archiveNote(id);
    fetchNotes(); // Panggil ulang data agar catatan yang diarsip hilang dari Beranda
  }

  // FUNGSI UNTUK HAPUS
  async function onDeleteHandler(id) {
    await deleteNote(id);
    fetchNotes();
  }

  const filteredNotes = notes.filter((note) => 
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <section className="homepage">
      <h2>{locale === 'id' ? 'Catatan Aktif' : 'Active Notes'}</h2>
      {/* ... bagian search bar ... */}
      {isLoading ? (
        <p>Memuat...</p>
      ) : (
        <NoteList 
          notes={filteredNotes} 
          onDelete={onDeleteHandler} 
          onArchive={onArchiveHandler} // Kirim fungsi ke NoteList
        />
      )}
    </section>
  );
}

export default HomePage;